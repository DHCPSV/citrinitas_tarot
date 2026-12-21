/**
 * Returns true when running inside a native Capacitor shell (e.g. standalone Android APK).
 * Returns false on standard web browsers and installed web PWAs.
 */
export function isNativeApp(): boolean {
  if (typeof window === 'undefined') return false;
  const cap = (window as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
  return Boolean(cap?.isNativePlatform?.());
}
