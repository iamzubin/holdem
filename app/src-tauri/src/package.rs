//! The Microsoft Store build runs from an MSIX package. The Store repo takes
//! fixes from this one, so code shared by both builds uses this module to
//! tell them apart.

use std::sync::OnceLock;

use windows::Win32::Foundation::ERROR_INSUFFICIENT_BUFFER;
use windows::Win32::Storage::Packaging::Appx::GetCurrentPackageFamilyName;
use windows_core::PWSTR;

/// The package family name ("iamzub.in.Holdem-DragDropShelf_62757h4m4rxkt")
/// in the Store build, `None` in the installer build.
pub fn family_name() -> Option<&'static str> {
    static NAME: OnceLock<Option<String>> = OnceLock::new();
    NAME.get_or_init(read_family_name).as_deref()
}

/// True in the Store build.
pub fn is_packaged() -> bool {
    family_name().is_some()
}

fn read_family_name() -> Option<String> {
    let mut len = 0u32;
    // Without a package this fails with APPMODEL_ERROR_NO_PACKAGE instead
    // of asking for a bigger buffer.
    if unsafe { GetCurrentPackageFamilyName(&mut len, None) } != ERROR_INSUFFICIENT_BUFFER {
        return None;
    }
    let mut buf = vec![0u16; len as usize];
    unsafe { GetCurrentPackageFamilyName(&mut len, Some(PWSTR(buf.as_mut_ptr()))) }.ok().ok()?;
    // `len` counts the terminating NUL.
    Some(String::from_utf16_lossy(&buf[..(len as usize).saturating_sub(1)]))
}

#[cfg(test)]
mod tests {
    #[test]
    fn tests_run_unpackaged() {
        assert!(!super::is_packaged());
    }
}
