import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { getDeckAspectRatio, getTraditionDeck } from '../data/tarotSystems';
import type { CustomDeckSkin, TarotCard, TarotTraditionId } from '../types/tarot';
import { resolveCardFace } from './TarotCardView';

interface AmbientDeckBackdropProps {
  traditionId: TarotTraditionId;
  deckSkinId: string;
  customDeck?: CustomDeckSkin | null;
  isDark: boolean;
  isMobile: boolean;
  isActive?: boolean;
}

const EASE_CINEMA: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Seeded-once shuffle of the 78-card tradition deck for organic visual distribution */
function shuffleDeckPool(traditionId: TarotTraditionId): TarotCard[] {
  const pool = [...getTraditionDeck(traditionId)];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool;
}

/**
 * Dynamically partitions the 78-card deck into `rowCount` seamless closed rings.
 * - Automatically scales row count up on tall portrait screens (e.g. 6–9 rows) and down
 *   on compact landscape windows (e.g. 3–4 rows) so top, bottom, left, and right edges
 *   are 100% covered with ZERO blank gaps at every aspect ratio.
 * - Each half-track is guaranteed wider than the viewport + 360px margin before doubling,
 *   ensuring zero horizontal seams from Frame 0 even on 2560px+ ultrawide screens.
 */
function buildAdaptiveRings(
  shuffledPool: TarotCard[],
  rowCount: number,
  cardsPerRow: number
): TarotCard[][] {
  const n = shuffledPool.length;
  if (n === 0) return [];
  const rows: TarotCard[][] = [];
  let cursor = 0;

  for (let r = 0; r < rowCount; r++) {
    const row: TarotCard[] = [];
    for (let c = 0; c < cardsPerRow; c++) {
      row.push(shuffledPool[(cursor + c) % n]);
    }
    rows.push(row);
    cursor = (cursor + cardsPerRow) % n;
  }
  return rows;
}

/**
 * Full-Bleed Adaptive Seamless Endless-Ring Welcome Backdrop.
 * - Uses ResizeObserver (0% idle CPU polling) to adapt row count dynamically to container height.
 * - Pure CSS GPU-composited translate3d animation; unmounts completely once shuffling starts.
 */
export function AmbientDeckBackdrop({
  traditionId,
  deckSkinId,
  customDeck,
  isDark,
  isActive = true,
}: AmbientDeckBackdropProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [pageVisible, setPageVisible] = useState(() =>
    typeof document !== 'undefined' ? !document.hidden : true
  );
  const [box, setBox] = useState<{ w: number; h: number }>(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  useEffect(() => {
    const onVis = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setBox((prev) =>
          Math.abs(prev.w - rect.width) > 8 || Math.abs(prev.h - rect.height) > 8
            ? { w: Math.round(rect.width), h: Math.round(rect.height) }
            : prev
        );
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Stable shuffled deck order per tradition so resizing doesn't randomly reshuffle cards
  const shuffledPool = useMemo(() => shuffleDeckPool(traditionId), [traditionId]);

  // Exact geometry matching Tailwind responsive widths below & true historical deck aspect ratio
  const deckAspect = getDeckAspectRatio(deckSkinId, customDeck);
  const cardW = box.w < 640 ? 106 : box.w < 1024 ? 134 : 152;
  const gap = box.w < 640 ? 14 : 16;
  const cardH = Math.round(cardW / deckAspect);
  const rowPitch = cardH + gap;
  const colPitch = cardW + gap;

  // Always render enough rows to cover 100% of container height with +1 full bleed buffer
  const rowCount = Math.max(3, Math.min(12, Math.ceil(box.h / rowPitch) + 1));
  // Match ring width cleanly without excessive hidden offscreen card layers on low-RAM phones
  const cardsPerRow =
    box.w < 640
      ? Math.max(6, Math.min(10, Math.ceil(box.w / colPitch) + 2))
      : Math.max(12, Math.min(24, Math.ceil(box.w / colPitch) + 3));

  const rows = useMemo(
    () => buildAdaptiveRings(shuffledPool, rowCount, cardsPerRow),
    [shuffledPool, rowCount, cardsPerRow]
  );
  const animPaused = !isActive || !pageVisible;

  return (
    <motion.div
      ref={containerRef}
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.035 }}
      transition={{ duration: 0.68, ease: EASE_CINEMA }}
      style={{ contain: 'layout style paint' }}
      className={`pointer-events-none absolute inset-0 z-[1] overflow-hidden select-none ${
        animPaused ? 'ambient-paused' : ''
      }`}
    >
      {/* Height-Adaptive Seamless Head-to-Tail Endless Card Rings — 100% Full Bleed Edge-to-Edge */}
      <div
        className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col gap-3.5 sm:gap-4"
        style={{
          opacity: isDark ? 0.3 : 0.18,
        }}
      >
        {rows.map((cards, rowIdx) => {
          const dir = rowIdx % 2 === 0 ? 'ambient-drift-left' : 'ambient-drift-right';
          // Tune speed proportionally to cardsPerRow so visual drift stays a calm ~14 px/s
          const baseSec = Math.round((cardsPerRow * colPitch) / 14);
          const duration = `${baseSec + ((rowIdx * 19) % 44)}s`;
          const delay = `-${(rowIdx * 41 + 26) % baseSec}s`;
          const ring = [...cards, ...cards];

          return (
            <div key={rowIdx} className="w-full shrink-0 overflow-hidden">
              <div
                className={`flex w-max ${dir}`}
                style={
                  {
                    '--drift-duration': duration,
                    animationDelay: delay,
                  } as React.CSSProperties
                }
              >
                {ring.map((card, i) => {
                  const face = resolveCardFace(card, deckSkinId, customDeck, 'thumb');
                  return (
                    <div
                      key={`${rowIdx}-${card.id}-${i}`}
                      className="shrink-0 pr-3.5 sm:pr-4"
                    >
                      <div
                        className="relative w-[106px] overflow-hidden rounded-[4px] sm:w-[134px] lg:w-[152px]"
                        style={{
                          aspectRatio: String(face.aspectRatio),
                          backgroundColor: face.paperGround,
                          border: '1px solid var(--card-edge)',
                        }}
                      >
                        <img
                          src={face.src}
                          alt=""
                          decoding="async"
                          draggable={false}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Central Atmospheric Focus Veil (Safari-15-Safe CSS Variables, Zero Overdraw) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 62% at 50% 50%, var(--veil-94) 0%, var(--veil-84) 34%, var(--veil-56) 66%, var(--veil-32) 100%)',
        }}
      />

      {/* Soft Cinema Edge Feather Along Top & Bottom Perimeter */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, var(--veil-76) 0%, transparent 14%, transparent 86%, var(--veil-76) 100%)',
        }}
      />
    </motion.div>
  );
}
