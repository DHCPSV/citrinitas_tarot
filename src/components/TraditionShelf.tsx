import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronUp } from 'lucide-react';
import {
  getDeckAspectRatio,
  getDeckPaperGround,
  TAROT_TRADITIONS,
  type TarotTraditionMeta,
} from '../data/tarotSystems';
import { UI_TEXT, type AppLanguage } from '../i18n/translations';
import type {
  AppSkinId,
  BuiltinDeckSkinId,
  TarotTraditionId,
} from '../types/tarot';
import { tarotAcoustics } from '../utils/audio';
import { TarotPlateImage } from './TarotPlateImage';

interface TraditionShelfProps {
  open: boolean;
  isMobile: boolean;
  language: AppLanguage;
  skin: AppSkinId;
  activeTraditionId: TarotTraditionId;
  activeDeckSkinId: string;
  soundEnabled: boolean;
  reducedMotion: boolean;
  onConfirmTradition: (traditionId: TarotTraditionId, deckSkinId: BuiltinDeckSkinId) => void;
  onClose: () => void;
}

const EASE_CINEMA: [number, number, number, number] = [0.22, 1, 0.36, 1];
const TIN_DEPTH = 94;
const LID_SKIRT = 20;

function getEditionBadge(id: BuiltinDeckSkinId): string {
  switch (id) {
    case 'centennial-1909':
      return '1909 · PD';
    case 'pam-a-1909':
      return 'Pam-A';
    case 'etching-mono':
      return 'MONO';
    case 'marseille-dodal':
      return '1701 · PD';
    case 'marseille-conver':
      return '1760 · PD';
    case 'marseille-besancon':
      return '1890 · PD';
    case 'sola-busca-brera':
      return '1491 · PD';
    case 'sola-busca-copper':
      return '1907 · BM';
    default:
      return 'PD';
  }
}

export function TraditionShelf({
  open,
  isMobile,
  language,
  skin,
  activeTraditionId,
  activeDeckSkinId,
  soundEnabled,
  reducedMotion,
  onConfirmTradition,
  onClose,
}: TraditionShelfProps) {
  const t = UI_TEXT[language];
  const isPorcelain = skin === 'porcelain';

  const woodTexUrl = isPorcelain
    ? `url('./textures/ash-wood.jpg')`
    : `url('./textures/walnut-wood.jpg')`;
  const kraftTexUrl = `url('./textures/kraft-seal.jpg')`;
  const velvetTexUrl = `url('./textures/velvet-tray.jpg')`;

  const drawerInk = isPorcelain ? '#1b1916' : '#f2eadc';
  const drawerInkSub = isPorcelain ? '#4f4940' : '#cabda8';
  const drawerMuted = isPorcelain ? '#6f675b' : '#9c8c75';
  const drawerAccent = isPorcelain ? '#7d6033' : '#d8b97c';

  const [selectedEditions, setSelectedEditions] = useState<
    Record<TarotTraditionId, BuiltinDeckSkinId>
  >(() => ({
    rws:
      activeTraditionId === 'rws' &&
      TAROT_TRADITIONS[0].editions.some((e) => e.id === activeDeckSkinId)
        ? (activeDeckSkinId as BuiltinDeckSkinId)
        : 'centennial-1909',
    marseille:
      activeTraditionId === 'marseille' &&
      TAROT_TRADITIONS[1].editions.some((e) => e.id === activeDeckSkinId)
        ? (activeDeckSkinId as BuiltinDeckSkinId)
        : 'marseille-dodal',
    'sola-busca':
      activeTraditionId === 'sola-busca' &&
      TAROT_TRADITIONS[2].editions.some((e) => e.id === activeDeckSkinId)
        ? (activeDeckSkinId as BuiltinDeckSkinId)
        : 'sola-busca-brera',
  }));

  const [hoveredId, setHoveredId] = useState<TarotTraditionId | null>(null);
  const [mobileIndex, setMobileIndex] = useState<number>(() => {
    const idx = TAROT_TRADITIONS.findIndex((tr) => tr.id === activeTraditionId);
    return idx >= 0 ? idx : 0;
  });
  const swipeStartXRef = useRef<number | null>(null);

  const [openingState, setOpeningState] = useState<{
    traditionId: TarotTraditionId;
    editionId: BuiltinDeckSkinId;
    phase: 'lid' | 'extract';
  } | null>(null);

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    if (!open) {
      clearTimers();
      setOpeningState(null);
      setHoveredId(null);
      return;
    }

    const activeTrad = TAROT_TRADITIONS.find((tr) => tr.id === activeTraditionId);
    const activeIdx = TAROT_TRADITIONS.findIndex((tr) => tr.id === activeTraditionId);
    if (activeIdx >= 0) setMobileIndex(activeIdx);
    if (activeTrad && activeTrad.editions.some((e) => e.id === activeDeckSkinId)) {
      setSelectedEditions((prev) => ({
        ...prev,
        [activeTraditionId]: activeDeckSkinId as BuiltinDeckSkinId,
      }));
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !openingState) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, activeTraditionId, activeDeckSkinId, openingState, onClose]);

  useEffect(() => () => clearTimers(), []);

  const triggerOpenTin = (tradition: TarotTraditionMeta, overrideEdition?: BuiltinDeckSkinId) => {
    if (openingState) return;
    const editionId = overrideEdition ?? selectedEditions[tradition.id] ?? tradition.defaultDeckSkinId;

    if (reducedMotion) {
      tarotAcoustics.playPlace(soundEnabled);
      onConfirmTradition(tradition.id, editionId);
      return;
    }

    tarotAcoustics.playSlide(soundEnabled);
    setOpeningState({ traditionId: tradition.id, editionId, phase: 'lid' });

    const t1 = window.setTimeout(() => {
      tarotAcoustics.playPlace(soundEnabled);
      setOpeningState((curr) => (curr ? { ...curr, phase: 'extract' } : null));
    }, 360);

    const t2 = window.setTimeout(() => {
      onConfirmTradition(tradition.id, editionId);
      setOpeningState(null);
    }, 880);

    timersRef.current = [t1, t2];
  };

  const resolveEditionArtwork = (tradition: TarotTraditionMeta, editionId: BuiltinDeckSkinId) => {
    if (editionId === 'marseille-conver') return './cards/marseille-conver/major-19.jpg';
    if (editionId === 'marseille-besancon') return './cards/marseille-besancon/major-19.jpg';
    if (editionId === 'marseille-dodal') return './cards/marseille-dodal/major-19.jpg';
    return tradition.tinArtwork;
  };

  const resolveArtworkFilter = (editionId: BuiltinDeckSkinId) => {
    if (editionId === 'centennial-1909') return 'rws-img-centennial';
    if (editionId === 'etching-mono' || editionId === 'sola-busca-copper') return 'rws-img-etching';
    return 'rws-img-original';
  };

  const tinDepth = isMobile ? 62 : TIN_DEPTH;
  const lidSkirt = isMobile ? 14 : LID_SKIRT;

  const renderTinCompartment = (tradition: TarotTraditionMeta, compactMobile = false) => {
    const isCurrentTradition = activeTraditionId === tradition.id;
    const chosenEditionId = selectedEditions[tradition.id] ?? tradition.defaultDeckSkinId;
    const isOpeningThis = openingState?.traditionId === tradition.id;
    const lidOpen = isOpeningThis;
    const extracting = isOpeningThis && openingState?.phase === 'extract';
    const isHovered = hoveredId === tradition.id && !openingState;
    const artworkSrc = resolveEditionArtwork(tradition, chosenEditionId);
    const artFilter = resolveArtworkFilter(chosenEditionId);
    const metalTexUrl = `url('${tradition.tinMetalTexture}')`;

    return (
      <div
        key={tradition.id}
        className={`relative flex flex-col items-center rounded-[10px] ${
          compactMobile ? 'w-full px-3.5 pb-3.5 pt-2.5' : 'px-4 pb-5 pt-4'
        }`}
        style={{
          backgroundColor: isPorcelain
            ? 'rgba(232, 224, 210, 0.62)'
            : 'rgba(13, 8, 5, 0.56)',
          backgroundImage: isPorcelain
            ? 'none'
            : `linear-gradient(180deg, rgba(10,6,3,0.45) 0%, rgba(18,12,8,0.52) 100%), ${velvetTexUrl}`,
          backgroundSize: 'cover',
          border: isPorcelain
            ? '1px solid rgba(114, 98, 76, 0.26)'
            : '1px solid rgba(216, 185, 124, 0.16)',
          boxShadow: isPorcelain
            ? 'inset 0 6px 14px rgba(68, 54, 36, 0.12), 0 1px 0 rgba(255, 252, 246, 0.7)'
            : 'inset 0 10px 26px rgba(0, 0, 0, 0.82), inset 0 0 0 1px rgba(0, 0, 0, 0.45), 0 1px 0 rgba(255, 224, 178, 0.1)',
        }}
      >
        <div
          className={`relative flex w-full flex-col items-center ${
            compactMobile ? 'max-w-[216px] pb-4 pt-1' : 'max-w-[274px] pb-7 pt-2'
          }`}
          style={{ perspective: '1000px' }}
          onMouseEnter={() => setHoveredId(tradition.id)}
          onMouseLeave={() => setHoveredId((curr) => (curr === tradition.id ? null : curr))}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-3 right-0 h-12 rounded-[20px] transition-all duration-300"
            style={{
              background: isPorcelain ? 'rgba(38, 28, 16, 0.24)' : 'rgba(0, 0, 0, 0.86)',
              filter: isHovered ? 'blur(20px)' : 'blur(14px)',
              transform: isHovered
                ? 'translate(22px, 10px) scaleX(0.95)'
                : 'translate(16px, 6px) scaleX(0.98)',
            }}
          />

          <motion.div
            animate={
              reducedMotion
                ? { rotateX: 0, rotateY: 0, y: 0 }
                : lidOpen
                ? { rotateX: 16, rotateY: -22, y: -4 }
                : isHovered
                ? { rotateX: 12, rotateY: -21, y: -8 }
                : { rotateX: 16, rotateY: compactMobile ? -24 : -27, y: 0 }
            }
            transition={{ duration: 0.44, ease: EASE_CINEMA }}
            style={{ transformStyle: 'preserve-3d', WebkitTransformStyle: 'preserve-3d' }}
            className={`relative aspect-[3/4.42] ${
              compactMobile ? 'w-[140px] -translate-x-3' : 'w-[206px] -translate-x-5'
            }`}
          >
            {/* 1. Interior Cavity Back Wall */}
            <div
              className="absolute inset-0 overflow-hidden rounded-[12px]"
              style={{
                transform: `translateZ(-${tinDepth}px)`,
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                backgroundColor: isPorcelain ? '#e4dfd6' : '#0d0c0b',
                backgroundImage: isPorcelain ? 'none' : velvetTexUrl,
                backgroundSize: 'cover',
                border: isPorcelain
                  ? '1px solid rgba(82,72,58,0.26)'
                  : `1px solid ${tradition.tinMetalBorder}`,
                boxShadow: 'inset 0 12px 26px rgba(0,0,0,0.9)',
              }}
            />

            {/* 2. Right Brushed Aluminum Side Wall */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[2px] bottom-[2px] overflow-hidden"
              style={{
                left: '100%',
                width: `${tinDepth}px`,
                transformOrigin: 'left center',
                transform: 'rotateY(90deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                borderRadius: '0 6px 6px 0',
                backgroundColor: isPorcelain ? '#e2ddd3' : '#26231f',
                backgroundImage: isPorcelain
                  ? 'linear-gradient(90deg, #ede9e1 0%, #dcd6cb 35%, #cbc4b6 100%)'
                  : `linear-gradient(90deg, rgba(255,250,238,0.22) 0%, rgba(255,248,232,0.06) 20%, rgba(0,0,0,0.28) 54%, rgba(0,0,0,0.62) 100%), ${metalTexUrl}`,
                backgroundSize: 'cover',
                boxShadow: isPorcelain
                  ? 'inset 0 0 0 1px rgba(42,36,28,0.16)'
                  : 'inset 0 2px 0 rgba(255,255,255,0.24), inset 0 -2px 2px rgba(0,0,0,0.7)',
              }}
            >
              <div
                className="absolute inset-y-0"
                style={{
                  left: `${lidSkirt}px`,
                  width: '3px',
                  background: isPorcelain
                    ? 'linear-gradient(90deg, rgba(40,32,20,0.22) 0%, rgba(255,255,255,0.6) 100%)'
                    : 'linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(255,248,232,0.34) 55%, rgba(0,0,0,0.45) 100%)',
                }}
              />
              <motion.div
                animate={lidOpen ? { opacity: 0, y: -14 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: EASE_CINEMA }}
                className="absolute inset-x-0 flex items-center justify-center"
                style={{
                  bottom: compactMobile ? '10px' : '15px',
                  height: compactMobile ? '32px' : '42px',
                  backgroundColor: '#bca682',
                  backgroundImage: `linear-gradient(90deg, rgba(38,24,10,0.12) 0%, rgba(24,14,6,0.42) 100%), ${kraftTexUrl}`,
                  backgroundSize: 'cover',
                  borderTop: '1px solid rgba(58, 42, 24, 0.48)',
                  borderBottom: '1px solid rgba(58, 42, 24, 0.54)',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.34)',
                }}
              >
                <span
                  className="font-mono-tabular text-[9px] font-semibold tracking-[0.14em]"
                  style={{ color: tradition.tinKraftSealInk, opacity: 0.72 }}
                >
                  {tradition.year}
                </span>
              </motion.div>
            </div>

            {/* 3. Bottom Base Wall */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[2px] right-[2px] overflow-hidden"
              style={{
                top: '100%',
                height: `${tinDepth}px`,
                transformOrigin: 'top center',
                transform: 'rotateX(-90deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                borderRadius: '0 0 6px 6px',
                backgroundColor: isPorcelain ? '#d5cfc3' : '#191613',
                backgroundImage: isPorcelain
                  ? 'linear-gradient(180deg, #e1dcd2 0%, #c8c1b4 100%)'
                  : `linear-gradient(180deg, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.78) 100%), ${metalTexUrl}`,
                backgroundSize: 'cover',
                boxShadow: isPorcelain
                  ? 'inset 0 0 0 1px rgba(42,36,28,0.14)'
                  : 'inset 0 1px 0 rgba(255,255,255,0.14)',
              }}
            >
              <div
                className="absolute inset-x-0"
                style={{
                  top: `${lidSkirt}px`,
                  height: '3px',
                  background: isPorcelain
                    ? 'linear-gradient(180deg, rgba(40,32,20,0.22) 0%, rgba(255,255,255,0.5) 100%)'
                    : 'linear-gradient(180deg, rgba(0,0,0,0.86) 0%, rgba(255,248,232,0.24) 60%, rgba(0,0,0,0.4) 100%)',
                }}
              />
            </div>

            {/* 4. Top Hinge Barrel Wall */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[2px] right-[2px]"
              style={{
                bottom: '100%',
                height: `${tinDepth}px`,
                transformOrigin: 'bottom center',
                transform: 'rotateX(90deg)',
                backgroundColor: isPorcelain ? '#f0ece4' : '#3a352f',
                backgroundImage: isPorcelain ? 'none' : metalTexUrl,
                backgroundSize: 'cover',
              }}
            />

            {/* 5. Deep Hollow Cavity & Deck Stack Inside */}
            <div
              className="absolute inset-0 rounded-[12px] p-[9px]"
              style={{
                transform: 'translateZ(-2px)',
                transformStyle: 'preserve-3d',
                WebkitTransformStyle: 'preserve-3d',
                backgroundColor: isPorcelain ? '#ece8df' : '#2a2621',
                backgroundImage: isPorcelain ? 'none' : metalTexUrl,
                backgroundSize: 'cover',
                boxShadow: isPorcelain
                  ? 'inset 0 0 0 1px rgba(64,56,44,0.22)'
                  : 'inset 0 3px 6px rgba(0,0,0,0.72), inset 0 0 0 1px rgba(255,248,232,0.22)',
              }}
            >
              <div
                className="relative flex h-full w-full items-center justify-center rounded-[7px]"
                style={{
                  transformStyle: 'preserve-3d',
                  backgroundColor: isPorcelain ? '#e4dfd5' : '#0f0e0d',
                  backgroundImage: isPorcelain ? 'none' : velvetTexUrl,
                  backgroundSize: 'cover',
                  boxShadow: isPorcelain
                    ? 'inset 0 5px 14px rgba(0,0,0,0.14)'
                    : 'inset 0 12px 28px rgba(0,0,0,0.92), inset 0 0 0 1px rgba(255,248,232,0.1)',
                }}
              >
                <motion.div
                  animate={
                    extracting
                      ? { y: 175, z: 54, scale: 1.1, opacity: 0.05 }
                      : lidOpen
                      ? { y: -10, z: 28, scale: 1.03, opacity: 1 }
                      : { y: 0, z: -12, scale: 0.94, opacity: 0.95 }
                  }
                  transition={{
                    duration: extracting ? 0.54 : 0.36,
                    ease: EASE_CINEMA,
                  }}
                  style={{
                    transformStyle: 'preserve-3d',
                    aspectRatio: String(getDeckAspectRatio(chosenEditionId)),
                  }}
                  className="relative z-10 h-[82%]"
                >
                  {[
                    { x: 9, y: 11, shade: 0.72 },
                    { x: 6, y: 7, shade: 0.85 },
                    { x: 3, y: 4, shade: 0.95 },
                  ].map((sl, i) => (
                    <div
                      key={i}
                      className="deck-thickness-edge pointer-events-none absolute inset-0 rounded-[4px]"
                      style={{
                        transform: `translate(${sl.x}px, ${sl.y}px)`,
                        filter: `brightness(${sl.shade})`,
                      }}
                    />
                  ))}
                  <div
                    className="relative h-full w-full overflow-hidden rounded-[4px]"
                    style={{
                      backgroundColor: getDeckPaperGround(chosenEditionId),
                      border: '1px solid rgba(232, 214, 176, 0.44)',
                      boxShadow: '0 12px 24px rgba(0, 0, 0, 0.6)',
                    }}
                  >
                    <TarotPlateImage
                      src={artworkSrc}
                      alt=""
                      paperGround={getDeckPaperGround(chosenEditionId)}
                      filterClass={artFilter}
                      showVellum={chosenEditionId === 'centennial-1909'}
                      retryLabel={t.table.retryImage}
                    />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* 6. Hinged Brushed-Aluminum Lid */}
            <motion.button
              type="button"
              disabled={Boolean(openingState)}
              onClick={() => triggerOpenTin(tradition)}
              aria-label={`${t.shelf.openTin}: ${tradition.name[language]}`}
              animate={
                lidOpen
                  ? { rotateX: 114, y: -2, opacity: 0.88 }
                  : { rotateX: 0, y: 0, opacity: 1 }
              }
              transition={{ duration: 0.48, ease: EASE_CINEMA }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                WebkitTransformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                backgroundColor: isPorcelain ? '#faf8f4' : '#35302b',
                backgroundImage: isPorcelain
                  ? 'linear-gradient(150deg, #ffffff 0%, #f1eee7 100%)'
                  : metalTexUrl,
                backgroundSize: 'cover',
                border: isPorcelain
                  ? `1.5px solid ${isCurrentTradition ? drawerAccent : 'rgba(42,36,28,0.24)'}`
                  : `1.5px solid ${
                      isCurrentTradition ? drawerAccent : tradition.tinMetalBorder
                    }`,
                boxShadow: isPorcelain
                  ? 'inset 0 1px 0 #ffffff, inset -1px -1px 0 rgba(42,36,28,0.1)'
                  : 'inset 0 2px 1px rgba(255,252,244,0.48), inset 2px 0 2px rgba(255,252,244,0.24), inset 0 -3px 6px rgba(0,0,0,0.56), inset -2px 0 5px rgba(0,0,0,0.48)',
              }}
              className={`group absolute inset-0 z-20 flex cursor-pointer flex-col overflow-hidden rounded-[12px] text-left focus-visible:outline-2 ${
                compactMobile ? 'p-[8px]' : 'p-[10px]'
              }`}
            >
              {!isPorcelain && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[4px] rounded-[9px]"
                  style={{
                    border: '1px solid rgba(255, 250, 238, 0.16)',
                    boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.38)',
                  }}
                />
              )}

              <div
                className="relative flex-1 overflow-hidden rounded-[6px]"
                style={{
                  border: isPorcelain
                    ? '1px solid rgba(42,36,28,0.16)'
                    : '1px solid rgba(244, 226, 186, 0.38)',
                  boxShadow: isPorcelain
                    ? 'inset 0 1px 3px rgba(0,0,0,0.08)'
                    : 'inset 0 3px 8px rgba(0, 0, 0, 0.65), 0 1px 0 rgba(255, 255, 255, 0.25)',
                }}
              >
                <TarotPlateImage
                  src={artworkSrc}
                  alt={tradition.name[language]}
                  paperGround={getDeckPaperGround(chosenEditionId)}
                  filterClass={artFilter}
                  showVellum={chosenEditionId === 'centennial-1909'}
                  imgClassName="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  retryLabel={t.table.retryImage}
                />

                {!isPorcelain && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(132deg, rgba(255,252,244,0.24) 0%, rgba(255,252,244,0.04) 36%, rgba(0,0,0,0) 56%, rgba(0,0,0,0.22) 100%)',
                    }}
                  />
                )}

                {isCurrentTradition && (
                  <span
                    className="absolute right-1.5 top-1.5 inline-flex items-center gap-1 rounded-[3px] px-1.5 py-0.5 text-[10px] font-medium"
                    style={{
                      backgroundColor: 'rgba(12, 18, 15, 0.9)',
                      color: '#e6ca8a',
                      border: '1px solid rgba(207, 176, 115, 0.62)',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
                    }}
                  >
                    <Check className="h-2.5 w-2.5" />
                    {t.shelf.inUse}
                  </span>
                )}
              </div>

              <motion.div
                animate={lidOpen ? { opacity: 0, x: 18 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.22, ease: EASE_CINEMA }}
                className={`relative flex items-baseline justify-between gap-2 ${
                  compactMobile ? '-mx-[8px] mb-[2px] mt-1.5 px-2.5 py-1.5' : '-mx-[10px] mb-[5px] mt-2 px-3 py-2.5'
                }`}
                style={{
                  backgroundColor: tradition.tinKraftSealBg,
                  backgroundImage: kraftTexUrl,
                  backgroundSize: 'cover',
                  color: tradition.tinKraftSealInk,
                  borderTop: '1px solid rgba(54, 38, 20, 0.44)',
                  borderBottom: '1px solid rgba(54, 38, 20, 0.5)',
                  boxShadow:
                    'inset 0 1px 0 rgba(255, 250, 236, 0.54), inset 10px 0 10px -8px rgba(34, 22, 10, 0.42), inset -10px 0 10px -8px rgba(34, 22, 10, 0.52), 0 4px 10px rgba(0, 0, 0, 0.36)',
                }}
              >
                <span
                  className={`font-serif-editorial truncate font-semibold leading-tight ${
                    compactMobile ? 'text-[13px]' : 'text-[15px]'
                  }`}
                >
                  {tradition.name[language]}
                </span>
                <span className="shrink-0 font-mono-tabular text-[10px] font-semibold opacity-80">
                  {tradition.year}
                </span>
              </motion.div>
            </motion.button>
          </motion.div>
        </div>

        {/* Equal-Width Edition Selector Rows */}
        <div
          className={`flex w-full flex-col gap-1.5 ${
            compactMobile ? 'mt-1 max-w-[300px]' : 'mt-2 max-w-[260px]'
          }`}
        >
          {tradition.editions.map((ed) => {
            const selected = chosenEditionId === ed.id;
            return (
              <button
                key={ed.id}
                type="button"
                disabled={Boolean(openingState)}
                onClick={() =>
                  setSelectedEditions((prev) => ({
                    ...prev,
                    [tradition.id]: ed.id,
                  }))
                }
                className={`flex w-full items-center justify-between gap-2 rounded-[4px] px-3 text-left transition-colors ${
                  compactMobile ? 'h-[34px]' : 'h-[38px]'
                }`}
                style={{
                  backgroundColor: selected
                    ? isPorcelain
                      ? 'rgba(125, 96, 51, 0.14)'
                      : 'rgba(224, 194, 136, 0.15)'
                    : isPorcelain
                    ? 'rgba(255, 252, 246, 0.78)'
                    : 'rgba(28, 19, 13, 0.78)',
                  color: selected ? drawerAccent : drawerInkSub,
                  border: `1px solid ${
                    selected
                      ? isPorcelain
                        ? 'rgba(125, 96, 51, 0.55)'
                        : 'rgba(224, 194, 136, 0.52)'
                      : isPorcelain
                      ? 'rgba(92, 78, 58, 0.18)'
                      : 'rgba(242, 236, 224, 0.11)'
                  }`,
                }}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: selected
                        ? drawerAccent
                        : isPorcelain
                        ? 'rgba(92, 78, 58, 0.34)'
                        : 'rgba(242, 236, 224, 0.28)',
                    }}
                  />
                  <span className="truncate text-[12.5px] font-medium sm:text-[13px]">
                    {ed.name[language]}
                  </span>
                </span>
                <span
                  className="shrink-0 font-mono-tabular text-[10px]"
                  style={{ color: selected ? drawerAccent : drawerMuted }}
                >
                  {getEditionBadge(ed.id)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const activeMobileTradition = TAROT_TRADITIONS[mobileIndex] ?? TAROT_TRADITIONS[0];

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden"
      style={{
        backgroundColor: isPorcelain ? '#dfd8cb' : '#1b110a',
        backgroundImage: woodTexUrl,
        backgroundSize: 'cover',
        color: drawerInk,
      }}
      aria-label={t.shelf.title}
    >
      {/* Left & Right Wooden Side Walls */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[8px] sm:w-[18px]"
        style={{
          backgroundImage: isPorcelain
            ? `linear-gradient(90deg, rgba(120,104,82,0.22) 0%, rgba(255,252,246,0.35) 50%, rgba(92,78,58,0.26) 100%), ${woodTexUrl}`
            : `linear-gradient(90deg, rgba(0,0,0,0.62) 0%, rgba(255,222,174,0.12) 48%, rgba(0,0,0,0.72) 100%), ${woodTexUrl}`,
          backgroundSize: 'cover',
          borderRight: isPorcelain
            ? '1px solid rgba(110, 96, 76, 0.25)'
            : '1px solid rgba(216, 185, 124, 0.16)',
          boxShadow: isPorcelain
            ? '4px 0 12px rgba(56, 44, 28, 0.12)'
            : '8px 0 22px rgba(0, 0, 0, 0.65)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[8px] sm:w-[18px]"
        style={{
          backgroundImage: isPorcelain
            ? `linear-gradient(270deg, rgba(120,104,82,0.22) 0%, rgba(255,252,246,0.35) 50%, rgba(92,78,58,0.26) 100%), ${woodTexUrl}`
            : `linear-gradient(270deg, rgba(0,0,0,0.62) 0%, rgba(255,222,174,0.12) 48%, rgba(0,0,0,0.72) 100%), ${woodTexUrl}`,
          backgroundSize: 'cover',
          borderLeft: isPorcelain
            ? '1px solid rgba(110, 96, 76, 0.25)'
            : '1px solid rgba(216, 185, 124, 0.16)',
          boxShadow: isPorcelain
            ? '-4px 0 12px rgba(56, 44, 28, 0.12)'
            : '-8px 0 22px rgba(0, 0, 0, 0.65)',
        }}
      />

      {/* Top Rail */}
      <header
        className="relative z-10 flex shrink-0 items-center justify-between gap-3 px-5 sm:px-10"
        style={{
          paddingTop: isMobile ? 'max(10px, env(safe-area-inset-top))' : '15px',
          paddingBottom: isMobile ? '10px' : '13px',
          backgroundImage: isPorcelain
            ? `linear-gradient(180deg, rgba(255,252,246,0.55) 0%, rgba(226,218,204,0.75) 100%), ${woodTexUrl}`
            : `linear-gradient(180deg, rgba(12,7,4,0.78) 0%, rgba(28,17,10,0.66) 100%), ${woodTexUrl}`,
          backgroundSize: 'cover',
          borderBottom: isPorcelain
            ? '1px solid rgba(98, 84, 64, 0.24)'
            : '1px solid rgba(216, 185, 124, 0.22)',
          boxShadow: isPorcelain
            ? '0 6px 14px rgba(56, 44, 28, 0.08)'
            : '0 8px 22px rgba(0, 0, 0, 0.62)',
        }}
      >
        <h2
          className="font-serif-editorial text-xl font-medium tracking-wide sm:text-2xl"
          style={{ color: drawerInk }}
        >
          {t.shelf.title}
        </h2>
      </header>

      {/* Mobile: 3-Tab Tradition Selector Right Below Header (Single-Screen Zero-Scroll Showcase!) */}
      {isMobile && (
        <div
          className="relative z-10 shrink-0 px-4 py-2"
          style={{
            backgroundColor: isPorcelain ? 'rgba(235, 228, 216, 0.72)' : 'rgba(14, 9, 5, 0.62)',
            borderBottom: isPorcelain
              ? '1px solid rgba(98, 84, 64, 0.16)'
              : '1px solid rgba(216, 185, 124, 0.14)',
          }}
        >
          <div className="grid grid-cols-3 gap-1.5">
            {TAROT_TRADITIONS.map((tr, idx) => {
              const selectedTab = idx === mobileIndex;
              return (
                <button
                  key={tr.id}
                  type="button"
                  disabled={Boolean(openingState)}
                  onClick={() => setMobileIndex(idx)}
                  className="h-[34px] truncate rounded-[4px] px-2 text-[12px] font-medium transition-colors"
                  style={{
                    backgroundColor: selectedTab
                      ? isPorcelain
                        ? 'rgba(125, 96, 51, 0.16)'
                        : 'rgba(224, 194, 136, 0.18)'
                      : 'transparent',
                    color: selectedTab ? drawerAccent : drawerMuted,
                    border: `1px solid ${
                      selectedTab
                        ? isPorcelain
                          ? 'rgba(125, 96, 51, 0.5)'
                          : 'rgba(224, 194, 136, 0.45)'
                        : 'transparent'
                    }`,
                  }}
                >
                  {tr.name[language]}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Collector Drawer Cavity */}
      <div
        className={`relative z-10 flex min-h-0 flex-1 flex-col ${
          isMobile ? 'items-center justify-center overflow-y-auto px-4 py-2.5' : 'overflow-y-auto px-10 py-6'
        }`}
        onTouchStart={(e) => {
          if (isMobile && e.touches.length === 1) swipeStartXRef.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (!isMobile || swipeStartXRef.current === null || openingState) return;
          const dx = e.changedTouches[0].clientX - swipeStartXRef.current;
          swipeStartXRef.current = null;
          if (Math.abs(dx) > 42) {
            setMobileIndex((idx) =>
              dx < 0 ? Math.min(TAROT_TRADITIONS.length - 1, idx + 1) : Math.max(0, idx - 1)
            );
          }
        }}
        style={{
          backgroundImage: isPorcelain
            ? `radial-gradient(ellipse 84% 72% at 50% 42%, rgba(255,252,246,0.34) 0%, rgba(196,184,164,0.42) 100%), ${woodTexUrl}`
            : `radial-gradient(ellipse 80% 66% at 50% 38%, rgba(56,36,22,0.36) 0%, rgba(14,8,4,0.76) 100%), ${woodTexUrl}`,
          backgroundSize: 'cover',
          boxShadow: isPorcelain
            ? 'inset 0 18px 28px rgba(72, 58, 38, 0.14), inset 0 -16px 24px rgba(72, 58, 38, 0.12)'
            : 'inset 0 24px 38px rgba(0, 0, 0, 0.72), inset 0 -20px 30px rgba(0, 0, 0, 0.65)',
        }}
      >
        {isMobile ? (
          <div className="my-auto flex w-full max-w-[340px] justify-center">
            {renderTinCompartment(activeMobileTradition, true)}
          </div>
        ) : (
          <div className="mx-auto my-auto flex w-full max-w-[1120px] flex-col items-center">
            <div className="grid w-full grid-cols-3 items-stretch gap-5 lg:gap-7">
              {TAROT_TRADITIONS.map((tradition) => renderTinCompartment(tradition, false))}
            </div>
          </div>
        )}
      </div>

      {/* Anchored Bottom Action Bar */}
      <footer
        className={`relative z-20 flex shrink-0 items-center ${
          isMobile ? 'h-[62px] justify-between gap-3 px-4' : 'h-[60px] justify-center px-6'
        }`}
        style={{
          paddingBottom: isMobile ? 'env(safe-area-inset-bottom)' : undefined,
          backgroundImage: isPorcelain
            ? `linear-gradient(180deg, rgba(255,252,246,0.45) 0%, rgba(214,205,190,0.8) 100%), ${woodTexUrl}`
            : `linear-gradient(180deg, rgba(64,42,26,0.52) 0%, rgba(20,12,7,0.88) 100%), ${woodTexUrl}`,
          backgroundSize: 'cover',
          borderTop: isPorcelain
            ? '1px solid rgba(114, 98, 76, 0.3)'
            : '1px solid rgba(255, 224, 178, 0.22)',
          boxShadow: isPorcelain
            ? '0 -6px 16px rgba(64, 50, 30, 0.1), inset 0 1px 0 rgba(255,255,255,0.72), inset 0 -3px 6px rgba(82,66,44,0.18)'
            : '0 -10px 26px rgba(0, 0, 0, 0.68), inset 0 2px 1px rgba(255, 228, 184, 0.18), inset 0 -4px 8px rgba(0, 0, 0, 0.78)',
        }}
      >
        {isMobile ? (
          <>
            <button
              type="button"
              disabled={Boolean(openingState)}
              onClick={() => {
                tarotAcoustics.playSlide(soundEnabled);
                onClose();
              }}
              className="btn-secondary h-[40px] min-h-[40px] flex-1 gap-1.5 text-[13px]"
            >
              <ChevronUp className="h-4 w-4 shrink-0" />
              <span>{t.shelf.backToTable}</span>
            </button>

            <button
              type="button"
              disabled={Boolean(openingState)}
              onClick={() => triggerOpenTin(activeMobileTradition)}
              className="h-[40px] flex-[1.35] cursor-pointer items-center justify-center gap-2 rounded-[5px] px-4 text-[13.5px] font-semibold tracking-wide transition-transform active:translate-y-0.5 disabled:opacity-45"
              style={{
                display: 'inline-flex',
                background: isPorcelain
                  ? 'linear-gradient(180deg, #d8c59e 0%, #b59b69 52%, #8e7647 100%)'
                  : 'linear-gradient(180deg, #e0c385 0%, #b4904d 48%, #775a26 100%)',
                color: '#1b1308',
                border: '1px solid rgba(255, 242, 206, 0.45)',
                boxShadow:
                  '0 4px 12px rgba(0, 0, 0, 0.48), inset 0 1px 1px rgba(255, 248, 224, 0.72), inset 0 -2px 3px rgba(42, 28, 8, 0.48)',
              }}
            >
              <span>{t.shelf.openTin}</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            disabled={Boolean(openingState)}
            onClick={() => {
              tarotAcoustics.playSlide(soundEnabled);
              onClose();
            }}
            className="group relative flex h-[38px] min-w-[204px] cursor-pointer items-center justify-center gap-2 rounded-b-[14px] rounded-t-[4px] px-7 transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 disabled:opacity-45"
            style={{
              background: isPorcelain
                ? 'linear-gradient(180deg, #d8c59e 0%, #b59b69 52%, #8e7647 100%)'
                : 'linear-gradient(180deg, #e0c385 0%, #b4904d 48%, #775a26 100%)',
              color: '#1b1308',
              border: '1px solid rgba(255, 242, 206, 0.45)',
              boxShadow:
                '0 6px 14px rgba(0, 0, 0, 0.56), inset 0 1px 1px rgba(255, 248, 224, 0.72), inset 0 -2px 3px rgba(42, 28, 8, 0.55)',
            }}
          >
            <span
              aria-hidden="true"
              className="absolute left-3 h-[5px] w-[5px] rounded-full"
              style={{
                background: 'radial-gradient(circle at 35% 35%, #fff6dc 0%, #7d5f29 100%)',
                boxShadow: '0 1px 1px rgba(0,0,0,0.48)',
              }}
            />
            <ChevronUp className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5" strokeWidth={2.2} />
            <span className="text-[13px] font-semibold tracking-wide">{t.shelf.backToTable}</span>
            <span
              aria-hidden="true"
              className="absolute right-3 h-[5px] w-[5px] rounded-full"
              style={{
                background: 'radial-gradient(circle at 35% 35%, #fff6dc 0%, #7d5f29 100%)',
                boxShadow: '0 1px 1px rgba(0,0,0,0.48)',
              }}
            />
          </button>
        )}
      </footer>
    </div>
  );
}
