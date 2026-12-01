import { useMemo } from 'react';

export const APP_STORE_URL = 'https://apps.apple.com/ng/app/sabi-ride/id6742684983';
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.milliHub.sabiride';

/** Which phone the visitor is on, so we show only the store that fits it. */
export function useDevice() {
  return useMemo(() => {
    const ua = navigator.userAgent || '';
    const isiOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/.test(ua);
    const isMobile = isiOS || isAndroid;
    const storeUrl = isiOS ? APP_STORE_URL : isAndroid ? PLAY_STORE_URL : null;
    return { isiOS, isAndroid, isMobile, storeUrl };
  }, []);
}
