import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { RotateCw } from 'lucide-react';

interface TarotPlateImageProps {
  src: string;
  alt: string;
  paperGround: string;
  filterClass?: string;
  showVellum?: boolean;
  className?: string;
  imgClassName?: string;
  imgStyle?: CSSProperties;
  loading?: 'lazy' | 'eager';
  draggable?: boolean;
  retryLabel?: string;
}

const RETRY_LABEL_BY_LANG: Record<string, string> = {
  zh: '重试',
  en: 'Retry',
  ja: '再読込',
  fr: 'Réessayer',
  es: 'Reintentar',
  de: 'Erneut',
};

function resolveFallbackRetryLabel(): string {
  if (typeof document === 'undefined') return 'Retry';
  const code = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  return RETRY_LABEL_BY_LANG[code] ?? 'Retry';
}

/**
 * Unified archival Tarot plate loader.
 * - Preserves warm paper stock ground (never flashes black during slow network loads).
 * - Immediately paints already-cached images without spinner flicker.
 * - Shows a delicate rotating brass ring while fetching, plus manual single-plate retry on error.
 */
export function TarotPlateImage({
  src,
  alt,
  paperGround,
  filterClass = '',
  showVellum = false,
  className = '',
  imgClassName = 'h-full w-full object-contain',
  imgStyle,
  loading = 'lazy',
  draggable = false,
  retryLabel,
}: TarotPlateImageProps) {
  const effectiveRetryLabel = retryLabel ?? resolveFallbackRetryLabel();
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [retryNonce, setRetryNonce] = useState(0);

  const effectiveSrc = retryNonce > 0 ? `${src}${src.includes('?') ? '&' : '?'}r=${retryNonce}` : src;

  useLayoutEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setStatus('loaded');
    } else {
      setStatus('loading');
    }
  }, [effectiveSrc]);

  const handleRetry = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setStatus('loading');
    setRetryNonce((n) => n + 1);
  };

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ backgroundColor: paperGround }}
    >
      <img
        ref={imgRef}
        src={effectiveSrc}
        alt={alt}
        loading={loading}
        decoding="async"
        draggable={draggable}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        style={imgStyle}
        className={`${imgClassName} ${filterClass} transition-opacity duration-200 ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {showVellum && status === 'loaded' && (
        <div className="rws-centennial-vellum pointer-events-none absolute inset-0" />
      )}

      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span
            className="h-[18px] w-[18px] animate-spin rounded-full border-[1.5px] border-t-transparent opacity-70"
            style={{
              borderColor: 'rgba(138, 102, 54, 0.72)',
              borderTopColor: 'transparent',
            }}
          />
        </div>
      )}

      {status === 'error' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 p-2 text-center">
          <span
            role="button"
            tabIndex={0}
            aria-label={effectiveRetryLabel}
            onClick={handleRetry}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleRetry(e);
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] px-2 py-1 text-[11px] font-medium"
            style={{
              backgroundColor: 'rgba(20, 18, 14, 0.72)',
              color: '#f3eee5',
              border: '1px solid rgba(224, 194, 136, 0.4)',
            }}
          >
            <RotateCw className="h-3 w-3" />
            <span>{effectiveRetryLabel}</span>
          </span>
        </div>
      )}
    </div>
  );
}
