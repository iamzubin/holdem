import { useEffect, useRef, useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { closeCurrentWindow } from '@/lib/windowUtils';

/**
 * Shown when the Microsoft Store build is installed too (see
 * store_switch.rs): this copy can close and start it, optionally
 * uninstalling itself, or stay.
 */
export default function StoreSwitch() {
  const { t } = useTranslation();
  const mainRef = useRef<HTMLElement>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const title = t('storeSwitch.title');

  useEffect(() => {
    mainRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeCurrentWindow();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // The taskbar and Alt+Tab show the window title in the user's language.
  useEffect(() => {
    getCurrentWindow().setTitle(title).catch(() => {});
  }, [title]);

  // On success Holdem quits, taking this window with it.
  const switchBuild = (remove: boolean) => {
    setFailure(null);
    setBusy(true);
    invoke('switch_to_store_build', { remove }).catch((error) => {
      console.error(error);
      setBusy(false);
      // The backend sends a code (store_switch.rs `SwitchError::code`).
      const known = ['cantRemove', 'cantStart', 'cantHandOver'];
      setFailure(t(`storeSwitch.${known.includes(String(error)) ? String(error) : 'cantStart'}`));
    });
  };

  const stay = () => {
    invoke('decline_store_switch')
      .catch((error) => console.error(error))
      .finally(closeCurrentWindow);
  };

  return (
    <div className="flex h-full flex-col bg-background text-foreground">
      <header className="px-6 pt-6 pb-3" data-tauri-drag-region>
        <h1 id="store-switch-title" className="text-xl font-semibold" data-tauri-drag-region>
          {title}
        </h1>
      </header>
      <main
        ref={mainRef}
        tabIndex={-1}
        aria-labelledby="store-switch-title"
        className="flex-1 overflow-y-auto px-6 pb-3 text-[13px] outline-none"
      >
        <p>{t('storeSwitch.text')}</p>
      </main>
      <footer className="space-y-2 border-t border-border/60 bg-muted px-6 pt-3 pb-2">
        <Button className="w-full" disabled={busy} onClick={() => switchBuild(true)}>
          {t('storeSwitch.remove')}
        </Button>
        <Button variant="outline" className="w-full" disabled={busy} onClick={() => switchBuild(false)}>
          {t('storeSwitch.keep')}
        </Button>
        <Button variant="ghost" className="w-full" disabled={busy} onClick={stay}>
          {t('storeSwitch.stay')}
        </Button>
        <p role="status" className="text-center text-xs text-destructive">
          {failure}
        </p>
      </footer>
    </div>
  );
}
