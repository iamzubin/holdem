//! Switching from this GitHub build to the Microsoft Store build when both
//! are installed.
//!
//! The Store build ends a running GitHub copy when it starts (both use the
//! same single-instance lock), so the two never run at once. What this
//! build adds: when the user starts it while the Store build is installed,
//! it offers to start the Store build instead, and to uninstall itself.

use std::os::windows::process::CommandExt;
use std::path::{Path, PathBuf};
use std::process::Command;

use tauri::AppHandle;
use tracing::{info, warn};
use windows::core::{HSTRING, PCWSTR};
use windows::Win32::Foundation::{ERROR_INSUFFICIENT_BUFFER, ERROR_SUCCESS};
use windows::Win32::Storage::Packaging::Appx::GetPackagesByPackageFamily;

/// The Store build's package family name.
const STORE_FAMILY: &str = "iamzub.in.Holdem-DragDropShelf_62757h4m4rxkt";
/// The Store build's app: its family name, then the Application Id from its
/// AppxManifest.xml.
const STORE_APP_ID: &str = "iamzub.in.Holdem-DragDropShelf_62757h4m4rxkt!Holdem";

const CREATE_NO_WINDOW: u32 = 0x0800_0000;

/// Where start-with-Windows entries live; the value is named after the app
/// (tauri-plugin-autostart). StartupApproved holds Windows' on/off switch.
const RUN_KEYS: [&str; 2] = [
    r"HKCU\Software\Microsoft\Windows\CurrentVersion\Run",
    r"HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\StartupApproved\Run",
];

#[derive(Debug, thiserror::Error)]
pub enum SwitchError {
    #[error("Holdem couldn't find its own folder: {0}")]
    OwnFolder(std::io::Error),
    #[error("this copy of Holdem has no uninstaller at {0}")]
    NoUninstaller(PathBuf),
    #[error("Holdem couldn't start the Store version: {0}")]
    Start(std::io::Error),
}

impl SwitchError {
    /// The page shows a translated message for each (StoreSwitch.tsx).
    pub fn code(&self) -> &'static str {
        match self {
            Self::OwnFolder(_) | Self::NoUninstaller(_) => "cantRemove",
            Self::Start(_) => "cantStart",
        }
    }
}

/// True when the Store build is installed for this Windows user.
pub fn store_build_installed() -> bool {
    let family = HSTRING::from(STORE_FAMILY);
    let mut count = 0u32;
    let mut buffer_length = 0u32;
    // Asked for the sizes only: "insufficient buffer" means at least one.
    let result = unsafe {
        GetPackagesByPackageFamily(PCWSTR(family.as_ptr()), &mut count, None, &mut buffer_length, None)
    };
    match result {
        ERROR_INSUFFICIENT_BUFFER => true,
        ERROR_SUCCESS => count > 0,
        other => {
            warn!("Couldn't look for the Store build: error {}", other.0);
            false
        }
    }
}

/// Quits this copy and starts the Store build. With `remove`, this copy is
/// uninstalled first; shelves and settings stay.
pub fn switch_to_store_build(app: &AppHandle, remove: bool) -> Result<(), SwitchError> {
    let start_store = format!("explorer.exe shell:AppsFolder\\{STORE_APP_ID}");
    let command = if remove {
        let exe = std::env::current_exe().map_err(SwitchError::OwnFolder)?;
        let dir = exe.parent().unwrap_or(Path::new(".")).to_path_buf();
        let uninstaller = dir.join("uninstall.exe");
        if !uninstaller.is_file() {
            return Err(SwitchError::NoUninstaller(uninstaller));
        }
        uninstall_then(&uninstaller, &dir, &app.package_info().name, &start_store)
    } else {
        start_store
    };
    info!("Switching to the Store build (removing this copy: {})", remove);
    Command::new("cmd.exe")
        .raw_arg(format!("/d /s /c \"{command}\""))
        .current_dir(std::env::temp_dir())
        .creation_flags(CREATE_NO_WINDOW)
        .spawn()
        .map_err(SwitchError::Start)?;
    app.exit(0);
    Ok(())
}

/// The cmd.exe line that uninstalls this copy, then runs `then` either way.
///
/// `/S` uninstalls silently and keeps shelves and settings. `_?=` runs the
/// uninstaller in place, so `start /wait` really waits and sets ERRORLEVEL
/// to its exit code. `&&` would not do: it looks at `start` itself, which
/// succeeds either way. Only when the uninstaller succeeded (declining an
/// administrator prompt fails it) does the rest go: the start-with-Windows entry, which would
/// start a missing program at every sign-in, and the uninstaller itself,
/// which can't delete itself when run in place. The folder is removed only
/// if empty: the default one, %LOCALAPPDATA%\holdem, also holds saved drops
/// and logs.
fn uninstall_then(uninstaller: &Path, dir: &Path, run_name: &str, then: &str) -> String {
    let forget_startup: String = RUN_KEYS
        .iter()
        .map(|key| format!("reg delete \"{key}\" /v \"{run_name}\" /f >nul 2>&1 & "))
        .collect();
    format!(
        "start \"\" /wait \"{u}\" /S _?={d} & (if not errorlevel 1 ({forget_startup}del \"{u}\" & rmdir \"{d}\")) & {then}",
        u = uninstaller.display(),
        d = dir.display(),
    )
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn cleans_up_only_after_the_uninstaller_succeeds() {
        let line = uninstall_then(
            Path::new(r"C:\Users\A\AppData\Local\holdem\uninstall.exe"),
            Path::new(r"C:\Users\A\AppData\Local\holdem"),
            "holdem",
            "next",
        );
        let (uninstall, rest) = line.split_once(" & (if not errorlevel 1 ").expect("cleanup waits for success");
        assert_eq!(
            uninstall,
            r#"start "" /wait "C:\Users\A\AppData\Local\holdem\uninstall.exe" /S _?=C:\Users\A\AppData\Local\holdem"#
        );
        // The `if` is in parentheses, so `then` isn't part of it.
        let (cleanup, then) = rest.rsplit_once(")) & ").expect("then runs either way");
        assert_eq!(then, "next");
        assert!(cleanup.starts_with('('));
        assert!(cleanup.contains(r#"reg delete "HKCU\Software\Microsoft\Windows\CurrentVersion\Run" /v "holdem" /f"#));
        assert!(cleanup.contains(r#"del "C:\Users\A\AppData\Local\holdem\uninstall.exe""#));
        assert!(cleanup.ends_with(r#"rmdir "C:\Users\A\AppData\Local\holdem""#), "only an empty folder");
        assert!(!line.to_lowercase().contains("/s /q"), "never a recursive delete");
    }

    #[test]
    fn errors_have_codes_the_page_translates() {
        assert_eq!(SwitchError::NoUninstaller(PathBuf::new()).code(), "cantRemove");
        assert_eq!(SwitchError::Start(std::io::Error::other("x")).code(), "cantStart");
    }

    #[test]
    fn looking_for_the_store_build_does_not_fail() {
        // Installed or not, the lookup itself must work on any Windows 10+.
        let _ = store_build_installed();
    }
}
