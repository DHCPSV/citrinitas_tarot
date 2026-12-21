import { memo, useEffect, useRef, useState } from 'react';
import { TAROT_BY_ID } from '../data/tarotDeck';
import { getDeckAspectRatio, getDeckPaperGround } from '../data/tarotSystems';
import { TarotPlateImage } from './TarotPlateImage';
import type {
  BuiltinDeckSkinId,
  CardBackStyle,
  CustomDeckSkin,
  TarotCard,
} from '../types/tarot';

interface TarotCardViewProps {
  card?: TarotCard;
  isRevealed: boolean;
  isReversed?: boolean;
  deckSkinId: string;
  customDeck?: CustomDeckSkin | null;
  backStyle: CardBackStyle;
  imageQuality?: 'thumb' | 'full';
  interactiveTilt?: boolean;
  noShadow?: boolean;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
  retryLabel?: string;
}

export function toThumbSrc(src: string): string {
  if (!src.startsWith('./cards/') || src.includes('/thumbs/')) return src;
  const lastSlash = src.lastIndexOf('/');
  if (lastSlash === -1) return src;
  return `${src.slice(0, lastSlash)}/thumbs/${src.slice(lastSlash + 1)}`;
}

function resolveBuiltinFace(
  card: TarotCard,
  builtin: BuiltinDeckSkinId
): { src: string; filterClass: string; showVellum: boolean } {
  const rwsSrc = TAROT_BY_ID[card.id]?.image ?? card.image;
  switch (builtin) {
    case 'marseille-dodal':
      return {
        src: `./cards/marseille-dodal/${card.id}.jpg`,
        filterClass: 'rws-img-original',
        showVellum: false,
      };
    case 'marseille-conver':
      return {
        src: `./cards/marseille-conver/${card.id}.jpg`,
        filterClass: 'rws-img-original',
        showVellum: false,
      };
    case 'marseille-besancon':
      return {
        src: `./cards/marseille-besancon/${card.id}.jpg`,
        filterClass: 'rws-img-original',
        showVellum: false,
      };
    case 'sola-busca-brera':
      return {
        src: `./cards/sola-busca/${card.id}.jpg`,
        filterClass: 'rws-img-original',
        showVellum: false,
      };
    case 'sola-busca-copper':
      return {
        src: `./cards/sola-busca/${card.id}.jpg`,
        filterClass: 'rws-img-etching',
        showVellum: false,
      };
    case 'pam-a-1909':
      return { src: rwsSrc, filterClass: 'rws-img-original', showVellum: false };
    case 'etching-mono':
      return { src: rwsSrc, filterClass: 'rws-img-etching', showVellum: false };
    case 'centennial-1909':
    default:
      return { src: rwsSrc, filterClass: 'rws-img-centennial', showVellum: true };
  }
}

export function resolveCardFace(
  card: TarotCard,
  deckSkinId: string,
  customDeck?: CustomDeckSkin | null,
  quality: 'thumb' | 'full' = 'full'
): { src: string; filterClass: string; showVellum: boolean; aspectRatio: number; paperGround: string } {
  const aspectRatio = getDeckAspectRatio(deckSkinId, customDeck);
  const paperGround = getDeckPaperGround(deckSkinId, customDeck);
  if (customDeck && customDeck.id === deckSkinId) {
    const customImg = customDeck.cardImages[card.id];
    if (customImg) {
      return { src: customImg, filterClass: '', showVellum: false, aspectRatio, paperGround };
    }
    const base = resolveBuiltinFace(card, customDeck.fallbackFilter);
    return {
      ...base,
      src: quality === 'thumb' ? toThumbSrc(base.src) : base.src,
      aspectRatio,
      paperGround,
    };
  }

  const base = resolveBuiltinFace(card, deckSkinId as BuiltinDeckSkinId);
  return {
    ...base,
    src: quality === 'thumb' ? toThumbSrc(base.src) : base.src,
    aspectRatio,
    paperGround,
  };
}

function CardBackArtwork({
  backStyle,
  deckSkinId,
  customDeck,
}: {
  backStyle: CardBackStyle;
  deckSkinId: string;
  customDeck?: CustomDeckSkin | null;
}) {
  if (backStyle === 'custom' && customDeck?.backImage) {
    return (
      <div className="relative h-full w-full bg-[#1a1816]">
        <img
          src={customDeck.backImage}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (backStyle === 'pam-a-crackle') {
    return (
      <div className="relative h-full w-full bg-[#e8dcc6]">
        <img
          src="./cards/rws-1909/thumbs/Cover.jpg"
          alt=""
          aria-hidden="true"
          decoding="async"
          draggable={false}
          className={`h-full w-full object-cover ${
            deckSkinId === 'etching-mono'
              ? 'rws-img-etching'
              : deckSkinId === 'centennial-1909'
              ? 'rws-img-centennial'
              : ''
          }`}
        />
        <div
          className="pointer-events-none absolute inset-[5px] rounded-[2px]"
          style={{ border: '1px solid rgba(92, 66, 44, 0.32)' }}
        />
      </div>
    );
  }

  if (backStyle === 'walnut-minimal') {
    return (
      <div className="relative h-full w-full bg-[#1a1816] p-[7%]">
        <svg viewBox="0 0 180 300" className="h-full w-full" aria-hidden="true" preserveAspectRatio="none">
          <rect x="2" y="2" width="176" height="296" rx="2" fill="none" stroke="#d5cab7" strokeOpacity="0.45" strokeWidth="1.2" />
          <rect x="12" y="12" width="156" height="276" rx="1" fill="none" stroke="#d5cab7" strokeOpacity="0.22" strokeWidth="0.8" />
          <polygon points="90,120 112,150 90,180 68,150" fill="none" stroke="#d5cab7" strokeOpacity="0.62" strokeWidth="1.05" />
          <circle cx="90" cy="150" r="3" fill="#d5cab7" fillOpacity="0.72" />
        </svg>
      </div>
    );
  }

  if (backStyle === 'centennial-botanical') {
    return (
      <div className="relative h-full w-full bg-[#e6dcc8] p-[6%]">
        <svg viewBox="0 0 180 300" className="h-full w-full" aria-hidden="true" preserveAspectRatio="none">
          <rect x="2" y="2" width="176" height="296" rx="3" fill="#dfd3bc" stroke="#536661" strokeWidth="1.5" />
          <rect x="9" y="9" width="162" height="282" rx="2" fill="none" stroke="#8a6c3c" strokeWidth="0.9" strokeOpacity="0.82" />
          <g stroke="#4a5d58" strokeWidth="1" fill="none" strokeOpacity="0.85">
            <line x1="90" y1="22" x2="90" y2="278" strokeOpacity="0.35" />
            <line x1="22" y1="150" x2="158" y2="150" strokeOpacity="0.35" />
            <ellipse cx="90" cy="150" rx="54" ry="96" />
            <ellipse cx="90" cy="150" rx="34" ry="62" stroke="#8a6c3c" />
            <polygon points="90,34 146,150 90,266 34,150" strokeOpacity="0.62" />
            <circle cx="90" cy="150" r="22" stroke="#8a6c3c" strokeWidth="1.2" />
            <circle cx="90" cy="54" r="9" />
            <circle cx="90" cy="246" r="9" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-[#161412] p-[5.5%]">
      <svg viewBox="0 0 180 300" className="h-full w-full" aria-hidden="true" preserveAspectRatio="none">
        <rect x="2" y="2" width="176" height="296" rx="3" fill="#1b1815" stroke="#c8a86b" strokeWidth="1.3" strokeOpacity="0.72" />
        <rect x="9" y="9" width="162" height="282" rx="2" fill="none" stroke="#c8a86b" strokeWidth="0.7" strokeOpacity="0.38" />
        <g stroke="#d2b47a" fill="none" strokeLinecap="round">
          <line x1="90" y1="22" x2="90" y2="278" strokeWidth="0.6" strokeOpacity="0.28" />
          <line x1="22" y1="150" x2="158" y2="150" strokeWidth="0.6" strokeOpacity="0.28" />
          <polygon points="90,26 152,150 90,274 28,150" strokeWidth="0.95" strokeOpacity="0.62" />
          <circle cx="90" cy="150" r="30" strokeWidth="0.95" strokeOpacity="0.76" />
          <polygon
            points="90,123 95.5,144.5 117,150 95.5,155.5 90,177 84.5,155.5 63,150 84.5,144.5"
            strokeWidth="0.95"
            strokeOpacity="0.9"
            fill="#c8a86b"
            fillOpacity="0.14"
          />
          <circle cx="90" cy="150" r="3.4" fill="#c8a86b" stroke="none" />
          <path d="M 18 30 L 18 18 L 30 18" strokeWidth="1.1" strokeOpacity="0.78" />
          <path d="M 162 30 L 162 18 L 150 18" strokeWidth="1.1" strokeOpacity="0.78" />
          <path d="M 18 270 L 18 282 L 30 282" strokeWidth="1.1" strokeOpacity="0.78" />
          <path d="M 162 270 L 162 282 L 150 282" strokeWidth="1.1" strokeOpacity="0.78" />
        </g>
      </svg>
    </div>
  );
}

export const TarotCardView = memo(function TarotCardView({
  card,
  isRevealed,
  isReversed = false,
  deckSkinId,
  customDeck,
  backStyle,
  imageQuality = 'full',
  interactiveTilt,
  noShadow = false,
  className = '',
  onClick,
  ariaLabel,
  retryLabel,
}: TarotCardViewProps) {
  const face = card ? resolveCardFace(card, deckSkinId, customDeck, imageQuality) : null;
  const deckAspect = face?.aspectRatio ?? getDeckAspectRatio(deckSkinId, customDeck);
  const deckPaper = face?.paperGround ?? getDeckPaperGround(deckSkinId, customDeck);
  const cardId = card?.id ?? '';
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const prevRevealedRef = useRef(isRevealed);
  const prevCardIdRef = useRef(cardId);
  const prevReversedRef = useRef(isReversed);
  const [lifting, setLifting] = useState(false);
  const [reverseTransitionActive, setReverseTransitionActive] = useState(false);

  const tiltEnabled = interactiveTilt ?? Boolean(onClick);

  // Determine synchronously during render whether this update is an explicit
  // upright ↔ reversed toggle on the *same* already-revealed card.
  // On mount, card change, tab switch, or initial flip-from-back, we render the
  // card immediately at its true orientation with transition: 'none' (zero spurious spin).
  const isUserOrientationToggle =
    prevCardIdRef.current === cardId &&
    prevRevealedRef.current === true &&
    isRevealed === true &&
    prevReversedRef.current !== isReversed;

  const shouldAnimateReverse = isUserOrientationToggle || reverseTransitionActive;

  // Tactile physical lift off the cloth during a 3D flip (zero idle cost; skips card swaps)
  useEffect(() => {
    const sameCard = prevCardIdRef.current === cardId;
    const revealedChanged = prevRevealedRef.current !== isRevealed;
    const orientationChanged = prevReversedRef.current !== isReversed;

    let liftTimer: number | undefined;
    let revTimer: number | undefined;

    if (sameCard && revealedChanged) {
      setLifting(true);
      liftTimer = window.setTimeout(() => setLifting(false), 320);
    }

    if (sameCard && prevRevealedRef.current && isRevealed && orientationChanged) {
      setReverseTransitionActive(true);
      revTimer = window.setTimeout(() => setReverseTransitionActive(false), 380);
    } else if (!sameCard || !isRevealed) {
      setReverseTransitionActive(false);
    }

    prevCardIdRef.current = cardId;
    prevRevealedRef.current = isRevealed;
    prevReversedRef.current = isReversed;

    return () => {
      if (liftTimer !== undefined) window.clearTimeout(liftTimer);
      if (revTimer !== undefined) window.clearTimeout(revTimer);
    };
  }, [cardId, isRevealed, isReversed]);

  // Event-driven 3D pointer tilt & directional satin sheen (0% idle CPU, zero React state churn)
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tiltEnabled || e.pointerType !== 'mouse') return;
    if (document.documentElement.dataset.reducedMotion === 'true') return;
    const el = sceneRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.classList.add('is-tilting');
    el.style.setProperty('--tilt-rx', `${(-ny * 6.5).toFixed(2)}deg`);
    el.style.setProperty('--tilt-ry', `${(nx * 6.5).toFixed(2)}deg`);
    el.style.setProperty('--sheen-x', `${(50 + nx * 38).toFixed(1)}%`);
    el.style.setProperty('--sheen-y', `${(50 + ny * 38).toFixed(1)}%`);
    el.style.setProperty('--sheen-o', '1');
  };

  const handlePointerLeave = () => {
    const el = sceneRef.current;
    if (!el) return;
    el.classList.remove('is-tilting');
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
    el.style.setProperty('--sheen-o', '0');
  };

  return (
    <div
      ref={sceneRef}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={tiltEnabled ? handlePointerMove : undefined}
      onPointerLeave={tiltEnabled ? handlePointerLeave : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      style={{
        aspectRatio: String(deckAspect),
        transform: lifting ? 'translateY(-10px) scale(1.045)' : 'translateY(0) scale(1)',
        transition: 'transform 290ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`rws-card-scene relative select-none ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      <div className="rws-card-tilt">
        <div className={`rws-card-inner ${isRevealed ? 'is-revealed' : ''}`}>
          {/* Face Down */}
          <div
            className="rws-card-face rws-card-back"
            style={{
              border: '1px solid var(--card-edge)',
              boxShadow: noShadow ? 'none' : lifting ? 'var(--card-shadow-lift)' : 'var(--card-shadow)',
            }}
          >
            <CardBackArtwork backStyle={backStyle} deckSkinId={deckSkinId} customDeck={customDeck} />
            {tiltEnabled && <div className="rws-card-sheen pointer-events-none absolute inset-0" />}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ boxShadow: 'inset 0 1px 0 rgba(255,248,232,0.16)' }}
            />
          </div>

          {/* Face Up — 350g Cardstock Bevel (True Historical Aspect Ratio, Zero Cropping) */}
          <div
            className="rws-card-face rws-card-front"
            style={{
              backgroundColor: deckPaper,
              border: '1px solid var(--card-edge)',
              boxShadow: noShadow ? 'none' : lifting ? 'var(--card-shadow-lift)' : 'var(--card-shadow)',
            }}
          >
            {card && face && (
              <div
                className="relative h-full w-full"
                style={{
                  transform: isReversed ? 'rotate(180deg)' : 'none',
                  transition: shouldAnimateReverse
                    ? 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)'
                    : 'none',
                }}
              >
                <TarotPlateImage
                  src={face.src}
                  alt={ariaLabel ?? ''}
                  paperGround={deckPaper}
                  filterClass={face.filterClass}
                  showVellum={face.showVellum}
                  loading="lazy"
                  retryLabel={retryLabel}
                />
                <div className="rws-card-bevel pointer-events-none absolute inset-0" />
              </div>
            )}
            {tiltEnabled && <div className="rws-card-sheen pointer-events-none absolute inset-0" />}
          </div>
        </div>
      </div>
    </div>
  );
});
