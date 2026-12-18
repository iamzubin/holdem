//! Watches the shelf window. Each time it appears, its items are checked
//! again, so files deleted or moved away in the meantime leave it. With
//! "Hide the shelf when not in use" on, it also hides the shelf after
//! `window_close_delay` without use, however the shelf was opened and with
//! or without items on it. Hiding never touches the items: they are there
//! the next time the shelf opens.

use crate::config::AppConfig;
use std::sync::atomic::{AtomicBool, AtomicU64, Ordering};
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};
use tauri::{AppHandle, Listener, Manager};
use tracing::{info, warn};
use windows::Win32::Foundation::HWND;
use windows::Win32::UI::WindowsAndMessaging::IsWindowVisible;

/// How often the shelf is looked at while it is shown.
const TICK: Duration = Duration::from_millis(250);
/// How often while it is hidden: only its appearance needs noticing.
const HIDDEN_TICK: Duration = Duration::from_millis(500);

/// Set when the shelf's items change (a drop, a paste, a removal), which
/// counts as use even when the pointer never went near it.
static ITEMS_CHANGED: AtomicBool = AtomicBool::new(false);
/// Set while the shelf shows a message (see `shelf_notice_shown`): the user
/// gets the whole delay after it goes, to read it first.
static NOTICE_SHOWN: AtomicBool = AtomicBool::new(false);

/// Counts how often the shelf was opened, so a timer started before an
/// opening can tell it is out of date (see `mouse_monitor`).
static OPENINGS: AtomicU64 = AtomicU64::new(0);

/// Called whenever something shows the shelf.
pub fn note_opened() {
    OPENINGS.fetch_add(1, Ordering::SeqCst);
}

/// The current opening; compare with [`opened_since`].
pub fn opening() -> u64 {
    OPENINGS.load(Ordering::SeqCst)
}

/// True when the shelf was opened again after `opening`.
pub fn opened_since(opening: u64) -> bool {
    OPENINGS.load(Ordering::SeqCst) != opening
}

/// The shelf page reports when a message appears on it and when it goes.
#[tauri::command]
pub fn shelf_notice_shown(shown: bool) {
    NOTICE_SHOWN.store(shown, Ordering::Relaxed);
}

/// Counts down from the last use of a shown shelf.
#[derive(Debug, Default)]
struct IdleTimer {
    last_use: Option<Instant>,
}

impl IdleTimer {
    /// Returns true when the shelf should hide now: shown, unused for
    /// `delay`, and hiding was asked for. Use, or the shelf being hidden,
    /// starts the count again.
    fn tick(&mut self, now: Instant, shown: bool, in_use: bool, enabled: bool, delay: Duration) -> bool {
        if !shown {
            // The count starts when it is shown again.
            self.last_use = None;
            return false;
        }
        if in_use || !enabled {
            self.last_use = Some(now);
            return false;
        }
        let since = *self.last_use.get_or_insert(now);
        if now.duration_since(since) < delay {
            return false;
        }
        self.last_use = Some(now);
        true
    }
}

pub fn start(app: AppHandle) {
    app.listen_any("files_updated", |_| ITEMS_CHANGED.store(true, Ordering::Relaxed));
    std::thread::spawn(move || {
        let Some(shelf) = app
            .get_webview_window("main")
            .and_then(|window| window.hwnd().ok())
            .map(|hwnd| hwnd.0 as isize)
        else {
            warn!("No shelf window to watch");
            return;
        };
        let mut was_shown = false;
        let mut timer = IdleTimer::default();
        loop {
            let shown = unsafe { IsWindowVisible(HWND(shelf as _)) }.as_bool();
            if shown && !was_shown {
                tauri::async_runtime::spawn(crate::commands::file_ops::refresh_shelf(app.clone()));
            }
            was_shown = shown;
            if !shown {
                timer.tick(Instant::now(), false, false, false, Duration::ZERO);
                std::thread::sleep(HIDDEN_TICK);
                continue;
            }
            let (enabled, delay) = {
                let config = app.state::<Arc<Mutex<AppConfig>>>();
                let Ok(config) = config.lock() else {
                    std::thread::sleep(TICK);
                    continue;
                };
                (config.hide_when_idle, Duration::from_millis(config.mouse_monitor.window_close_delay))
            };
            let in_use = ITEMS_CHANGED.swap(false, Ordering::Relaxed) || in_use(&app, HWND(shelf as _));
            if timer.tick(Instant::now(), true, in_use, enabled, delay) {
                if let Some(window) = app.get_webview_window("main") {
                    info!("Hiding the shelf after {:?} without use", delay);
                    let _ = window.hide();
                }
            }
            std::thread::sleep(TICK);
        }
    });
}

/// [`in_use`] for callers without the shelf's window handle.
pub fn shelf_in_use(app: &AppHandle) -> bool {
    app.get_webview_window("main")
        .and_then(|window| window.hwnd().ok())
        .is_some_and(|hwnd| in_use(app, HWND(hwnd.0 as _)))
}

/// True while the user is doing something with the shelf: pointing at it,
/// holding a button (a drag may be on its way to it), dragging items out,
/// using the item list, or reading a message on it.
fn in_use(app: &AppHandle, shelf: HWND) -> bool {
    use crate::commands::window_ops::cursor_over;
    if NOTICE_SHOWN.load(Ordering::Relaxed)
        || crate::mouse_monitor::is_mouse_button_down()
        || crate::commands::drag_ops::OUTGOING_DRAG.load(Ordering::SeqCst)
        || cursor_over(shelf)
    {
        return true;
    }
    app.get_webview_window("popup")
        .is_some_and(|popup| popup.is_visible().unwrap_or(false))
}

#[cfg(test)]
mod tests {
    use super::*;

    const DELAY: Duration = Duration::from_secs(3);

    fn at(start: Instant, ms: u64) -> Instant {
        start + Duration::from_millis(ms)
    }

    #[test]
    fn hides_after_the_delay_without_use() {
        let start = Instant::now();
        let mut timer = IdleTimer::default();
        assert!(!timer.tick(start, true, false, true, DELAY));
        assert!(!timer.tick(at(start, 2_999), true, false, true, DELAY));
        assert!(timer.tick(at(start, 3_000), true, false, true, DELAY));
    }

    #[test]
    fn use_starts_the_count_again() {
        let start = Instant::now();
        let mut timer = IdleTimer::default();
        timer.tick(start, true, false, true, DELAY);
        timer.tick(at(start, 2_000), true, true, true, DELAY);
        assert!(!timer.tick(at(start, 4_000), true, false, true, DELAY));
        assert!(timer.tick(at(start, 5_000), true, false, true, DELAY));
    }

    #[test]
    fn a_hidden_shelf_starts_fresh_when_shown() {
        let start = Instant::now();
        let mut timer = IdleTimer::default();
        timer.tick(start, false, false, true, DELAY);
        // Shown again 10 s later: a full delay before it hides.
        assert!(!timer.tick(at(start, 10_000), true, false, true, DELAY));
        assert!(!timer.tick(at(start, 12_000), true, false, true, DELAY));
        assert!(timer.tick(at(start, 13_000), true, false, true, DELAY));
    }

    #[test]
    fn never_hides_when_switched_off() {
        let start = Instant::now();
        let mut timer = IdleTimer::default();
        for second in 0..60 {
            assert!(!timer.tick(at(start, second * 1_000), true, false, false, DELAY));
        }
    }

    #[test]
    fn switching_on_waits_a_full_delay() {
        let start = Instant::now();
        let mut timer = IdleTimer::default();
        timer.tick(start, true, false, false, DELAY);
        timer.tick(at(start, 30_000), true, false, false, DELAY);
        assert!(!timer.tick(at(start, 30_250), true, false, true, DELAY));
        assert!(timer.tick(at(start, 33_000), true, false, true, DELAY));
    }
}
