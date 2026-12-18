import { Button } from '@/components/ui/button';
import { invoke } from '@tauri-apps/api/core';
import { ExternalLink, Store, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

/** Set once the user closes the banner; it stays closed after that. */
const DISMISSED_KEY = 'holdem-store-banner-dismissed';

const readDismissed = (): boolean => {
  try {
    return localStorage.getItem(DISMISSED_KEY) === '1';
  } catch {
    return false;
  }
};

/** Tells users of this open-source build that new features ship in the
 * Microsoft Store version, and links to the Store listing. The Store build
 * takes fixes from this repo, so the banner checks which build it is in. */
export function StoreBanner() {
  const { t } = useTranslation();
  const [dismissed, setDismissed] = useState(readDismissed);
  // Unknown until the backend answers; hidden meanwhile so the Store build
  // never flashes it.
  const [storeBuild, setStoreBuild] = useState<boolean | null>(null);
  const [opening, setOpening] = useState(false);
  const [openFailed, setOpenFailed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    invoke<boolean>('is_store_build')
      .then(setStoreBuild)
      .catch(() => setStoreBuild(true));
  }, [dismissed]);

  if (dismissed || storeBuild !== false) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISSED_KEY, '1');
    } catch {
      // Storage unavailable: the banner just comes back next time.
    }
    setDismissed(true);
  };

  const openStore = () => {
    setOpenFailed(false);
    setOpening(true);
    invoke('open_store_listing')
      .catch((error) => {
        console.error('Failed to open the Microsoft Store:', error);
        setOpenFailed(true);
      })
      .finally(() => setOpening(false));
  };

  return (
    <section
      aria-labelledby="store-banner-title"
      className="relative rounded-lg border bg-muted/50 p-4 pe-10"
    >
      <div className="flex items-start gap-2">
        <Store className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
        <div className="space-y-2">
          <h2 id="store-banner-title" className="text-sm font-semibold">
            {t('storeBanner.title')}
          </h2>
          <p className="text-xs text-muted-foreground">{t('storeBanner.body')}</p>
          <Button
            size="sm"
            variant="outline"
            className="gap-1.5"
            disabled={opening}
            onClick={openStore}
          >
            {t('storeBanner.open')}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </Button>
          {openFailed && (
            <p role="alert" className="text-xs text-destructive">
              {t('storeBanner.openFailed')}
            </p>
          )}
        </div>
      </div>
      {/* After the text in the DOM, so keyboard users reach it knowing what it hides. */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute end-1 top-1 h-7 w-7"
        aria-label={t('storeBanner.dismiss')}
        onClick={dismiss}
      >
        <X className="h-3.5 w-3.5" />
      </Button>
    </section>
  );
}
