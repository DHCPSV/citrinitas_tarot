import { Capacitor } from '@capacitor/core';

/**
 * Returns true when running inside a native Capacitor shell (e.g. standalone Android APK).
 * Returns false on standard web browsers and installed web PWAs.
 */
export function isNativeApp(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (Capacitor.isNativePlatform()) return true;
  } catch {
    // ignore if Capacitor bridge is not initialized
  }
  const cap = (window as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
  return Boolean(cap?.isNativePlatform?.());
}
