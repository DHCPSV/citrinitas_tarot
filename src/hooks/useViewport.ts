import { useEffect, useState } from 'react';
import { isNativeApp } from '../utils/platform';

export type ViewportTier = 'compact-mobile' | 'mobile' | 'tablet' | 'desktop';

export interface ViewportInfo {
  width: number;
  height: number;
  tier: ViewportTier;
  /** True for phone & small portrait layouts using native Bottom Tab Bar & Bottom Sheets */
  isMobile: boolean;
  /** True for medium tablet widths (768..1023) */
  isTablet: boolean;
  isStandalonePwa: boolean;
}

function computeViewport(): ViewportInfo {
  if (typeof window === 'undefined') {
    return {
      width: 1440,
      height: 900,
      tier: 'desktop',
      isMobile: false,
      isTablet: false,
      isStandalonePwa: false,
    };
  }
  const width = window.innerWidth;
  const height = window.innerHeight;
  const tier: ViewportTier =
    width < 390
      ? 'compact-mobile'
      : width < 768
      ? 'mobile'
      : width < 1024
      ? 'tablet'
      : 'desktop';

  const standalone =
    isNativeApp() ||
    window.matchMedia('(display-mode: standalone)').matches ||
    Boolean((window.navigator as unknown as { standalone?: boolean }).standalone);

  return {
    width,
    height,
    tier,
    isMobile: width < 900,
    isTablet: width >= 768 && width < 1024,
    isStandalonePwa: standalone,
  };
}

export function useViewport(): ViewportInfo {
  const [info, setInfo] = useState<ViewportInfo>(computeViewport);

  useEffect(() => {
    let raf = 0;
    const commitIfChanged = () => {
      const next = computeViewport();
      setInfo((prev) =>
        prev.width === next.width &&
        Math.abs(prev.height - next.height) <= 2 &&
        prev.tier === next.tier &&
        prev.isStandalonePwa === next.isStandalonePwa
          ? prev
          : next
      );
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      commitIfChanged();
    };
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(commitIfChanged);
    };
    window.addEventListener('resize', onResize, { passive: true });
    const mq = window.matchMedia('(max-width: 899px)');
    mq.addEventListener('change', sync);
    const ro = new ResizeObserver(sync);
    ro.observe(document.documentElement);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      mq.removeEventListener('change', sync);
      ro.disconnect();
    };
  }, []);

  return info;
}
