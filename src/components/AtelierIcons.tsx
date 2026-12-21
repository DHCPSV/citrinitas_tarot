import type { SVGProps } from 'react';
import type { ElementType, SpreadTemplate } from '../types/tarot';

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
  active?: boolean;
};

/**
 * Custom Bespoke Instrument Iconography for Arcana.
 * Drawn on a unified 20×20 optical grid with calibrated 1.45px hairline strokes
 * so every control shares the exact architectural weight of fine-press instrumentation.
 */

export function IconTable({ size = 18, active, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...rest}>
      <rect
        x="2.25"
        y="3.25"
        width="15.5"
        height="13.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth={active ? 1.65 : 1.4}
      />
      <rect
        x="7.25"
        y="5.75"
        width="5.5"
        height="8.5"
        rx="0.75"
        stroke="currentColor"
        strokeWidth={active ? 1.55 : 1.3}
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.14 : 0}
      />
      <circle cx="10" cy="10" r="0.95" fill="currentColor" />
    </svg>
  );
}

export function IconJournal({ size = 18, active, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...rest}>
      <path
        d="M4.25 2.75H14.5C15.19 2.75 15.75 3.31 15.75 4V16C15.75 16.69 15.19 17.25 14.5 17.25H4.25V2.75Z"
        stroke="currentColor"
        strokeWidth={active ? 1.65 : 1.4}
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.12 : 0}
      />
      <line x1="6.75" y1="2.75" x2="6.75" y2="17.25" stroke="currentColor" strokeWidth="1.25" />
      <line x1="9.25" y1="7" x2="13.25" y2="7" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <line x1="9.25" y1="10.25" x2="12.5" y2="10.25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

export function IconCompendium({ size = 18, active, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...rest}>
      <path
        d="M5.75 4.25V3.5C5.75 2.95 6.2 2.5 6.75 2.5H15C15.55 2.5 16 2.95 16 3.5V14.75C16 15.3 15.55 15.75 15 15.75H14.25"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeOpacity="0.62"
      />
      <rect
        x="4"
        y="4.5"
        width="9.75"
        height="13.25"
        rx="1.25"
        stroke="currentColor"
        strokeWidth={active ? 1.65 : 1.4}
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.14 : 0}
      />
      <polygon
        points="8.875,8.6 10.65,11.125 8.875,13.65 7.1,11.125"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export function IconAtelier({ size = 18, active, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...rest}>
      <path
        d="M 8.08 5.01 L 8.48 2.86 L 11.52 2.86 L 11.92 5.01 L 13.37 5.84 L 15.42 5.12 L 16.94 7.74 L 15.28 9.16 L 15.28 10.84 L 16.94 12.26 L 15.42 14.88 L 13.37 14.16 L 11.92 14.99 L 11.52 17.14 L 8.48 17.14 L 8.08 14.99 L 6.63 14.16 L 4.58 14.88 L 3.06 12.26 L 4.72 10.84 L 4.72 9.16 L 3.06 7.74 L 4.58 5.12 L 6.63 5.84 Z"
        stroke="currentColor"
        strokeWidth={active ? 1.6 : 1.38}
        strokeLinejoin="round"
        fill={active ? 'currentColor' : 'none'}
        fillOpacity={active ? 0.14 : 0}
      />
      <circle
        cx="10"
        cy="10"
        r="2.55"
        stroke="currentColor"
        strokeWidth={active ? 1.55 : 1.35}
      />
    </svg>
  );
}

export function IconAutoShuffle({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...rest}>
      <rect x="2.5" y="4.25" width="7.25" height="11.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect
        x="10.25"
        y="4.25"
        width="7.25"
        height="11.5"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="11 2.5"
      />
      <path d="M7.75 8.25H12.25M12.25 11.75H7.75" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
    </svg>
  );
}

export function IconManualTrace({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...rest}>
      <path
        d="M3 14.25C5.2 14.25 5.6 9.5 8.6 9.5C11.4 9.5 10.7 13.75 13.6 13.75C15.4 13.75 16.3 12.1 17 10.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M12.6 4.25L15.75 7.4L10.4 12.75L7.4 13.1L7.75 10.1L12.6 4.25Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconPhysicalDeck({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...rest}>
      <path d="M3 6.25V3.5H5.75M14.25 3.5H17V6.25M17 13.75V16.5H14.25M5.75 16.5H3V13.75" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="6.75" y="5.5" width="6.5" height="9" rx="0.8" stroke="currentColor" strokeWidth="1.45" />
      <path d="M10 8.25V11.75M8.25 10H11.75" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

export function IconCollectorTin({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...rest}>
      <rect x="3.25" y="3" width="11.25" height="14" rx="1.6" stroke="currentColor" strokeWidth="1.45" />
      <path d="M14.5 4.25L16.75 5.4V15.85L14.5 17" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
      <line x1="3.5" y1="12.25" x2="14.25" y2="12.25" stroke="currentColor" strokeWidth="1.25" />
      <line x1="3.5" y1="14.75" x2="14.25" y2="14.75" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function IconFolioPanel({ size = 17, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...rest}>
      <rect x="2.5" y="3.25" width="15" height="13.5" rx="1.5" stroke="currentColor" strokeWidth="1.45" />
      <line x1="12.25" y1="3.25" x2="12.25" y2="16.75" stroke="currentColor" strokeWidth="1.4" />
      <line x1="14.25" y1="7" x2="15.75" y2="7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="14.25" y1="10" x2="15.75" y2="10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function IconAiPrompt({ size = 16, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...rest}>
      <rect x="3.5" y="3" width="10.5" height="13.5" rx="1.4" stroke="currentColor" strokeWidth="1.45" />
      <line x1="6.25" y1="6.75" x2="11.25" y2="6.75" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="6.25" y1="9.75" x2="10.25" y2="9.75" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M14.75 11.5L15.4 13.6L17.5 14.25L15.4 14.9L14.75 17L14.1 14.9L12 14.25L14.1 13.6L14.75 11.5Z" fill="currentColor" />
    </svg>
  );
}

/**
 * Precision Classical Alchemical Element Symbols (Fire, Water, Air, Earth).
 * Replaces crooked Unicode combining slashes with crisp, centered geometric crossbars.
 */
export function ElementGlyph({
  element,
  size = 13,
  className = '',
}: {
  element: ElementType;
  size?: number;
  className?: string;
}) {
  const isUp = element === 'fire' || element === 'air';
  const hasBar = element === 'air' || element === 'earth';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className={`inline-block shrink-0 align-[-1.5px] ${className}`}
    >
      {isUp ? (
        <polygon
          points="7,2 12.1,11.4 1.9,11.4"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      ) : (
        <polygon
          points="1.9,2.6 12.1,2.6 7,12"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      )}
      {hasBar && (
        <line
          x1="2.9"
          y1={isUp ? '6.4' : '7.6'}
          x2="11.1"
          y2={isUp ? '6.4' : '7.6'}
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

/**
 * Dynamic Miniature Geometric Spread Schematic.
 * Renders the REAL spatial card positions of ANY built-in or user-created custom spread
 * inside a calibrated 28×20 instrument micro-plate — instant visual recognition, zero fluff!
 */
export function SpreadSchematic({
  spread,
  className = '',
}: {
  spread: SpreadTemplate;
  className?: string;
}) {
  if (spread.isFreeform || spread.slots.length === 0) {
    return (
      <svg
        width="26"
        height="18"
        viewBox="0 0 26 18"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <rect x="2" y="4" width="4.4" height="7" rx="0.7" stroke="currentColor" strokeWidth="1.15" strokeOpacity="0.85" />
        <rect x="10.5" y="2.5" width="4.4" height="7" rx="0.7" stroke="currentColor" strokeWidth="1.15" />
        <rect x="19" y="8" width="4.4" height="7" rx="0.7" stroke="currentColor" strokeWidth="1.15" strokeDasharray="1.8 1.2" strokeOpacity="0.75" />
      </svg>
    );
  }

  const count = spread.slots.length;
  const cw = count >= 8 ? 2.8 : count >= 5 ? 3.5 : count >= 3 ? 4.2 : 5.2;
  const ch = cw * 1.58;

  return (
    <svg
      width="26"
      height="18"
      viewBox="0 0 26 18"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {spread.slots.map((slot) => {
        const cx = 2.5 + (slot.x / 100) * 21;
        const cy = 2.2 + (slot.y / 100) * 13.6;
        const rot = slot.rotation ?? 0;
        return (
          <rect
            key={slot.id}
            x={cx - cw / 2}
            y={cy - ch / 2}
            width={cw}
            height={ch}
            rx="0.6"
            transform={rot ? `rotate(${rot} ${cx} ${cy})` : undefined}
            stroke="currentColor"
            strokeWidth="1.05"
            fill="currentColor"
            fillOpacity={rot ? 0.28 : 0.14}
          />
        );
      })}
    </svg>
  );
}
