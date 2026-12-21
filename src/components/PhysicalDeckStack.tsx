import { motion } from 'framer-motion';
import { getDeckAspectRatio } from '../data/tarotSystems';
import type { CardBackStyle, CustomDeckSkin } from '../types/tarot';
import { TarotCardView } from './TarotCardView';

interface PhysicalDeckStackProps {
  deckSkinId: string;
  customDeck?: CustomDeckSkin | null;
  backStyle: CardBackStyle;
  isShuffling: boolean;
  isDark: boolean;
  reducedMotion: boolean;
  size: 'mobile' | 'desktop';
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  ariaLabel: string;
}

const EASE_ENTER: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Physically Grounded 78-Card Deck Prism.
 * - Eliminates fake per-card internal drop shadows that smeared across stacked cards.
 * - Renders a unified sculpted cardstock block with layered paper-edge striations on its right & bottom faces.
 * - Casts a single grounded contact + ambient shadow strictly contained inside its own reserved layout padding,
 *   guaranteeing zero bleed or overlap onto text below.
 */
export function PhysicalDeckStack({
  deckSkinId,
  customDeck,
  backStyle,
  isShuffling,
  isDark,
  reducedMotion,
  size,
  onClick,
  ariaLabel,
}: PhysicalDeckStackProps) {
  const deckAspect = getDeckAspectRatio(deckSkinId, customDeck);
  const cardH = size === 'desktop' ? 272 : 184;
  const cardW = Math.round(cardH * deckAspect);
  const stackThickness = size === 'desktop' ? 16 : 12;

  return (
    <div
      className="relative inline-flex select-none items-center justify-center"
      style={{
        paddingRight: `${stackThickness + 18}px`,
        paddingBottom: `${stackThickness + 20}px`,
        paddingLeft: '8px',
        paddingTop: '6px',
      }}
    >
      <button
        type="button"
        disabled={isShuffling}
        onClick={onClick}
        aria-label={ariaLabel}
        style={{ width: `${cardW}px`, height: `${cardH}px` }}
        className="group relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-default"
      >
        {/* Single Grounded Cast + Contact Box-Shadow Layer (Zero Offscreen GPU Blur Allocation) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[5px] transition-opacity duration-300"
          style={{
            transform: `translate(${stackThickness - 1}px, ${stackThickness + 1}px)`,
            boxShadow: isDark
              ? '0 18px 30px rgba(1, 6, 4, 0.62), 0 4px 10px rgba(0, 4, 2, 0.5)'
              : '0 14px 24px rgba(28, 22, 14, 0.22), 0 3px 8px rgba(28, 22, 14, 0.14)',
            opacity: isShuffling ? 0.32 : 0.92,
          }}
        />

        {/* Right Cardstock Edge Wall — 78 Stacked 350g Ivory Paper Striations */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 transition-opacity duration-200"
          style={{
            left: '100%',
            width: `${stackThickness}px`,
            height: '100%',
            transformOrigin: 'left top',
            transform: 'skewY(45deg)',
            borderTopRightRadius: '3px',
            borderBottomRightRadius: '3px',
            backgroundImage: isDark
              ? 'linear-gradient(90deg, rgba(240,232,214,0.92) 0%, rgba(196,184,160,0.88) 45%, rgba(128,118,98,0.95) 100%), repeating-linear-gradient(90deg, rgba(46,38,26,0.22) 0px, rgba(46,38,26,0.22) 1px, transparent 1px, transparent 2.5px)'
              : 'linear-gradient(90deg, #efe8d8 0%, #dcd2bc 55%, #bfb299 100%), repeating-linear-gradient(90deg, rgba(64,52,36,0.16) 0px, rgba(64,52,36,0.16) 1px, transparent 1px, transparent 2.5px)',
            backgroundBlendMode: 'multiply',
            borderRight: isDark
              ? '1px solid rgba(36, 28, 18, 0.7)'
              : '1px solid rgba(90, 74, 52, 0.35)',
            opacity: isShuffling ? 0.15 : 1,
          }}
        />

        {/* Bottom Cardstock Edge Wall — Matching Layered Horizontal Paper Striations */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 transition-opacity duration-200"
          style={{
            top: '100%',
            width: '100%',
            height: `${stackThickness}px`,
            transformOrigin: 'left top',
            transform: 'skewX(45deg)',
            borderBottomLeftRadius: '3px',
            borderBottomRightRadius: '3px',
            backgroundImage: isDark
              ? 'linear-gradient(180deg, rgba(212,201,178,0.92) 0%, rgba(154,143,120,0.94) 55%, rgba(98,90,74,0.98) 100%), repeating-linear-gradient(0deg, rgba(38,30,20,0.26) 0px, rgba(38,30,20,0.26) 1px, transparent 1px, transparent 2.5px)'
              : 'linear-gradient(180deg, #e2d8c2 0%, #c8bca4 60%, #aba088 100%), repeating-linear-gradient(0deg, rgba(64,52,36,0.18) 0px, rgba(64,52,36,0.18) 1px, transparent 1px, transparent 2.5px)',
            backgroundBlendMode: 'multiply',
            borderBottom: isDark
              ? '1px solid rgba(24, 18, 12, 0.8)'
              : '1px solid rgba(90, 74, 52, 0.38)',
            opacity: isShuffling ? 0.15 : 1,
          }}
        />

        {/* Riffle Shuffle Left/Right Halves (Rendered Only During Active Shuffling) */}
        {isShuffling && !reducedMotion ? (
          [0, 1, 2, 3].map((idx) => {
            const isLeft = idx % 2 === 0;
            const splitX = isLeft ? -48 : 48;
            return (
              <motion.div
                key={idx}
                className="absolute inset-0 overflow-hidden rounded-[4px]"
                animate={{
                  x: [0, splitX, splitX * 0.15, 0],
                  y: [0, -8 - idx * 1.5, -1, 0],
                  rotate: [0, isLeft ? -4.5 : 4.5, isLeft ? 1 : -1, 0],
                }}
                transition={{
                  duration: 0.78,
                  delay: idx * 0.055,
                  ease: EASE_ENTER,
                }}
                style={{
                  boxShadow: '0 6px 14px rgba(0,0,0,0.34)',
                }}
              >
                <TarotCardView
                  isRevealed={false}
                  interactiveTilt={false}
                  noShadow
                  deckSkinId={deckSkinId}
                  customDeck={customDeck}
                  backStyle={backStyle}
                  className="h-full w-full"
                />
              </motion.div>
            );
          })
        ) : (
          /* Single Crisp Top Card Face Resting Flush On the Sculpted Cardstock Block */
          <div
            className="relative h-full w-full overflow-hidden rounded-[4px] transition-transform duration-200 group-hover:-translate-y-0.5"
            style={{
              border: '1px solid var(--card-edge)',
              boxShadow: 'inset 0 1px 0 rgba(255, 250, 238, 0.28)',
            }}
          >
            <TarotCardView
              isRevealed={false}
              interactiveTilt={false}
              noShadow
              deckSkinId={deckSkinId}
              customDeck={customDeck}
              backStyle={backStyle}
              className="h-full w-full"
            />
          </div>
        )}
      </button>
    </div>
  );
}
