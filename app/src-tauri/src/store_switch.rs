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

use tauri::{AppHandle, Manager};
use tracing::{info, warn};
use windows::core::{HSTRING, PCWSTR};
use windows::Win32::Foundation::{ERROR_INSUFFICIENT_BUFFER, ERROR_SUCCESS};
use windows::Win32::Storage::Packaging::Appx::GetPackagesByPackageFamily;

/// The Store build's package family name.
const STORE_FAMILY: &str = "iamzub.in.Holdem-DragDropShelf_62757h4m4rxkt";
/// The Application Id in the Store build's AppxManifest.xml.
const STORE_APP: &str = "Holdem";

/// The files this copy keeps in its app data folder: settings and shelves.
/// Saved drops live elsewhere (%LOCALAPPDATA%\holdem) and the shelf names
/// them by full path, so they need no copying.
const HANDED_OVER: [&str; 2] = ["config.json", "shelf.json"];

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
    #[error("Holdem couldn't hand its shelves and settings to the Store version: {0}")]
    HandOver(std::io::Error),
}

impl SwitchError {
    /// The page shows a translated message for each (StoreSwitch.tsx).
    pub fn code(&self) -> &'static str {
        match self {
            Self::OwnFolder(_) | Self::NoUninstaller(_) => "cantRemove",
            Self::Start(_) => "cantStart",
            Self::HandOver(_) => "cantHandOver",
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
    let start_store = format!("explorer.exe shell:AppsFolder\\{STORE_FAMILY}!{STORE_APP}");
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
    // Before anything is removed: if this fails, nothing has changed.
    hand_over_data(app)?;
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

/// Makes the Store build open with this copy's shelves and settings.
///
/// Windows gives a packaged app a private copy of what it writes under
/// %APPDATA%, and that copy hides the real files of the same name. If the
/// Store build has run on this PC before, its own config.json and
/// shelf.json would win over this copy's. So when that private folder
/// exists, this copy's files go into it, after the Store build's own are
/// backed up beside them (`*.bak-<time>`). Without the folder, the Store
/// build reads the real files and nothing needs doing.
///
/// The Store build can't be running now: it ends this copy when it starts,
/// and a launch while this copy holds the shared single-instance lock is
/// handed to this copy instead.
fn hand_over_data(app: &AppHandle) -> Result<(), SwitchError> {
    if !store_build_installed() {
        return Ok(());
    }
    let path = app.path();
    let (Ok(local), Ok(config_dir), Ok(data_dir)) =
        (path.local_data_dir(), path.app_config_dir(), path.app_data_dir())
    else {
        warn!("Couldn't find Holdem's folders; the Store build reads the real files");
        return Ok(());
    };
    let private = private_roaming_dir(&local, &app.config().identifier);
    if !private.is_dir() {
        return Ok(());
    }
    let ours = [config_dir.join(HANDED_OVER[0]), data_dir.join(HANDED_OVER[1])];
    let stamp = chrono::Local::now().format("%Y%m%d-%H%M%S").to_string();
    copy_over(&ours, &private, &stamp).map_err(SwitchError::HandOver)?;
    info!("Handed this copy's settings and shelves to the Store build at {:?}", private);
    Ok(())
}

/// The Store build's private copy of `%APPDATA%\<identifier>`.
fn private_roaming_dir(local_app_data: &Path, identifier: &str) -> PathBuf {
    local_app_data
        .join("Packages")
        .join(STORE_FAMILY)
        .join("LocalCache")
        .join("Roaming")
        .join(identifier)
}

/// Copies each existing file in `files` into `into`, keeping the files it
/// replaces as `<name>.bak-<stamp>`. All backups are made before anything
/// is replaced, and each copy is written to `<name>.tmp` and renamed, so a
/// failure never leaves a half-written file or loses the old one.
fn copy_over(files: &[PathBuf], into: &Path, stamp: &str) -> std::io::Result<()> {
    let files: Vec<(&PathBuf, PathBuf)> = files
        .iter()
        .filter(|src| src.is_file())
        .filter_map(|src| Some((src, into.join(src.file_name()?))))
        .collect();
    for (_, target) in &files {
        if target.exists() {
            std::fs::copy(target, with_suffix(target, &format!(".bak-{stamp}")))?;
        }
    }
    for (src, target) in &files {
        let tmp = with_suffix(target, ".tmp");
        std::fs::copy(src, &tmp)?;
        std::fs::rename(&tmp, target)?;
    }
    Ok(())
}

/// `shelf.json` with `.tmp` becomes `shelf.json.tmp`.
fn with_suffix(path: &Path, suffix: &str) -> PathBuf {
    let mut name = path.as_os_str().to_owned();
    name.push(suffix);
    PathBuf::from(name)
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
    fn the_private_folder_is_under_the_store_package() {
        let dir = private_roaming_dir(Path::new(r"C:\Users\A\AppData\Local"), "com.holdem.desktop");
        assert_eq!(
            dir,
            Path::new(r"C:\Users\A\AppData\Local\Packages\iamzub.in.Holdem-DragDropShelf_62757h4m4rxkt\LocalCache\Roaming\com.holdem.desktop")
        );
    }

    fn temp_dir(name: &str) -> PathBuf {
        let dir = std::env::temp_dir().join(format!("holdem-handover-{name}-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(&dir).unwrap();
        dir
    }

    #[test]
    fn our_files_replace_the_store_ones_which_are_kept_as_backups() {
        let ours = temp_dir("ours");
        let private = temp_dir("private");
        std::fs::write(ours.join("config.json"), "github config").unwrap();
        std::fs::write(ours.join("shelf.json"), "github shelf").unwrap();
        std::fs::write(private.join("shelf.json"), "store shelf").unwrap();

        let files = [ours.join("config.json"), ours.join("shelf.json")];
        copy_over(&files, &private, "20261218-120000").unwrap();

        let read = |name: &str| std::fs::read_to_string(private.join(name)).unwrap();
        assert_eq!(read("config.json"), "github config");
        assert_eq!(read("shelf.json"), "github shelf");
        assert_eq!(read("shelf.json.bak-20261218-120000"), "store shelf");
        assert!(!private.join("config.json.bak-20261218-120000").exists(), "nothing to back up");
        let leftovers: Vec<_> = std::fs::read_dir(&private)
            .unwrap()
            .filter_map(|e| e.ok()?.file_name().into_string().ok())
            .filter(|n| n.ends_with(".tmp"))
            .collect();
        assert!(leftovers.is_empty(), "{leftovers:?}");
        let _ = std::fs::remove_dir_all(ours);
        let _ = std::fs::remove_dir_all(private);
    }

    #[test]
    fn a_missing_file_of_ours_leaves_the_store_one_alone() {
        let ours = temp_dir("ours-empty");
        let private = temp_dir("private-kept");
        std::fs::write(private.join("shelf.json"), "store shelf").unwrap();
        copy_over(&[ours.join("shelf.json")], &private, "x").unwrap();
        assert_eq!(std::fs::read_to_string(private.join("shelf.json")).unwrap(), "store shelf");
        assert_eq!(std::fs::read_dir(&private).unwrap().count(), 1);
        let _ = std::fs::remove_dir_all(ours);
        let _ = std::fs::remove_dir_all(private);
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
