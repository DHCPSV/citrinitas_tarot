import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  AppLanguage,
  CardBackStyle,
  CustomDeckSkin,
  PhysicalCardState,
} from '../types/tarot';
import { tarotAcoustics } from '../utils/audio';
import { WHEEL_HINT_COPY } from './OnboardingGuideModal';
import { TarotCardView } from './TarotCardView';

interface CircularCardWheelProps {
  cards: PhysicalCardState[];
  totalDeckSize: number;
  isMobile: boolean;
  viewportWidth: number;
  containerOffsetW?: number;
  deckScale: number;
  language: AppLanguage;
  drawLabel: string;
  deckSkinId: string;
  customDeck?: CustomDeckSkin | null;
  backStyle: CardBackStyle;
  soundEnabled: boolean;
  onDrawCard: (card: PhysicalCardState) => void;
}

function wrapMod(value: number, n: number): number {
  if (n <= 0) return 0;
  return ((value % n) + n) % n;
}

/** Shortest signed distance on a circular ring of length n in [-n/2, +n/2) */
function circularDelta(index: number, center: number, n: number): number {
  if (n <= 0) return 0;
  let d = wrapMod(index - center, n);
  if (d >= n / 2) d -= n;
  return d;
}

export function CircularCardWheel({
  cards,
  totalDeckSize,
  isMobile,
  viewportWidth,
  containerOffsetW = 0,
  deckScale,
  language,
  drawLabel,
  deckSkinId,
  customDeck,
  backStyle,
  soundEnabled,
  onDrawCard,
}: CircularCardWheelProps) {
  const n = cards.length;
  const wheelRef = useRef<HTMLDivElement | null>(null);
  const rotationRef = useRef(0);
  const targetRotationRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number>(0);

  // Desktop mouse drag state
  const mouseDragRef = useRef<{
    active: boolean;
    startX: number;
    startRot: number;
    moved: boolean;
  }>({ active: false, startX: 0, startRot: 0, moved: false });

  // Mobile touch gesture state: edge-auto-spin + swipe-UP-to-draw (NEVER draws on horizontal release!)
  const touchRef = useRef<{
    active: boolean;
    id: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    clientX: number;
    pickedIdx: number;
    pullY: number;
    mode: 'idle' | 'browse' | 'pull';
    lastTickIdx: number;
  }>({
    active: false,
    id: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    clientX: 0,
    pickedIdx: 0,
    pullY: 0,
    mode: 'idle',
    lastTickIdx: -1,
  });

  const [rotation, setRotation] = useState(0);
  const [hoveredSlot, setHoveredSlot] = useState<number | null>(null);
  const [touchActiveIdx, setTouchActiveIdx] = useState<number | null>(null);
  const [pullOffsetY, setPullOffsetY] = useState(0);
  const lastSoundIndexRef = useRef<number>(-1);

  const availW = Math.max(240, viewportWidth - containerOffsetW - (isMobile ? 16 : 32));
  const cardW = Math.round((isMobile ? 58 : 66) * deckScale);

  // Virtual circle geometry — generous spacing so the engraved 1–78 numbers are effortless to read & touch
  const radius = isMobile
    ? Math.max(460, Math.min(720, availW * 1.48))
    : Math.max(760, Math.min(1180, availW * 0.92));
  const angleStepDeg = isMobile ? 4.35 : 3.45;
  const maxVisibleHalf = Math.min(
    Math.floor(n / 2),
    isMobile ? 8 : Math.min(14, Math.max(9, Math.floor(availW / 74)))
  );

  const playTick = useCallback(
    (cardIdx: number) => {
      if (!soundEnabled || cardIdx === lastSoundIndexRef.current) return;
      lastSoundIndexRef.current = cardIdx;
      tarotAcoustics.playSlide(true);
    },
    [soundEnabled]
  );

  // Keep rotation valid when cards are drawn
  useEffect(() => {
    if (n === 0) return;
    rotationRef.current = wrapMod(rotationRef.current, n);
    targetRotationRef.current = wrapMod(targetRotationRef.current, n);
    setRotation(rotationRef.current);
  }, [n]);

  // Smooth rAF loop for inertia settling + mobile edge auto-rotation
  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    lastFrameRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameRef.current) / 1000));
      lastFrameRef.current = now;

      let keepGoing = false;

      // Mobile edge-zone continuous auto-spin when holding near left or right edge
      const tState = touchRef.current;
      const el = wheelRef.current;
      if (tState.active && tState.mode === 'browse' && el && n > 1) {
        const rect = el.getBoundingClientRect();
        const relX = (tState.clientX - rect.left) / Math.max(rect.width, 1);
        const edgeZone = 0.22;
        let speed = 0; // cards per second
        if (relX < edgeZone) {
          const depth = Math.min(1, (edgeZone - relX) / edgeZone);
          speed = -(2.4 + depth * 9.5);
        } else if (relX > 1 - edgeZone) {
          const depth = Math.min(1, (relX - (1 - edgeZone)) / edgeZone);
          speed = 2.4 + depth * 9.5;
        }
        if (speed !== 0) {
          targetRotationRef.current += speed * dt;
          rotationRef.current += speed * dt;
          const wrapped = wrapMod(rotationRef.current, n);
          const centerIdx = wrapMod(Math.round(wrapped), n);
          playTick(centerIdx);
          setRotation(wrapped);
          // Also keep the card under the finger focused!
          const anglePerPx = (angleStepDeg / Math.max(radius * (Math.PI / 180), 1));
          const offsetSlots = (tState.clientX - (rect.left + rect.width / 2)) * (anglePerPx / angleStepDeg);
          const underIdx = wrapMod(Math.round(wrapped + offsetSlots), n);
          tState.pickedIdx = underIdx;
          setTouchActiveIdx(underIdx);
          keepGoing = true;
        }
      }

      // Smooth exponential damping toward targetRotationRef (desktop wheel inertia & drag settle)
      if (!tState.active || tState.mode !== 'browse' || !keepGoing) {
        const diff = circularDelta(targetRotationRef.current, rotationRef.current, n || 1);
        if (Math.abs(diff) > 0.002) {
          const lerp = 1 - Math.exp(-14 * dt);
          rotationRef.current = wrapMod(rotationRef.current + diff * lerp, n || 1);
          setRotation(rotationRef.current);
          keepGoing = true;
        } else if (diff !== 0) {
          rotationRef.current = wrapMod(targetRotationRef.current, n || 1);
          setRotation(rotationRef.current);
        }
      }

      if (tState.active && tState.mode === 'browse') {
        keepGoing = true;
      }

      if (keepGoing) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  }, [n, angleStepDeg, radius, playTick]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Wheel rotation on desktop (vertical or horizontal mouse wheel spins the circular deck)
  const handleWheel = (e: React.WheelEvent) => {
    if (n <= 1) return;
    const raw = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (raw === 0) return;
    targetRotationRef.current = wrapMod(targetRotationRef.current + raw * 0.018, n);
    playTick(wrapMod(Math.round(targetRotationRef.current), n));
    startLoop();
  };

  // Compute nearest card index under a given clientX on the upper arc
  const findNearestIndexAtX = useCallback(
    (clientX: number): number => {
      const el = wheelRef.current;
      if (!el || n === 0) return 0;
      const rect = el.getBoundingClientRect();
      const dx = clientX - (rect.left + rect.width / 2);
      const rad = Math.asin(Math.max(-0.98, Math.min(0.98, dx / radius)));
      const deg = (rad * 180) / Math.PI;
      const slotOffset = deg / angleStepDeg;
      return wrapMod(Math.round(rotationRef.current + slotOffset), n);
    },
    [n, radius, angleStepDeg]
  );

  // Mobile Touch Gestures:
  // - Horizontal slide: highlight card under finger & auto-spin smoothly when held near left/right edge
  // - Release after horizontal drag: NEVER draws a card!
  // - Swipe UP (dy <= -38px): lifts card in real time and extracts on release!
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1 || n === 0) return;
    const touch = e.touches[0];
    const idx = findNearestIndexAtX(touch.clientX);
    touchRef.current = {
      active: true,
      id: touch.identifier,
      startX: touch.clientX,
      startY: touch.clientY,
      lastX: touch.clientX,
      lastY: touch.clientY,
      clientX: touch.clientX,
      pickedIdx: idx,
      pullY: 0,
      mode: 'browse',
      lastTickIdx: idx,
    };
    setTouchActiveIdx(idx);
    setPullOffsetY(0);
    playTick(idx);
    startLoop();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const tState = touchRef.current;
    if (!tState.active || n === 0) return;
    let touch: React.Touch | null = null;
    for (let i = 0; i < e.touches.length; i++) {
      if (e.touches[i].identifier === tState.id) {
        touch = e.touches[i];
        break;
      }
    }
    if (!touch) return;

    const dxFromStart = touch.clientX - tState.startX;
    const dyFromStart = touch.clientY - tState.startY;
    const stepDx = touch.clientX - tState.lastX;
    tState.lastX = touch.clientX;
    tState.lastY = touch.clientY;
    tState.clientX = touch.clientX;

    // Detect intentional upward pull gesture vs horizontal wheel browse
    if (tState.mode === 'pull' || (dyFromStart < -20 && Math.abs(dyFromStart) > Math.abs(dxFromStart) * 0.85)) {
      tState.mode = 'pull';
      const clampedPull = Math.max(-92, Math.min(0, dyFromStart));
      tState.pullY = clampedPull;
      setPullOffsetY(clampedPull);
      return;
    }

    // Gentle direct drag nudges the wheel when swiping inside center area
    const el = wheelRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const relX = (touch.clientX - rect.left) / Math.max(rect.width, 1);
      if (relX >= 0.22 && relX <= 0.78 && Math.abs(stepDx) > 0.5) {
        targetRotationRef.current = wrapMod(targetRotationRef.current - stepDx * 0.032, n);
        startLoop();
      }
    }

    const idx = findNearestIndexAtX(touch.clientX);
    if (idx !== tState.pickedIdx) {
      tState.pickedIdx = idx;
      setTouchActiveIdx(idx);
      playTick(idx);
    }
  };

  const handleTouchEnd = () => {
    const tState = touchRef.current;
    if (!tState.active) return;
    const shouldDraw = tState.mode === 'pull' && tState.pullY <= -38;
    const drawnCard = shouldDraw ? cards[tState.pickedIdx] : undefined;

    tState.active = false;
    tState.mode = 'idle';
    tState.pullY = 0;
    setPullOffsetY(0);
    setTouchActiveIdx(null);

    if (drawnCard) {
      onDrawCard(drawnCard);
    }
  };

  // Desktop mouse drag rotation
  const handleMouseDown = (e: React.MouseEvent) => {
    if (isMobile || e.button !== 0) return;
    mouseDragRef.current = {
      active: true,
      startX: e.clientX,
      startRot: targetRotationRef.current,
      moved: false,
    };
  };

  useEffect(() => {
    if (isMobile) return;
    const onMove = (e: MouseEvent) => {
      const d = mouseDragRef.current;
      if (!d.active || n <= 1) return;
      const dx = e.clientX - d.startX;
      if (Math.abs(dx) > 5) d.moved = true;
      if (d.moved) {
        targetRotationRef.current = wrapMod(d.startRot - dx * 0.045, n);
        startLoop();
      }
    };
    const onUp = () => {
      mouseDragRef.current.active = false;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [isMobile, n, startLoop]);

  // Build visible slice along the circular arc (wraps seamlessly from #78 back to #1!)
  const visibleItems: {
    card: PhysicalCardState;
    ringIdx: number;
    delta: number;
  }[] = [];

  if (n > 0) {
    const centerIdx = Math.round(rotation);
    const seen = new Set<number>();
    for (let offset = -maxVisibleHalf; offset <= maxVisibleHalf; offset++) {
      const ringIdx = wrapMod(centerIdx + offset, n);
      if (seen.has(ringIdx)) continue;
      seen.add(ringIdx);
      const delta = circularDelta(ringIdx, rotation, n);
      visibleItems.push({ card: cards[ringIdx], ringIdx, delta });
    }
  }

  const activeIdx = isMobile
    ? touchActiveIdx ?? wrapMod(Math.round(rotation), n)
    : hoveredSlot ?? wrapMod(Math.round(rotation), n);
  const activeCard = n > 0 ? cards[activeIdx] : undefined;
  const activeNum = activeCard?.deckNumber ?? activeIdx + 1;
  const isPullReady = pullOffsetY <= -38;
  const hint = WHEEL_HINT_COPY[language];

  return (
    <div className="relative select-none">
      {/* Subtle wheel status readout: active shuffle position # + remaining deck count */}
      <div className="mb-1 flex items-center justify-between px-1 text-[11.5px]">
        <span className="truncate" style={{ color: 'var(--muted)' }}>
          {isPullReady ? (
            <span style={{ color: 'var(--accent)', fontWeight: 500 }}>{hint.pullRelease}</span>
          ) : (
            <span>{isMobile ? hint.mobile : hint.desktop}</span>
          )}
        </span>
        <span
          className="shrink-0 font-mono-tabular"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <span style={{ color: 'var(--accent)' }}>#{activeNum}</span>
          <span style={{ color: 'var(--muted)' }}>
            {' '}
            · {n} / {totalDeckSize}
          </span>
        </span>
      </div>

      {/* Circular Wheel Stage */}
      <div
        ref={wheelRef}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseLeave={() => setHoveredSlot(null)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)',
        }}
        className={`relative h-[142px] w-full overflow-hidden sm:h-[158px] ${
          isMobile ? 'touch-none' : 'cursor-grab active:cursor-grabbing'
        }`}
      >
        {visibleItems.map(({ card, ringIdx, delta }) => {
          const angleDeg = delta * angleStepDeg;
          const rad = (angleDeg * Math.PI) / 180;
          const x = Math.sin(rad) * radius;
          const archDrop = (1 - Math.cos(rad)) * radius * (isMobile ? 0.65 : 0.72);

          const isFocused = isMobile
            ? touchActiveIdx === ringIdx
            : hoveredSlot === ringIdx;
          const focusedDelta =
            !isMobile && hoveredSlot !== null ? circularDelta(ringIdx, hoveredSlot, n) : 0;
          const partX =
            !isMobile && hoveredSlot !== null && !isFocused
              ? Math.abs(focusedDelta) === 1
                ? Math.sign(focusedDelta) * 14
                : Math.abs(focusedDelta) === 2
                ? Math.sign(focusedDelta) * 6
                : 0
              : 0;

          const liftY = isFocused
            ? isMobile
              ? -18 + pullOffsetY
              : -24
            : !isMobile && hoveredSlot !== null && Math.abs(focusedDelta) === 1
            ? -4
            : 0;

          const displayAngle = isFocused ? angleDeg * 0.25 : angleDeg;
          const edgeFade = Math.max(0.28, Math.min(1, 1 - Math.max(0, Math.abs(delta) - (maxVisibleHalf - 2.5)) * 0.28));
          const cardScale = isFocused ? (isMobile && isPullReady ? 1.12 : 1.08) : 1;
          const displayNum = card.deckNumber ?? ringIdx + 1;

          return (
            <button
              key={card.cardId}
              type="button"
              onMouseEnter={() => {
                if (isMobile || mouseDragRef.current.active) return;
                setHoveredSlot(ringIdx);
                playTick(ringIdx);
              }}
              onFocus={() => setHoveredSlot(ringIdx)}
              onBlur={() => setHoveredSlot((curr) => (curr === ringIdx ? null : curr))}
              onClick={() => {
                if (isMobile || mouseDragRef.current.moved) return;
                setHoveredSlot(null);
                onDrawCard(card);
              }}
              aria-label={`${drawLabel} #${displayNum}`}
              style={{
                left: '50%',
                bottom: '4px',
                width: `${cardW}px`,
                marginLeft: `${-cardW / 2}px`,
                opacity: isFocused ? 1 : edgeFade,
                transform: `translate3d(${x + partX}px, ${archDrop + liftY}px, 0) rotate(${displayAngle}deg) scale(${cardScale})`,
                zIndex: isFocused ? 120 : 60 - Math.round(Math.abs(delta) * 2),
                transition:
                  isMobile && isFocused && pullOffsetY < 0
                    ? 'none'
                    : 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1), opacity 140ms ease',
              }}
              className="absolute origin-bottom"
            >
              <div className="relative">
                <TarotCardView
                  isRevealed={false}
                  interactiveTilt={false}
                  deckSkinId={deckSkinId}
                  customDeck={customDeck}
                  imageQuality="thumb"
                  backStyle={backStyle}
                />
                {/* Engraved Shuffle Position Number (1–78, re-randomized every shuffle) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[3px] -translate-x-1/2 rounded-[3px] px-1 py-[1px] font-mono-tabular text-[9.5px] font-medium leading-none tracking-tight sm:text-[10px]"
                  style={{
                    backgroundColor: isFocused
                      ? 'rgba(196, 174, 124, 0.96)'
                      : 'rgba(18, 22, 20, 0.78)',
                    color: isFocused ? '#151411' : '#ebe3cf',
                    border: isFocused
                      ? '1px solid rgba(255, 245, 214, 0.8)'
                      : '1px solid rgba(196, 174, 124, 0.35)',
                  }}
                >
                  {displayNum}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
