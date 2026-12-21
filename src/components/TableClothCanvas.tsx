import type { AppSkinId } from '../types/tarot';

interface TableClothCanvasProps {
  skin: AppSkinId;
  enabled: boolean;
}

/**
 * Museum Reading Board Surface — Zero-Flash, 0% Idle GPU Cost.
 * Renders woven cloth texture, overhead warm desk-lamp falloff,
 * classical double-rule mitered brass reading mat frame, and a whisper-faint
 * etched geometric compass rose at the center of the board.
 */
export function TableClothCanvas({ skin, enabled }: TableClothCanvasProps) {
  if (!enabled || skin === 'porcelain') return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
      {/* Fine woven baize / charcoal linen / cotton fiber texture */}
      <div className="tactile-cloth-weave absolute inset-0" />

      {/* Warm overhead studio lamp illumination */}
      <div className="absolute inset-0" style={{ background: 'var(--cloth-lamp)' }} />

      {/* Grounded reading board edge vignette */}
      <div className="absolute inset-0" style={{ background: 'var(--cloth-vignette)' }} />

      {/* Whisper-faint static etched compass rose centered on the mat (zero GPU animation cost) */}
      <svg
        viewBox="0 0 400 400"
        className="absolute left-1/2 top-1/2 h-[min(74%,380px)] w-[min(74%,380px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.045]"
        fill="none"
      >
        <circle cx="200" cy="200" r="176" stroke="var(--accent)" strokeWidth="0.9" />
        <circle cx="200" cy="200" r="168" stroke="var(--accent)" strokeWidth="0.5" strokeDasharray="3 5" />
        <polygon points="200,24 376,200 200,376 24,200" stroke="var(--accent)" strokeWidth="0.7" />
        <line x1="200" y1="10" x2="200" y2="390" stroke="var(--accent)" strokeWidth="0.5" />
        <line x1="10" y1="200" x2="390" y2="200" stroke="var(--accent)" strokeWidth="0.5" />
        <circle cx="200" cy="200" r="54" stroke="var(--accent)" strokeWidth="0.7" />
      </svg>

      {/* Recessed Antique Wood/Baize Table Tray Depth */}
      <div className="reading-board-bezel absolute inset-0" />

      {/* Outer + Inner Double-Rule Classical Brass Mat Frame */}
      <div
        className="absolute inset-2.5 sm:inset-4"
        style={{
          border: '1px solid var(--mat-inlay)',
          borderRadius: '2px',
          boxShadow: 'inset 0 0 0 1px rgba(0, 0, 0, 0.16)',
        }}
      >
        <div
          className="absolute inset-[5px]"
          style={{
            border: '1px solid var(--mat-inlay-inner)',
          }}
        />
        {/* Four Mitered Brass Corner Brackets */}
        <span
          className="absolute -left-[1px] -top-[1px] h-4 w-4"
          style={{
            borderTop: '1.5px solid var(--accent-line)',
            borderLeft: '1.5px solid var(--accent-line)',
          }}
        />
        <span
          className="absolute -right-[1px] -top-[1px] h-4 w-4"
          style={{
            borderTop: '1.5px solid var(--accent-line)',
            borderRight: '1.5px solid var(--accent-line)',
          }}
        />
        <span
          className="absolute -bottom-[1px] -left-[1px] h-4 w-4"
          style={{
            borderBottom: '1.5px solid var(--accent-line)',
            borderLeft: '1.5px solid var(--accent-line)',
          }}
        />
        <span
          className="absolute -bottom-[1px] -right-[1px] h-4 w-4"
          style={{
            borderBottom: '1.5px solid var(--accent-line)',
            borderRight: '1.5px solid var(--accent-line)',
          }}
        />
      </div>
    </div>
  );
}
