import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Copy,
  Download,
  Eye,
  EyeOff,
  Layers,
  Maximize,
  Maximize2,
  Minimize,
  Minus,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import {
  ElementGlyph,
  IconAiPrompt,
  IconAutoShuffle,
  IconFolioPanel,
  IconManualTrace,
  IconPhysicalDeck,
  SpreadSchematic,
} from './AtelierIcons';
import { APP_SKIN_MAP } from '../data/skins';
import { BUILTIN_SPREADS } from '../data/spreads';
import { ELEMENT_META } from '../data/tarotDeck';
import {
  BUILTIN_EDITION_MAP,
  getDeckAspectRatio,
  getDeckPaperGround,
  getTraditionCard,
  TRADITION_MAP,
} from '../data/tarotSystems';
import type { ViewportInfo } from '../hooks/useViewport';
import {
  getLocalizedCardName,
  getLocalizedSlotLabel,
  getLocalizedSpreadDesc,
  getLocalizedSpreadName,
} from '../i18n/cardLocales';
import { UI_TEXT } from '../i18n/translations';
import type {
  AppSettings,
  BuiltinDeckSkinId,
  CustomDeckSkin,
  ElementType,
  PhysicalCardState,
  PlacedCard,
  ReadingMode,
  ReadingRecord,
  SpreadSlot,
  SpreadTemplate,
  TarotCard,
  TarotTraditionId,
} from '../types/tarot';
import { analyzeSpreadStructure } from '../utils/analysis';
import { tarotAcoustics } from '../utils/audio';
import {
  autoShuffleDeck,
  createOrderedDeck,
  manualShuffleDeck,
  recordHumanInteraction,
  type GestureStrokeSample,
} from '../utils/physicalDeck';
import { AmbientDeckBackdrop } from './AmbientDeckBackdrop';
import { BottomSheet } from './BottomSheet';
import { CircularCardWheel, type CardDrawOrigin } from './CircularCardWheel';
import { PhysicalDeckStack } from './PhysicalDeckStack';
import { QuestionEditorModal } from './QuestionEditorModal';
import { ReadingPrepSheet } from './ReadingPrepSheet';
import { TableClothCanvas } from './TableClothCanvas';
import { TarotCardView } from './TarotCardView';

const CardInspectorModal = lazy(() =>
  import('./CardInspectorModal').then((m) => ({ default: m.CardInspectorModal }))
);
const EntropyDrawOverlay = lazy(() =>
  import('./EntropyDrawOverlay').then((m) => ({ default: m.EntropyDrawOverlay }))
);
const PhysicalCardPickerModal = lazy(() =>
  import('./PhysicalCardPickerModal').then((m) => ({ default: m.PhysicalCardPickerModal }))
);
const SpreadEditorModal = lazy(() =>
  import('./SpreadEditorModal').then((m) => ({ default: m.SpreadEditorModal }))
);
const TraditionShelf = lazy(() =>
  import('./TraditionShelf').then((m) => ({ default: m.TraditionShelf }))
);

interface ReadingWorkbenchProps {
  viewport: ViewportInfo;
  settings: AppSettings;
  customSpreads: SpreadTemplate[];
  activeCustomDeck: CustomDeckSkin | null;
  editingRecord: ReadingRecord | null;
  isVisible?: boolean;
  isStandalonePwa?: boolean;
  isFullscreen?: boolean;
  canFullscreen?: boolean;
  openTinSignal?: number;
  onToggleFullscreen?: () => void;
  onInstallPwa?: () => void;
  onHideHomeUtilityPills?: () => void;
  onReadingFocusChange?: (immersive: boolean) => void;
  onChangeTradition: (traditionId: TarotTraditionId, deckSkinId: BuiltinDeckSkinId) => Promise<void>;
  onSaveReading: (record: ReadingRecord) => Promise<void>;
  onSaveCustomSpread: (spread: SpreadTemplate) => Promise<void>;
  onClearEditingRecord: () => void;
}

type RitualPhase = 'idle' | 'shuffling' | 'fanning' | 'complete';

const EASE_ENTER: [number, number, number, number] = [0.22, 1, 0.36, 1];
const ROMAN_SLOT = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const MIN_TABLE_ZOOM = 0.55;
const MAX_TABLE_ZOOM = 2.2;

/**
 * Responsive slot positioning across Mobile Portrait, Tablet, and Desktop.
 * For Celtic Cross center (cc-1 & cc-2):
 * - When `crossUnfolded === true`, cc-1 and cc-2 glide cleanly side-by-side upright
 *   so BOTH cards are 100% visible, readable, and effortless to tap.
 * - When crossed (`crossUnfolded === false`), cc-2 rests slightly lower (+4.5%) so the
 *   upper artwork & title of cc-1 remain exposed and directly clickable!
 */
function resolveResponsiveSlotTransform(
  spreadId: string,
  slot: SpreadSlot,
  viewport: ViewportInfo,
  crossUnfolded: boolean
): { x: number; y: number; rotation: number } {
  const { isMobile, isTablet } = viewport;

  if (spreadId === 'celtic-cross') {
    if (isMobile && !isTablet) {
      // Non-overlapping 4-column mobile Overview (cc-1..cc-6 cross + cc-7..cc-10 staff)
      const mobileOverview: Record<string, { x: number; y: number }> = {
        'cc-1': crossUnfolded ? { x: 30, y: 50 } : { x: 38, y: 47 },
        'cc-2': crossUnfolded ? { x: 46, y: 50 } : { x: 38, y: 53 },
        'cc-3': { x: 38, y: 85 },
        'cc-4': crossUnfolded ? { x: 11, y: 50 } : { x: 12, y: 50 },
        'cc-5': { x: 38, y: 15 },
        'cc-6': crossUnfolded ? { x: 65, y: 50 } : { x: 64, y: 50 },
        'cc-7': { x: 87, y: 86.5 },
        'cc-8': { x: 87, y: 62 },
        'cc-9': { x: 87, y: 37.5 },
        'cc-10': { x: 87, y: 13 },
      };
      const base = mobileOverview[slot.id] ?? { x: slot.x, y: slot.y };
      const rot = slot.id === 'cc-2' ? (crossUnfolded ? 0 : 90) : slot.rotation ?? 0;
      return { ...base, rotation: rot };
    }

    // Desktop & Tablet full 10-card Celtic Cross
    if (slot.id === 'cc-1') {
      return {
        x: crossUnfolded ? 31.5 : 37,
        y: crossUnfolded ? 50 : 48,
        rotation: 0,
      };
    }
    if (slot.id === 'cc-2') {
      return {
        x: crossUnfolded ? 42.5 : 37,
        y: crossUnfolded ? 50 : 53,
        rotation: crossUnfolded ? 0 : 90,
      };
    }
    if (slot.id === 'cc-4') return { x: crossUnfolded ? 13 : 15, y: 50, rotation: 0 };
    if (slot.id === 'cc-6') return { x: crossUnfolded ? 61 : 59, y: 50, rotation: 0 };
    return { x: slot.x, y: slot.y, rotation: slot.rotation ?? 0 };
  }

  if (isMobile && !isTablet) {
    if (spreadId === 'three-card-flow') {
      const map: Record<string, { x: number; y: number }> = {
        'pos-1': { x: 18, y: 50 },
        'pos-2': { x: 50, y: 50 },
        'pos-3': { x: 82, y: 50 },
      };
      const p = map[slot.id] ?? { x: slot.x, y: slot.y };
      return { ...p, rotation: slot.rotation ?? 0 };
    }
    if (spreadId === 'sacred-triangle') {
      const map: Record<string, { x: number; y: number }> = {
        'pos-1': { x: 50, y: 27 },
        'pos-2': { x: 28, y: 72 },
        'pos-3': { x: 72, y: 72 },
      };
      const p = map[slot.id] ?? { x: slot.x, y: slot.y };
      return { ...p, rotation: slot.rotation ?? 0 };
    }
    if (spreadId === 'crossroads') {
      const map: Record<string, { x: number; y: number }> = {
        'pos-1': { x: 50, y: 80 },
        'pos-2': { x: 27, y: 50 },
        'pos-3': { x: 22, y: 20 },
        'pos-4': { x: 73, y: 50 },
        'pos-5': { x: 78, y: 20 },
      };
      const p = map[slot.id] ?? { x: slot.x, y: slot.y };
      return { ...p, rotation: slot.rotation ?? 0 };
    }
    if (spreadId === 'relationship-mirror') {
      const map: Record<string, { x: number; y: number }> = {
        'pos-1': { x: 19, y: 26 },
        'pos-2': { x: 81, y: 26 },
        'pos-3': { x: 50, y: 26 },
        'pos-4': { x: 19, y: 70 },
        'pos-5': { x: 50, y: 70 },
        'pos-6': { x: 81, y: 70 },
      };
      const p = map[slot.id] ?? { x: slot.x, y: slot.y };
      return { ...p, rotation: slot.rotation ?? 0 };
    }
  }

  return { x: slot.x, y: slot.y, rotation: slot.rotation ?? 0 };
}

export function ReadingWorkbench({
  viewport,
  settings,
  customSpreads,
  activeCustomDeck,
  editingRecord,
  isVisible = true,
  isStandalonePwa = false,
  isFullscreen = false,
  canFullscreen = false,
  openTinSignal = 0,
  onToggleFullscreen,
  onInstallPwa,
  onHideHomeUtilityPills,
  onReadingFocusChange,
  onChangeTradition,
  onSaveReading,
  onSaveCustomSpread,
  onClearEditingRecord,
}: ReadingWorkbenchProps) {
  const { isMobile, isTablet, tier, width: viewportWidth } = viewport;
  const lang = settings.language;
  const traditionId = settings.traditionId;
  const traditionMeta = TRADITION_MAP[traditionId] ?? TRADITION_MAP.rws;
  const t = UI_TEXT[lang];
  const allSpreads = useMemo(() => [...BUILTIN_SPREADS, ...customSpreads], [customSpreads]);

  const [spreadId, setSpreadId] = useState<string>('three-card-flow');
  const [mode, setMode] = useState<ReadingMode>('ritual');
  const [shelfOpen, setShelfOpen] = useState(false);
  const [mobileViewStyle, setMobileViewStyle] = useState<'spread' | 'carousel'>('spread');
  const [focusIndex, setFocusIndex] = useState<number>(0);
  const [focusDir, setFocusDir] = useState<number>(1);
  const focusSwipeRef = useRef<{ x: number; y: number } | null>(null);
  const focusWheelTsRef = useRef<number>(0);
  /** Celtic Cross effortless center access toggle (auto-unfolds in Physical Log mode!) */
  const [crossUnfolded, setCrossUnfolded] = useState<boolean>(false);
  /** Narrow-screen Celtic Cross 3-mode selector ('all' overview pinch-zoom | 'cross' I-VI | 'staff' VII-X) */
  const [celticZone, setCelticZone] = useState<'all' | 'cross' | 'staff'>('cross');

  const [question, setQuestion] = useState('');
  const [questionModalOpen, setQuestionModalOpen] = useState(false);
  const [questionOverflows, setQuestionOverflows] = useState(false);
  const [querent, setQuerent] = useState('');
  const [interpretation, setInterpretation] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [activeRecordId, setActiveRecordId] = useState<string | null>(null);

  /** Current reading's seeded 78-card deck (exact order & orientation determined at shuffle time) */
  const [physicalDeck, setPhysicalDeck] = useState<PhysicalCardState[]>(() => createOrderedDeck());
  const [ritualPhase, setRitualPhase] = useState<RitualPhase>('idle');
  const [placedCards, setPlacedCards] = useState<PlacedCard[]>([]);
  const [entropyOverlayOpen, setEntropyOverlayOpen] = useState(false);

  // Full-trajectory card flight jobs (rendered in fixed viewport overlay so drawn cards soar cleanly
  // out of the circular fan across the tray boundary and land pixel-exact on their target spread slot)
  const [flyingCards, setFlyingCards] = useState<
    {
      id: string;
      slotId: string;
      fromX: number;
      fromY: number;
      fromW: number;
      fromRot: number;
      toX: number;
      toY: number;
      toW: number;
      toRot: number;
      delayMs: number;
    }[]
  >([]);
  const arrivedByFlightRef = useRef<Set<string>>(new Set());
  const flightTimersRef = useRef<Map<string, number>>(new Map());
  const cardWidthPxRef = useRef<number>(120);
  const inFlightSlotIds = useMemo(
    () => new Set(flyingCards.map((f) => f.slotId)),
    [flyingCards]
  );

  const finishFlight = useCallback(
    (flightId: string) => {
      const existingTimer = flightTimersRef.current.get(flightId);
      if (existingTimer !== undefined) {
        window.clearTimeout(existingTimer);
        flightTimersRef.current.delete(flightId);
      }
      setFlyingCards((prev) => {
        if (!prev.some((f) => f.id === flightId)) return prev;
        tarotAcoustics.playPlace(settings.soundEnabled);
        return prev.filter((f) => f.id !== flightId);
      });
    },
    [settings.soundEnabled]
  );

  const clearAllFlights = useCallback(() => {
    flightTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    flightTimersRef.current.clear();
    arrivedByFlightRef.current.clear();
    setFlyingCards([]);
  }, []);

  useEffect(() => {
    return () => {
      flightTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
      flightTimersRef.current.clear();
    };
  }, []);

  const [desktopDrawerOpen, setDesktopDrawerOpen] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [mobilePrepSheetOpen, setMobilePrepSheetOpen] = useState(false);
  /** Tracks exact trigger origin for Rauno-Freiberg spatial continuity: top-left header vs center console */
  const [spreadPickerOrigin, setSpreadPickerOrigin] = useState<'header' | 'console' | null>(null);
  const [spreadEditorOpen, setSpreadEditorOpen] = useState(false);
  const [folioTab, setFolioTab] = useState<'structure' | 'notes'>('structure');
  const [showDignities, setShowDignities] = useState(true);

  const [inspectedSlotId, setInspectedSlotId] = useState<string | null>(null);
  const [tableZoom, setTableZoom] = useState<number>(1);
  const [tablePan, setTablePan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const tableZoomRef = useRef<number>(1);
  const tablePanRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const panDragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);
  const pinchRef = useRef<{ dist: number; startZoom: number } | null>(null);
  const zoomRafRef = useRef<number>(0);
  const [pickerTargetSlot, setPickerTargetSlot] = useState<{
    slotId: string;
    label: string;
    isNew?: boolean;
    isClarifier?: boolean;
  } | null>(null);

  const [toast, setToast] = useState<string | null>(null);
  const [savedSignature, setSavedSignature] = useState<string>('');
  const [undoSnapshot, setUndoSnapshot] = useState<{
    spreadId: string;
    mode: ReadingMode;
    placedCards: PlacedCard[];
    ritualPhase: 'idle' | 'shuffling' | 'fanning' | 'complete';
    activeRecordId: string | null;
    savedSignature: string;
    celticZone: 'all' | 'cross' | 'staff';
    crossUnfolded: boolean;
  } | null>(null);
  const [copiedMd, setCopiedMd] = useState(false);
  const [copiedAi, setCopiedAi] = useState(false);
  const [exportingPng, setExportingPng] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const stageCanvasRef = useRef<HTMLDivElement | null>(null);
  const inlineQuestionRef = useRef<HTMLTextAreaElement | null>(null);
  const shuffleTimerRef = useRef<number | null>(null);
  const undoTimerRef = useRef<number | null>(null);
  const folioAutoOpenedRef = useRef(false);
  const draggingRef = useRef<{
    slotId: string;
    pointerId: number;
    targetEl: HTMLElement;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);

  const currentSpread = useMemo(
    () => allSpreads.find((s) => s.id === spreadId) ?? BUILTIN_SPREADS[1],
    [allSpreads, spreadId]
  );

  const spreadName = (s: SpreadTemplate) => getLocalizedSpreadName(s, lang);
  const slotTitle = (slot?: SpreadSlot, fallback?: string) =>
    getLocalizedSlotLabel(slot, lang, fallback ?? '');
  const cardDisplayName = (c: TarotCard) => getLocalizedCardName(c, traditionId, lang);

  const usedCardIds = useMemo(() => new Set(placedCards.map((p) => p.cardId)), [placedCards]);
  const skinMeta = APP_SKIN_MAP[settings.skin];

  const readingSignature = useMemo(
    () =>
      JSON.stringify({
        spreadId,
        question: question.trim(),
        querent: querent.trim(),
        interpretation: interpretation.trim(),
        tags,
        cards: placedCards.map((c) => [c.slotId, c.cardId, c.isReversed, c.rotation, c.note ?? '']),
      }),
    [spreadId, question, querent, interpretation, tags, placedCards]
  );
  const isSavedCurrent = Boolean(
    activeRecordId && placedCards.length > 0 && savedSignature === readingSignature
  );

  // Immediately close desktop side drawer when viewport crosses into mobile mode
  useEffect(() => {
    if (isMobile && desktopDrawerOpen) {
      setDesktopDrawerOpen(false);
    }
  }, [isMobile, desktopDrawerOpen]);

  // Keep Focus index within bounds when cards are added/removed
  useEffect(() => {
    if (placedCards.length === 0) {
      setFocusIndex(0);
    } else if (focusIndex >= placedCards.length) {
      setFocusIndex(placedCards.length - 1);
    }
  }, [placedCards.length, focusIndex]);

  // Keyboard navigation in Focus mode on narrow desktop windows
  useEffect(() => {
    if (!isMobile || mobileViewStyle !== 'carousel' || placedCards.length <= 1) return;
    const onKey = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        inspectedSlotId
      ) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        setFocusDir(-1);
        setFocusIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowRight') {
        setFocusDir(1);
        setFocusIndex((i) => Math.min(placedCards.length - 1, i + 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobile, mobileViewStyle, placedCards.length, inspectedSlotId]);

  useEffect(() => {
    if (!editingRecord) return;
    const targetSpreadId = allSpreads.some((s) => s.id === editingRecord.spreadId)
      ? editingRecord.spreadId
      : 'freeform-canvas';
    setActiveRecordId(editingRecord.id);
    setSpreadId(targetSpreadId);
    setMode(editingRecord.mode);
    setQuestion(editingRecord.question);
    setQuerent(editingRecord.querent ?? '');
    setInterpretation(editingRecord.interpretation);
    setTags(editingRecord.tags);
    setPlacedCards(editingRecord.cards);
    setRitualPhase('complete');
    setShelfOpen(false);
    setFolioTab('notes');
    setSavedSignature(
      JSON.stringify({
        spreadId: targetSpreadId,
        question: editingRecord.question.trim(),
        querent: (editingRecord.querent ?? '').trim(),
        interpretation: editingRecord.interpretation.trim(),
        tags: editingRecord.tags,
        cards: editingRecord.cards.map((c) => [
          c.slotId,
          c.cardId,
          c.isReversed,
          c.rotation,
          c.note ?? '',
        ]),
      })
    );
    if (!isMobile) setDesktopDrawerOpen(true);
    onClearEditingRecord();
  }, [editingRecord, allSpreads, isMobile, onClearEditingRecord]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 2200);
  }, []);

  const resetTable = useCallback(
    (nextSpreadId?: string, nextMode?: ReadingMode) => {
      if (shuffleTimerRef.current !== null) {
        window.clearTimeout(shuffleTimerRef.current);
        shuffleTimerRef.current = null;
      }
      if (placedCards.length > 0) {
        if (undoTimerRef.current !== null) {
          window.clearTimeout(undoTimerRef.current);
        }
        setUndoSnapshot({
          spreadId,
          mode,
          placedCards,
          ritualPhase,
          activeRecordId,
          savedSignature,
          celticZone,
          crossUnfolded,
        });
        undoTimerRef.current = window.setTimeout(() => {
          setUndoSnapshot(null);
          undoTimerRef.current = null;
        }, 5500);
      }
      const targetSpread = nextSpreadId ?? spreadId;
      const targetMode = nextMode ?? mode;
      if (nextSpreadId) setSpreadId(nextSpreadId);
      if (nextMode) setMode(nextMode);
      setCrossUnfolded(targetSpread === 'celtic-cross' && targetMode === 'physical');
      clearAllFlights();
      setPlacedCards([]);
      setRitualPhase('idle');
      setMobileViewStyle('spread');
      setFocusIndex(0);
      setEntropyOverlayOpen(false);
      setShelfOpen(false);
      setActiveRecordId(null);
      setSavedSignature('');
      folioAutoOpenedRef.current = false;
      setInspectedSlotId(null);
      setPickerTargetSlot(null);
      setSpreadPickerOrigin(null);
      setCelticZone('cross');
      setTableZoom(1);
      setTablePan({ x: 0, y: 0 });
      if (nextMode || placedCards.length > 0 || ritualPhase !== 'idle') {
        setMobilePrepSheetOpen(false);
      }
    },
    [
      spreadId,
      mode,
      placedCards,
      ritualPhase,
      activeRecordId,
      savedSignature,
      celticZone,
      crossUnfolded,
      clearAllFlights,
    ]
  );

  const handleUndoReset = useCallback(() => {
    if (!undoSnapshot) return;
    if (undoTimerRef.current !== null) {
      window.clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }
    setSpreadId(undoSnapshot.spreadId);
    setMode(undoSnapshot.mode);
    setPlacedCards(undoSnapshot.placedCards);
    setRitualPhase(undoSnapshot.ritualPhase);
    setActiveRecordId(undoSnapshot.activeRecordId);
    setSavedSignature(undoSnapshot.savedSignature);
    setCelticZone(undoSnapshot.celticZone);
    setCrossUnfolded(undoSnapshot.crossUnfolded);
    setUndoSnapshot(null);
  }, [undoSnapshot]);

  const nextEmptySlot = useMemo(() => {
    if (currentSpread.isFreeform) return null;
    const filled = new Set(placedCards.map((p) => p.slotId));
    return currentSpread.slots.find((s) => !filled.has(s.id)) ?? null;
  }, [currentSpread, placedCards]);

  const allSlotsFilled =
    !currentSpread.isFreeform && nextEmptySlot === null && placedCards.length > 0;

  // Auto-advance narrow Celtic Cross stage from Cross (I–VI) to Staff (VII–X) once all 6 Cross slots are filled & landed
  useEffect(() => {
    if (
      !isMobile ||
      currentSpread.id !== 'celtic-cross' ||
      celticZone !== 'cross' ||
      flyingCards.length > 0
    ) {
      return;
    }
    if (nextEmptySlot && nextEmptySlot.order >= 7) {
      setCelticZone('staff');
    }
  }, [isMobile, currentSpread.id, celticZone, nextEmptySlot, flyingCards.length]);

  // Allow Settings ("Open Tins") to jump straight into the Collector Tin Drawer
  useEffect(() => {
    if (openTinSignal > 0) {
      setMobilePrepSheetOpen(false);
      setShelfOpen(true);
    }
  }, [openTinSignal]);

  // Escape key closes centered desktop Spread Gallery Modal cleanly
  useEffect(() => {
    if (!spreadPickerOrigin) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSpreadPickerOrigin(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [spreadPickerOrigin]);

  // Show ALL remaining cards in the shuffled deck — never slice!
  const fanCandidates = useMemo(
    () => physicalDeck.filter((c) => !usedCardIds.has(c.cardId)),
    [physicalDeck, usedCardIds]
  );

  const handleStartShuffle = (e?: React.MouseEvent) => {
    if (ritualPhase === 'shuffling') return;
    setMobilePrepSheetOpen(false);
    tarotAcoustics.playShuffle(settings.soundEnabled);
    setRitualPhase('shuffling');

    const result = autoShuffleDeck({
      allowReversals: settings.allowReversals,
      triggerX: e?.clientX,
      triggerY: e?.clientY,
    });
    setPhysicalDeck(result.deck);

    const delay = settings.reducedMotion ? 100 : 860;
    if (shuffleTimerRef.current !== null) window.clearTimeout(shuffleTimerRef.current);
    shuffleTimerRef.current = window.setTimeout(() => {
      shuffleTimerRef.current = null;
      setRitualPhase('fanning');
    }, delay);
  };

  const handleGestureEntropyComplete = (samples: GestureStrokeSample[]) => {
    setEntropyOverlayOpen(false);
    setMobilePrepSheetOpen(false);
    tarotAcoustics.playShuffle(settings.soundEnabled);
    setRitualPhase('shuffling');

    const result = manualShuffleDeck(samples, {
      allowReversals: settings.allowReversals,
    });
    setPhysicalDeck(result.deck);
    showToast(t.table.entropySeeded);

    const delay = settings.reducedMotion ? 100 : 860;
    if (shuffleTimerRef.current !== null) window.clearTimeout(shuffleTimerRef.current);
    shuffleTimerRef.current = window.setTimeout(() => {
      shuffleTimerRef.current = null;
      setRitualPhase('fanning');
    }, delay);
  };

  // Transition cleanly to 'complete' only after all spread slots are filled AND final flying card lands
  useEffect(() => {
    if (ritualPhase === 'fanning' && allSlotsFilled && flyingCards.length === 0) {
      setRitualPhase('complete');
    }
  }, [ritualPhase, allSlotsFilled, flyingCards.length]);

  const enqueueCardFlight = useCallback(
    (
      slotId: string,
      origin: CardDrawOrigin,
      target: { x: number; y: number; width: number; rotation: number },
      delayMs = 0
    ) => {
      const flightId = `flight-${slotId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      arrivedByFlightRef.current.add(slotId);
      setFlyingCards((prev) => [
        ...prev,
        {
          id: flightId,
          slotId,
          fromX: origin.centerX,
          fromY: origin.centerY,
          fromW: origin.width,
          fromRot: origin.rotation,
          toX: target.x,
          toY: target.y,
          toW: target.width,
          toRot: target.rotation,
          delayMs,
        },
      ]);
      const timer = window.setTimeout(() => {
        finishFlight(flightId);
      }, delayMs + 740);
      flightTimersRef.current.set(flightId, timer);
    },
    [finishFlight]
  );

  const resolveSlotScreenTarget = useCallback(
    (slotId: string, fallbackRot: number, freeformPercent?: { x: number; y: number }) => {
      const el = document.querySelector<HTMLElement>(
        `[data-spread-slot-id="${CSS.escape(slotId)}"]`
      );
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const rotAttr = Number(el.getAttribute('data-slot-rotation') ?? String(fallbackRot));
          const rot = Number.isFinite(rotAttr) ? rotAttr : fallbackRot;
          const rawW = Number(el.getAttribute('data-slot-width') ?? '0');
          const width = rawW > 0 ? rawW * (tableZoomRef.current || 1) : Math.min(rect.width, rect.height);
          return {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
            width: Math.max(44, width),
            rotation: rot,
          };
        }
      }
      if (freeformPercent && stageRef.current) {
        const stageRect = stageRef.current.getBoundingClientRect();
        return {
          x: stageRect.left + (stageRect.width * freeformPercent.x) / 100,
          y: stageRect.top + (stageRect.height * freeformPercent.y) / 100,
          width: cardWidthPxRef.current * (tableZoomRef.current || 1),
          rotation: fallbackRot,
        };
      }
      return null;
    },
    []
  );

  const placeRitualCard = (phys: PhysicalCardState, origin?: CardDrawOrigin) => {
    if (usedCardIds.has(phys.cardId)) return;
    if (!currentSpread.isFreeform && !nextEmptySlot) return;

    const microTilt = Number(((Math.random() - 0.5) * 1.6).toFixed(2));
    const cardReversed = settings.allowReversals ? phys.isReversed : false;
    const canAnimateFlight = Boolean(origin && !settings.reducedMotion);

    let launchedFlight = false;
    if (currentSpread.isFreeform) {
      const idx = placedCards.length;
      const col = idx % (isMobile ? 3 : 5);
      const row = Math.floor(idx / (isMobile ? 3 : 5));
      const slotId = `free-${Date.now()}-${idx}`;
      const fx = isMobile ? Math.min(82, 20 + col * 30) : Math.min(82, 20 + col * 15);
      const fy = Math.min(78, 30 + row * 32);

      if (canAnimateFlight && origin) {
        const target = resolveSlotScreenTarget(slotId, microTilt, { x: fx, y: fy });
        if (target) {
          enqueueCardFlight(slotId, origin, target);
          launchedFlight = true;
        }
      }

      setPlacedCards((prev) => {
        if (prev.some((p) => p.cardId === phys.cardId)) return prev;
        return [
          ...prev,
          {
            slotId,
            cardId: phys.cardId,
            isReversed: cardReversed,
            isRevealed: false,
            x: fx,
            y: fy,
            rotation: 0,
            microTilt,
            zIndex: prev.length + 1,
            customLabel: `${t.table.slotPrefix} ${prev.length + 1}`,
          },
        ];
      });
    } else if (nextEmptySlot) {
      const slot = nextEmptySlot;
      const tf = resolveResponsiveSlotTransform(currentSpread.id, slot, viewport, crossUnfolded);
      const targetRot = tf.rotation + (tf.rotation === 0 ? microTilt : 0);

      if (canAnimateFlight && origin) {
        const target = resolveSlotScreenTarget(slot.id, targetRot);
        if (target) {
          enqueueCardFlight(slot.id, origin, target);
          launchedFlight = true;
        }
      }

      setPlacedCards((prev) => {
        // Strictly deduplicate cardId & slotId inside functional state updater so rapid taps
        // or touch+click bursts can NEVER stack two cards onto the same slotId!
        if (prev.some((p) => p.cardId === phys.cardId || p.slotId === slot.id)) return prev;
        const next: PlacedCard = {
          slotId: slot.id,
          cardId: phys.cardId,
          isReversed: cardReversed,
          isRevealed: false,
          x: tf.x,
          y: tf.y,
          rotation: slot.rotation ?? 0,
          microTilt: slot.rotation ? 0 : microTilt,
          zIndex: slot.zIndex ?? slot.order,
        };
        return [...prev, next];
      });
    }

    if (launchedFlight) {
      tarotAcoustics.playSlide(settings.soundEnabled);
    } else {
      tarotAcoustics.playPlace(settings.soundEnabled);
    }
  };

  const handleDealRemaining = () => {
    const wheelEl = document.querySelector<HTMLElement>('[data-wheel-stage="true"]');
    const wheelRect = wheelEl?.getBoundingClientRect();
    const defaultOrigin: CardDrawOrigin | undefined = wheelRect
      ? {
          centerX: wheelRect.left + wheelRect.width / 2,
          centerY: wheelRect.top + wheelRect.height * 0.48,
          width: Math.round((isMobile ? 64 : 74) * deckScale),
          height: Math.round(((isMobile ? 64 : 74) * deckScale) / deckAspect),
          rotation: 0,
        }
      : undefined;

    if (currentSpread.isFreeform) {
      const remaining = physicalDeck.filter((c) => !usedCardIds.has(c.cardId));
      if (remaining[0]) placeRitualCard(remaining[0], defaultOrigin);
      return;
    }

    if (!nextEmptySlot) return;

    const filled = new Set(placedCards.map((p) => p.slotId));
    const used = new Set(placedCards.map((p) => p.cardId));
    const emptySlots = currentSpread.slots.filter((s) => !filled.has(s.id));
    if (emptySlots.length === 0) return;

    const pool = physicalDeck.filter((c) => !used.has(c.cardId));
    if (pool.length < emptySlots.length) return;

    let launchedAnyFlight = false;
    const additions: PlacedCard[] = emptySlots.map((slot, i) => {
      const tf = resolveResponsiveSlotTransform(currentSpread.id, slot, viewport, crossUnfolded);
      const microTilt = slot.rotation ? 0 : Number(((Math.random() - 0.5) * 1.6).toFixed(2));
      if (defaultOrigin && !settings.reducedMotion) {
        const target = resolveSlotScreenTarget(slot.id, tf.rotation + microTilt);
        if (target) {
          enqueueCardFlight(
            slot.id,
            {
              ...defaultOrigin,
              centerX: defaultOrigin.centerX + (i - (emptySlots.length - 1) / 2) * 14,
              rotation: (i - (emptySlots.length - 1) / 2) * 3,
            },
            target,
            i * 75
          );
          launchedAnyFlight = true;
        }
      }
      return {
        slotId: slot.id,
        cardId: pool[i].cardId,
        isReversed: settings.allowReversals ? pool[i].isReversed : false,
        isRevealed: false,
        x: tf.x,
        y: tf.y,
        rotation: slot.rotation ?? 0,
        microTilt,
        zIndex: slot.zIndex ?? slot.order,
      };
    });

    if (launchedAnyFlight) {
      tarotAcoustics.playSlide(settings.soundEnabled);
    } else {
      tarotAcoustics.playPlace(settings.soundEnabled);
    }

    setPlacedCards((prev) => {
      const prevFilled = new Set(prev.map((p) => p.slotId));
      const prevUsed = new Set(prev.map((p) => p.cardId));
      const filtered = additions.filter((a) => !prevFilled.has(a.slotId) && !prevUsed.has(a.cardId));
      return filtered.length > 0 ? [...prev, ...filtered] : prev;
    });
  };

  const handleAddClarifier = () => {
    const clarCount = placedCards.filter((p) => p.isClarifier).length + 1;
    const label = `${t.table.clarifier} ${clarCount}`;
    if (mode === 'physical') {
      setPickerTargetSlot({
        slotId: `clarifier-${Date.now()}-${clarCount}`,
        label,
        isNew: true,
        isClarifier: true,
      });
      return;
    }

    tarotAcoustics.playPlace(settings.soundEnabled);
    setPlacedCards((prev) => {
      const used = new Set(prev.map((p) => p.cardId));
      const remaining = physicalDeck.filter((c) => !used.has(c.cardId));
      if (remaining.length === 0) return prev;
      const nextClarCount = prev.filter((p) => p.isClarifier).length + 1;
      const next: PlacedCard = {
        slotId: `clarifier-${Date.now()}-${prev.length}`,
        cardId: remaining[0].cardId,
        isReversed: settings.allowReversals ? remaining[0].isReversed : false,
        isRevealed: false,
        x: Math.min(84, 20 + (nextClarCount - 1) * 16),
        y: 84,
        rotation: 0,
        microTilt: Number(((Math.random() - 0.5) * 1.6).toFixed(2)),
        zIndex: prev.length + 12,
        customLabel: `${t.table.clarifier} ${nextClarCount}`,
        isClarifier: true,
      };
      return [...prev, next];
    });
  };

  const handleRevealAll = () => {
    const unrevealed = placedCards.filter((c) => !c.isRevealed);
    if (unrevealed.length === 0) return;
    if (settings.reducedMotion) {
      tarotAcoustics.playFlip(settings.soundEnabled);
      setPlacedCards((prev) => prev.map((c) => ({ ...c, isRevealed: true })));
      return;
    }
    unrevealed.forEach((target, idx) => {
      window.setTimeout(() => {
        tarotAcoustics.playFlip(settings.soundEnabled);
        setPlacedCards((prev) =>
          prev.map((c) => (c.slotId === target.slotId ? { ...c, isRevealed: true } : c))
        );
      }, idx * 145);
    });
  };

  const handleCardClick = (placed: PlacedCard) => {
    if (draggingRef.current?.moved) return;
    if (!placed.isRevealed) {
      tarotAcoustics.playFlip(settings.soundEnabled);
      setPlacedCards((prev) =>
        prev.map((c) => (c.slotId === placed.slotId ? { ...c, isRevealed: true } : c))
      );
      return;
    }
    setInspectedSlotId(placed.slotId);
  };

  const handlePhysicalSelect = (card: TarotCard, isReversed: boolean) => {
    if (!pickerTargetSlot) return;
    tarotAcoustics.playPlace(settings.soundEnabled);

    if (pickerTargetSlot.isNew) {
      const idx = placedCards.length;
      const isClar = Boolean(pickerTargetSlot.isClarifier);
      const clarCount = placedCards.filter((p) => p.isClarifier).length;
      const col = idx % (isMobile ? 3 : 5);
      const row = Math.floor(idx / (isMobile ? 3 : 5));
      const next: PlacedCard = {
        slotId: pickerTargetSlot.slotId,
        cardId: card.id,
        isReversed,
        isRevealed: true,
        x: isClar
          ? Math.min(84, 20 + clarCount * 16)
          : isMobile
          ? Math.min(82, 20 + col * 30)
          : Math.min(82, 20 + col * 15),
        y: isClar ? 84 : Math.min(78, 30 + row * 32),
        rotation: 0,
        microTilt: 0,
        zIndex: idx + (isClar ? 12 : 1),
        customLabel: pickerTargetSlot.label,
        isClarifier: isClar,
      };
      setPlacedCards((prev) => [...prev, next]);
    } else {
      const existing = placedCards.find((p) => p.slotId === pickerTargetSlot.slotId);
      if (existing) {
        setPlacedCards((prev) =>
          prev.map((p) =>
            p.slotId === pickerTargetSlot.slotId
              ? { ...p, cardId: card.id, isReversed, isRevealed: true }
              : p
          )
        );
      } else {
        const slot = currentSpread.slots.find((s) => s.id === pickerTargetSlot.slotId);
        if (slot) {
          const tf = resolveResponsiveSlotTransform(currentSpread.id, slot, viewport, crossUnfolded);
          setPlacedCards((prev) => [
            ...prev,
            {
              slotId: slot.id,
              cardId: card.id,
              isReversed,
              isRevealed: true,
              x: tf.x,
              y: tf.y,
              rotation: slot.rotation ?? 0,
              microTilt: 0,
              zIndex: slot.zIndex ?? slot.order,
            },
          ]);
        }
      }
    }
    setPickerTargetSlot(null);
  };

  const canDragCard = (placed: PlacedCard) => Boolean(currentSpread.isFreeform || placed.isClarifier);

  const startCardDrag = (e: React.PointerEvent, placed: PlacedCard) => {
    if (!canDragCard(placed)) return;
    // Defer setPointerCapture until actual drag movement exceeds threshold so taps/clicks
    // reach the child TarotCardView button cleanly instead of being retargeted to this wrapper.
    draggingRef.current = {
      slotId: placed.slotId,
      pointerId: e.pointerId,
      targetEl: e.currentTarget as HTMLElement,
      startX: e.clientX,
      startY: e.clientY,
      origX: placed.x,
      origY: placed.y,
      moved: false,
    };
  };

  const moveCardDrag = (e: React.PointerEvent) => {
    const drag = draggingRef.current;
    const stage = stageRef.current;
    if (!drag || !stage) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) > 6) {
      drag.moved = true;
      try {
        drag.targetEl.setPointerCapture(drag.pointerId);
      } catch {
        // ignore if pointer already ended
      }
    }
    if (!drag.moved) return;
    const rect = stage.getBoundingClientRect();
    const zoom = tableZoomRef.current || 1;
    const extraMargin = zoom < 1 ? Math.min(38, (1 / zoom - 1) * 44) : 0;
    const nx = Math.max(
      8 - extraMargin,
      Math.min(92 + extraMargin, drag.origX + (dx / (rect.width * zoom)) * 100)
    );
    const ny = Math.max(
      10 - extraMargin,
      Math.min(90 + extraMargin, drag.origY + (dy / (rect.height * zoom)) * 100)
    );
    setPlacedCards((prev) =>
      prev.map((p) => (p.slotId === drag.slotId ? { ...p, x: nx, y: ny } : p))
    );
  };

  const endCardDrag = () => {
    const drag = draggingRef.current;
    if (!drag) return;
    if (!drag.moved) {
      draggingRef.current = null;
      return;
    }
    try {
      if (drag.targetEl.hasPointerCapture(drag.pointerId)) {
        drag.targetEl.releasePointerCapture(drag.pointerId);
      }
    } catch {
      // ignore
    }
    window.setTimeout(() => {
      draggingRef.current = null;
    }, 30);
  };

  const handleSaveToJournal = async () => {
    if (placedCards.length === 0) return;
    const now = Date.now();
    const record: ReadingRecord = {
      id: activeRecordId ?? `reading-${now}`,
      createdAt: now,
      updatedAt: now,
      question: question.trim() || spreadName(currentSpread),
      querent: querent.trim() || undefined,
      spreadId: currentSpread.id,
      spreadNameZh: currentSpread.nameZh,
      spreadNameEn: currentSpread.nameEn,
      traditionId,
      deckSkinId: settings.deckSkinId,
      mode,
      cards: placedCards.map((c) => ({ ...c, isRevealed: true })),
      interpretation: interpretation.trim(),
      outcomeReflection: '',
      outcomeStatus: 'pending',
      tags,
    };
    await onSaveReading(record);
    setActiveRecordId(record.id);
    setPlacedCards((prev) => prev.map((c) => ({ ...c, isRevealed: true })));
    setSavedSignature(
      JSON.stringify({
        spreadId: currentSpread.id,
        question: question.trim(),
        querent: querent.trim(),
        interpretation: interpretation.trim(),
        tags,
        cards: placedCards.map((c) => [c.slotId, c.cardId, c.isReversed, c.rotation, c.note ?? '']),
      })
    );
    showToast(t.table.toastSaved);
  };

  const handleCopyMarkdown = async () => {
    const { buildReadingMarkdown, copyTextToClipboard } = await import('../utils/exportReading');
    const md = buildReadingMarkdown({
      question,
      querent,
      spread: currentSpread,
      cards: placedCards,
      interpretation,
      traditionId,
      language: lang,
    });
    await copyTextToClipboard(md);
    setCopiedMd(true);
    window.setTimeout(() => setCopiedMd(false), 1800);
  };

  const handleCopyForAi = async () => {
    if (analysis.totalRevealed === 0) return;
    const { buildAiPromptExport, copyTextToClipboard } = await import('../utils/exportReading');
    const text = buildAiPromptExport({
      question,
      querent,
      spread: currentSpread,
      cards: placedCards,
      interpretation,
      traditionId,
      language: lang,
    });
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedAi(true);
      showToast(t.table.toastCopiedAi);
      window.setTimeout(() => setCopiedAi(false), 2000);
    }
  };

  const handleExportPng = async () => {
    if (placedCards.filter((c) => c.isRevealed).length === 0) return;
    setExportingPng(true);
    try {
      const { exportSpreadAsPng } = await import('../utils/exportReading');
      await exportSpreadAsPng({
        question,
        spread: currentSpread,
        cards: placedCards,
        traditionId,
        deckSkinId: settings.deckSkinId,
        customDeck: activeCustomDeck,
        skin: settings.skin,
        language: lang,
      });
      showToast(t.table.toastExported);
    } finally {
      setExportingPng(false);
    }
  };

  const analysis = useMemo(
    () => analyzeSpreadStructure(placedCards, traditionId),
    [placedCards, traditionId]
  );
  const slotMap = useMemo(
    () => new Map(currentSpread.slots.map((s) => [s.id, s])),
    [currentSpread]
  );

  // Revealed cards ordered for book-like Prev/Next monograph navigation!
  const revealedOrdered = useMemo(
    () => placedCards.filter((p) => p.isRevealed),
    [placedCards]
  );
  const inspectedIndex = inspectedSlotId
    ? revealedOrdered.findIndex((p) => p.slotId === inspectedSlotId)
    : -1;
  const inspectedPlaced = placedCards.find((p) => p.slotId === inspectedSlotId) ?? null;
  const inspectedCard = inspectedPlaced
    ? getTraditionCard(traditionId, inspectedPlaced.cardId) ?? null
    : null;
  const inspectedSlot = inspectedPlaced ? slotMap.get(inspectedPlaced.slotId) : undefined;

  const isRestingDesk = mode === 'ritual' && (ritualPhase === 'idle' || ritualPhase === 'shuffling');
  const activeEditionName =
    activeCustomDeck?.name ??
    BUILTIN_EDITION_MAP[settings.deckSkinId as BuiltinDeckSkinId]?.name[lang] ??
    traditionMeta.year;

  const showFanTray =
    mode === 'ritual' && ritualPhase === 'fanning' && (!allSlotsFilled || flyingCards.length > 0);
  const showAmbientWall =
    settings.showAmbientBackdrop &&
    mode === 'ritual' &&
    ritualPhase === 'idle' &&
    placedCards.length === 0 &&
    !entropyOverlayOpen &&
    !shelfOpen;
  const unrevealedCount = placedCards.filter((p) => !p.isRevealed).length;
  const isMobileCelticSplit = isMobile && !isTablet && currentSpread.id === 'celtic-cross';
  const isMobileCelticTwoZone = isMobileCelticSplit && celticZone !== 'all';
  const showCrossUnfoldToggle =
    currentSpread.id === 'celtic-cross' && (mode === 'physical' || ritualPhase !== 'idle');
  const canZoomTable =
    !isRestingDesk &&
    !entropyOverlayOpen &&
    !(isMobile && mobileViewStyle === 'carousel');

  const mobileReadingImmersive =
    isMobile &&
    (!isRestingDesk || ritualPhase === 'shuffling' || entropyOverlayOpen || shelfOpen);

  useEffect(() => {
    onReadingFocusChange?.(mobileReadingImmersive);
    return () => onReadingFocusChange?.(false);
  }, [mobileReadingImmersive, onReadingFocusChange]);

  useEffect(() => {
    tableZoomRef.current = tableZoom;
  }, [tableZoom]);

  useEffect(() => {
    tablePanRef.current = tablePan;
  }, [tablePan]);

  const clampTablePan = useCallback((x: number, y: number, zoom: number) => {
    const stage = stageRef.current;
    const w = stage?.clientWidth ?? 900;
    const h = stage?.clientHeight ?? 650;
    const spanRatio = zoom > 1 ? (zoom - 1) * 0.65 + 0.22 : 0.36;
    const maxX = Math.max(180, w * spanRatio);
    const maxY = Math.max(140, h * spanRatio);
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  }, []);

  const flushLiveTransform = useCallback(() => {
    cancelAnimationFrame(zoomRafRef.current);
    zoomRafRef.current = requestAnimationFrame(() => {
      const canvas = stageCanvasRef.current;
      if (!canvas) return;
      const p = tablePanRef.current;
      const z = tableZoomRef.current;
      canvas.style.transition = 'none';
      canvas.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) scale(${z})`;
    });
  }, []);

  const applyTableZoom = useCallback(
    (nextRaw: number) => {
      const next = Math.max(
        MIN_TABLE_ZOOM,
        Math.min(MAX_TABLE_ZOOM, Number(nextRaw.toFixed(3)))
      );
      const nextPan = clampTablePan(tablePanRef.current.x, tablePanRef.current.y, next);
      tableZoomRef.current = next;
      tablePanRef.current = nextPan;
      if (stageCanvasRef.current) stageCanvasRef.current.style.transition = '';
      setTableZoom(next);
      setTablePan(nextPan);
    },
    [clampTablePan]
  );

  const resetTableView = useCallback(() => {
    cancelAnimationFrame(zoomRafRef.current);
    tableZoomRef.current = 1;
    tablePanRef.current = { x: 0, y: 0 };
    if (stageCanvasRef.current) stageCanvasRef.current.style.transition = '';
    setTableZoom(1);
    setTablePan({ x: 0, y: 0 });
  }, []);

  // Non-passive wheel & Safari gesturestart/gesturechange listeners for bounded tabletop zooming
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !canZoomTable || questionModalOpen) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = Math.exp(-e.deltaY * 0.0011);
      applyTableZoom(tableZoomRef.current * factor);
    };
    const preventSafariGesture = (e: Event) => {
      e.preventDefault();
    };
    stage.addEventListener('wheel', onWheel, { passive: false });
    stage.addEventListener('gesturestart', preventSafariGesture, { passive: false } as AddEventListenerOptions);
    stage.addEventListener('gesturechange', preventSafariGesture, { passive: false } as AddEventListenerOptions);
    return () => {
      cancelAnimationFrame(zoomRafRef.current);
      stage.removeEventListener('wheel', onWheel);
      stage.removeEventListener('gesturestart', preventSafariGesture);
      stage.removeEventListener('gesturechange', preventSafariGesture);
    };
  }, [canZoomTable, questionModalOpen, applyTableZoom]);

  // Auto-resize inline question textarea cleanly across widths
  useEffect(() => {
    const el = inlineQuestionRef.current;
    if (el) {
      el.style.height = 'auto';
      const maxH = isMobileCelticSplit ? 38 : isMobile ? 46 : 56;
      el.style.height = `${Math.min(el.scrollHeight, maxH)}px`;
      setQuestionOverflows(
        el.scrollHeight > maxH + 2 || question.length > 26 || question.includes('\n')
      );
    }
  }, [question, viewportWidth, isRestingDesk, isMobile, isMobileCelticSplit]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canZoomTable || e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('button, input, textarea, [data-card-interactive="true"], [data-zoom-hud="true"]')) {
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    panDragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: tablePanRef.current.x,
      origY: tablePanRef.current.y,
      moved: false,
    };
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const pan = panDragRef.current;
    if (!pan || pinchRef.current) return;
    const dx = e.clientX - pan.startX;
    const dy = e.clientY - pan.startY;
    if (!pan.moved && Math.hypot(dx, dy) < 5) return;
    if (!pan.moved) {
      pan.moved = true;
      if (stageRef.current) stageRef.current.style.cursor = 'grabbing';
    }
    tablePanRef.current = clampTablePan(pan.origX + dx, pan.origY + dy, tableZoomRef.current);
    flushLiveTransform();
  };

  const handleStageDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canZoomTable) return;
    const target = e.target as HTMLElement;
    if (target.closest('button, input, textarea, [data-zoom-hud="true"]')) return;
    if (Math.abs(tableZoomRef.current - 1) > 0.05 || tablePanRef.current.x !== 0 || tablePanRef.current.y !== 0) {
      resetTableView();
    } else {
      applyTableZoom(1.55);
    }
  };

  const handleStagePointerUp = () => {
    const pan = panDragRef.current;
    if (!pan) return;
    panDragRef.current = null;
    if (stageRef.current) stageRef.current.style.cursor = '';
    if (pan.moved) {
      cancelAnimationFrame(zoomRafRef.current);
      if (stageCanvasRef.current) stageCanvasRef.current.style.transition = '';
      setTablePan({ ...tablePanRef.current });
    }
  };

  const handleStageTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!canZoomTable || e.touches.length !== 2) return;
    panDragRef.current = null;
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    pinchRef.current = { dist: Math.hypot(dx, dy), startZoom: tableZoomRef.current };
  };

  const handleStageTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!canZoomTable || e.touches.length !== 2 || !pinchRef.current) return;
    const dx = e.touches[0].clientX - e.touches[1].clientX;
    const dy = e.touches[0].clientY - e.touches[1].clientY;
    const dist = Math.hypot(dx, dy);
    if (pinchRef.current.dist > 10) {
      const next = Math.max(
        MIN_TABLE_ZOOM,
        Math.min(MAX_TABLE_ZOOM, Number((pinchRef.current.startZoom * (dist / pinchRef.current.dist)).toFixed(3)))
      );
      tableZoomRef.current = next;
      tablePanRef.current = clampTablePan(tablePanRef.current.x, tablePanRef.current.y, next);
      flushLiveTransform();
    }
  };

  const handleStageTouchEnd = () => {
    if (!pinchRef.current) return;
    pinchRef.current = null;
    cancelAnimationFrame(zoomRafRef.current);
    if (stageCanvasRef.current) stageCanvasRef.current.style.transition = '';
    setTableZoom(tableZoomRef.current);
    setTablePan({ ...tablePanRef.current });
  };

  // Auto-open the right Reading & Notes folio once on wide desktops when all cards are revealed
  useEffect(() => {
    if (
      !isMobile &&
      viewportWidth >= 1320 &&
      currentSpread.id !== 'celtic-cross' &&
      placedCards.length > 0 &&
      unrevealedCount === 0 &&
      !folioAutoOpenedRef.current
    ) {
      folioAutoOpenedRef.current = true;
      setDesktopDrawerOpen(true);
    }
  }, [isMobile, viewportWidth, currentSpread.id, placedCards.length, unrevealedCount]);

  const deckAspect = getDeckAspectRatio(settings.deckSkinId, activeCustomDeck);
  const deckScale = Math.min(1, deckAspect / 0.6);

  // 4-Tier Balanced & Height-Aware Card Sizing (Height-Preserving Across Authentic Historical Deck Proportions!)
  const cardWidthPx = useMemo(() => {
    const count = currentSpread.isFreeform
      ? Math.max(placedCards.length, 3)
      : currentSpread.cardCount;
    const xlDesktop = viewport.width >= 1280;
    const estStageH = Math.max(460, viewport.height - 196);

    let base = 158;
    const scaleMult =
      settings.uiScale === 'compact' ? 0.94 : settings.uiScale === 'large' ? 1.05 : 1;
    const mobileHFactor =
      viewport.height < 720 ? Math.max(0.82, (viewport.height - 48) / 680) : 1;
    if (tier === 'compact-mobile') {
      if (currentSpread.id === 'celtic-cross') base = 44;
      else if (currentSpread.id === 'sacred-triangle') base = Math.round(112 * mobileHFactor * scaleMult);
      else if (count >= 5) base = Math.round(86 * mobileHFactor * scaleMult);
      else if (count >= 3) base = Math.round(98 * mobileHFactor * scaleMult);
      else base = Math.round(196 * mobileHFactor * scaleMult);
    } else if (tier === 'mobile') {
      if (currentSpread.id === 'celtic-cross') base = 48;
      else if (currentSpread.id === 'sacred-triangle') base = Math.round(126 * mobileHFactor * scaleMult);
      else if (count >= 6) base = Math.round(100 * mobileHFactor * scaleMult);
      else if (count >= 5) base = Math.round(96 * mobileHFactor * scaleMult);
      else if (count >= 3) base = Math.round(106 * mobileHFactor * scaleMult);
      else base = Math.round(218 * mobileHFactor * scaleMult);
    } else if (tier === 'tablet') {
      if (count >= 9) base = Math.max(82, Math.min(94, Math.round(estStageH * 0.132)));
      else if (count >= 5) base = 104;
      else if (count >= 3) base = 130;
      else base = 198;
    } else {
      if (count >= 9) {
        // Height-aware Celtic Cross scale: ~94px on 1440×900, ~112px on 1920×1080
        const heightFit = Math.round((estStageH * 0.235 - 12) * 0.6);
        base = Math.max(xlDesktop ? 92 : 86, Math.min(xlDesktop ? 112 : 100, heightFit));
      } else if (count >= 5) {
        base = xlDesktop ? 124 : 112;
      } else if (currentSpread.id === 'sacred-triangle') {
        base = xlDesktop ? 146 : 134;
      } else if (count >= 3) {
        base = xlDesktop ? 158 : 144;
      } else {
        base = xlDesktop ? 210 : 192;
      }
    }
    return Math.round(base * deckScale);
  }, [currentSpread, placedCards.length, tier, viewport.width, viewport.height, crossUnfolded, deckScale, settings.uiScale]);
  cardWidthPxRef.current = cardWidthPx;

  /** Compact Header Popover List (Zero Truncated Filler Lines — Crisp Schematic + Name + Count) */
  const compactSpreadPopover = (
    <div className="p-2">
      <div className="space-y-0.5">
        {allSpreads.map((s) => {
          const active = s.id === spreadId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => resetTable(s.id)}
              className="flex h-[44px] w-full items-center justify-between gap-2.5 rounded-[4px] px-2.5 text-left transition-colors"
              style={{
                backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                color: active ? 'var(--accent)' : 'var(--ink)',
              }}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div
                  className="flex h-7 w-8 shrink-0 items-center justify-center rounded-[3px]"
                  style={{
                    backgroundColor: active ? 'var(--surface)' : 'var(--surface-recessed)',
                    border: `1px solid ${active ? 'var(--accent-line)' : 'var(--line)'}`,
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  <SpreadSchematic spread={s} />
                </div>
                <span className="truncate font-serif-editorial text-[15px] font-medium">
                  {spreadName(s)}
                </span>
              </div>
              <span className="shrink-0 font-mono-tabular text-[11.5px]" style={{ color: 'var(--muted)' }}>
                {s.isFreeform ? '∞' : `${s.cardCount} ${t.studio.cardsUnit}`}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-1.5 border-t pt-1.5" style={{ borderColor: 'var(--line)' }}>
        <button
          type="button"
          onClick={() => {
            setSpreadPickerOrigin(null);
            setSpreadEditorOpen(true);
          }}
          className="flex h-[40px] w-full items-center gap-2 rounded-[4px] px-2.5 text-[13.5px] font-medium"
          style={{ color: 'var(--accent)' }}
        >
          <Plus className="h-4 w-4" strokeWidth={1.6} />
          {t.table.newSpread}
        </button>
      </div>
    </div>
  );

  /** Full Airy Spread Gallery Grid (For Centered Console Modal & Mobile BottomSheet — Zero Ugly Truncation) */
  const spreadListContent = (
    <div className="p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {allSpreads.map((s) => {
          const active = s.id === spreadId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => resetTable(s.id)}
              className="editorial-tile flex items-start gap-3 rounded-[5px] p-3 text-left transition-colors"
              style={{
                backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-recessed)',
                border: `1px solid ${active ? 'var(--accent-line)' : 'var(--line)'}`,
                color: active ? 'var(--accent)' : 'var(--ink)',
              }}
            >
              <div
                className="mt-0.5 flex h-9 w-10 shrink-0 items-center justify-center rounded-[4px]"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: `1px solid ${active ? 'var(--accent-line)' : 'var(--line)'}`,
                  color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                <SpreadSchematic spread={s} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate font-serif-editorial text-[15.5px] font-medium">
                    {spreadName(s)}
                  </span>
                  <span className="shrink-0 font-mono-tabular text-[11px]" style={{ color: 'var(--muted)' }}>
                    {s.isFreeform ? '∞' : `${s.cardCount} ${t.studio.cardsUnit}`}
                  </span>
                </div>
                <p
                  className="mt-1 line-clamp-2 text-[12px] leading-snug"
                  style={{ color: 'var(--muted)' }}
                >
                  {getLocalizedSpreadDesc(s, lang)}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-3.5 border-t pt-3" style={{ borderColor: 'var(--line)' }}>
        <button
          type="button"
          onClick={() => {
            setSpreadPickerOrigin(null);
            setSpreadEditorOpen(true);
          }}
          className="btn-secondary min-h-[40px] w-full text-[13.5px]"
          style={{ color: 'var(--accent)' }}
        >
          <Plus className="h-4 w-4" strokeWidth={1.6} />
          {t.table.newSpread}
        </button>
      </div>
    </div>
  );

  const folioContent = (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 items-center" style={{ borderBottom: '1px solid var(--line)' }}>
        <div className="grid flex-1 grid-cols-2">
          <button
            type="button"
            onClick={() => setFolioTab('structure')}
            className="h-12 text-[14px] font-medium"
            style={{
              color: folioTab === 'structure' ? 'var(--ink)' : 'var(--muted)',
              borderBottom:
                folioTab === 'structure' ? '2px solid var(--accent)' : '2px solid transparent',
            }}
          >
            {t.table.structureTab}
          </button>
          <button
            type="button"
            onClick={() => setFolioTab('notes')}
            className="h-12 text-[14px] font-medium"
            style={{
              color: folioTab === 'notes' ? 'var(--ink)' : 'var(--muted)',
              borderBottom:
                folioTab === 'notes' ? '2px solid var(--accent)' : '2px solid transparent',
            }}
          >
            {t.table.notesTab}
          </button>
        </div>
        {!isMobile && (
          <button
            type="button"
            onClick={() => setDesktopDrawerOpen(false)}
            aria-label={t.table.hidePanel}
            title={t.table.hidePanel}
            className="btn-icon mr-1.5 h-9 w-9"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        {folioTab === 'structure' ? (
          <div className="space-y-6">
            <div>
              <div className="mb-2.5 flex items-center justify-between text-[13px]" style={{ color: 'var(--muted)' }}>
                <span>{t.table.placedCards}</span>
                <span className="font-mono-tabular">
                  {placedCards.length}
                  {currentSpread.isFreeform ? '' : ` / ${currentSpread.cardCount}`}
                </span>
              </div>

              {placedCards.length === 0 ? (
                <p className="py-4 text-[14px]" style={{ color: 'var(--muted)' }}>
                  {t.table.noCardsYet}
                </p>
              ) : (
                <ul className="divide-y" style={{ borderColor: 'var(--line)' }}>
                  {placedCards.map((placed, idx) => {
                    const card = getTraditionCard(traditionId, placed.cardId);
                    const slot = slotMap.get(placed.slotId);
                    const label = placed.customLabel || slotTitle(slot, `#${idx + 1}`);
                    return (
                      <li
                        key={placed.slotId}
                        className="flex items-center justify-between gap-2 py-2.5"
                        style={{ borderColor: 'var(--line)' }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isMobile) setMobileSheetOpen(false);
                            handleCardClick(placed);
                          }}
                          className="min-w-0 flex-1 text-left"
                        >
                          <div className="text-[12px]" style={{ color: 'var(--muted)' }}>
                            {ROMAN_SLOT[idx] ?? idx + 1} · {label}
                          </div>
                          <div className="truncate font-serif-editorial text-[16px] font-medium">
                            {placed.isRevealed && card ? cardDisplayName(card) : t.table.unrevealed}
                            {placed.isRevealed && placed.isReversed && (
                              <span className="ml-2 font-sans text-[12px]" style={{ color: 'var(--muted)' }}>
                                {t.table.reversed}
                              </span>
                            )}
                          </div>
                        </button>

                        {(currentSpread.isFreeform || placed.isClarifier) && (
                          <button
                            type="button"
                            onClick={() =>
                              setPlacedCards((prev) =>
                                prev.filter((p) => p.slotId !== placed.slotId)
                              )
                            }
                            aria-label={t.inspector.removeCard}
                            className="btn-icon h-9 w-9"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {analysis.totalRevealed > 0 && (
              <div className="space-y-5 border-t pt-5" style={{ borderColor: 'var(--line)' }}>
                <dl className="grid grid-cols-3 gap-3 text-[13px]">
                  <div>
                    <dt style={{ color: 'var(--muted)' }}>{t.table.majorRatio}</dt>
                    <dd className="mt-0.5 font-mono-tabular text-[15px] font-medium">
                      {analysis.majorCount}/{analysis.totalRevealed}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ color: 'var(--muted)' }}>{t.table.reversedCount}</dt>
                    <dd className="mt-0.5 font-mono-tabular text-[15px] font-medium">
                      {analysis.reversedCount}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ color: 'var(--muted)' }}>{t.table.courtCount}</dt>
                    <dd className="mt-0.5 font-mono-tabular text-[15px] font-medium">
                      {analysis.courtCount}
                    </dd>
                  </div>
                </dl>

                <div className="space-y-2.5">
                  {(['fire', 'water', 'air', 'earth'] as ElementType[])
                    .filter((el) => analysis.elements[el] > 0)
                    .map((el) => {
                      const meta = ELEMENT_META[el];
                      const count = analysis.elements[el];
                      const pct = Math.round((count / analysis.totalRevealed) * 100);
                      return (
                        <div key={el} className="space-y-1">
                          <div className="flex items-center justify-between text-[13px]">
                            <span className="inline-flex items-center gap-1.5">
                              <ElementGlyph element={el} size={12} />
                              <span>{t.elements[el]}</span>
                            </span>
                            <span className="font-mono-tabular" style={{ color: 'var(--muted)' }}>
                              {count} · {pct}%
                            </span>
                          </div>
                          <div
                            className="h-[3px] w-full overflow-hidden rounded-full"
                            style={{ backgroundColor: 'var(--line)' }}
                          >
                            <div
                              className="h-full transition-all duration-300"
                              style={{ width: `${pct}%`, backgroundColor: meta.pigment }}
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>

                {analysis.dignities.length > 0 && (
                  <div className="border-t pt-4" style={{ borderColor: 'var(--line)' }}>
                    <button
                      type="button"
                      onClick={() => setShowDignities((v) => !v)}
                      className="flex min-h-[36px] w-full items-center justify-between text-[13px] font-medium"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <span>{t.table.dignitiesTitle}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${showDignities ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {showDignities && (
                      <ul className="mt-2 space-y-2 text-[13px]">
                        {analysis.dignities.map((d, i) => (
                          <li key={i} className="flex items-baseline justify-between gap-2">
                            <span className="truncate">
                              {cardDisplayName(d.leftCard)} ↔ {cardDisplayName(d.rightCard)}
                            </span>
                            <span
                              className="shrink-0 text-[12px]"
                              style={{
                                color:
                                  d.relation === 'weakening'
                                    ? '#c4755f'
                                    : d.relation === 'friendly' || d.relation === 'same'
                                    ? 'var(--accent)'
                                    : 'var(--muted)',
                              }}
                            >
                              {t.dignities[d.relation]}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {isMobile && (
              <div>
                <label className="block text-[13px]" style={{ color: 'var(--muted)' }}>
                  {t.table.inquiryLabel}
                </label>
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder={t.table.questionPlaceholder}
                  className="mt-1.5 h-11 w-full rounded-[4px] px-3 text-[15px]"
                  style={{
                    backgroundColor: 'var(--surface-recessed)',
                    color: 'var(--ink)',
                    border: '1px solid var(--line-strong)',
                  }}
                />
              </div>
            )}

            <div>
              <label className="block text-[13px]" style={{ color: 'var(--muted)' }}>
                {t.table.querentLabel}
              </label>
              <input
                type="text"
                value={querent}
                onChange={(e) => setQuerent(e.target.value)}
                placeholder={t.table.querentPlaceholder}
                className="mt-1.5 h-11 w-full rounded-[4px] px-3 text-[14px]"
                style={{
                  backgroundColor: 'var(--surface-recessed)',
                  color: 'var(--ink)',
                  border: '1px solid var(--line-strong)',
                }}
              />
            </div>

            <div>
              <label className="block text-[13px]" style={{ color: 'var(--muted)' }}>
                {t.table.notesLabel}
              </label>
              <textarea
                rows={6}
                value={interpretation}
                onChange={(e) => setInterpretation(e.target.value)}
                placeholder={t.table.notesPlaceholder}
                className="mt-1.5 w-full resize-y rounded-[4px] p-3 text-[15px] leading-relaxed"
                style={{
                  backgroundColor: 'var(--surface-recessed)',
                  color: 'var(--ink)',
                  border: '1px solid var(--line-strong)',
                }}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {t.table.tags.map((tag) => {
                const active = tags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() =>
                      setTags((prev) =>
                        prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag]
                      )
                    }
                    className="touch-chip"
                    style={{
                      backgroundColor: active ? 'var(--accent-soft)' : 'var(--surface-recessed)',
                      color: active ? 'var(--accent)' : 'var(--muted)',
                      border: `1px solid ${active ? 'var(--accent-line)' : 'var(--line)'}`,
                    }}
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
              <button
                type="button"
                disabled={placedCards.length === 0}
                onClick={handleSaveToJournal}
                className="btn-primary w-full"
              >
                <Save className="h-4 w-4" />
                {activeRecordId ? t.table.updateRecord : t.table.saveRecord}
              </button>
              <button
                type="button"
                disabled={analysis.totalRevealed === 0}
                onClick={handleCopyForAi}
                className="btn-secondary w-full text-[13px]"
              >
                {copiedAi ? <Check className="h-4 w-4" /> : <IconAiPrompt size={16} />}
                {copiedAi ? t.table.copied : t.table.copyForAi}
              </button>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={analysis.totalRevealed === 0 || exportingPng}
                  onClick={handleExportPng}
                  className="btn-secondary px-2 text-[13px]"
                >
                  <Download className="h-4 w-4" />
                  {exportingPng ? t.table.exporting : t.table.exportPng}
                </button>
                <button
                  type="button"
                  disabled={placedCards.length === 0}
                  onClick={handleCopyMarkdown}
                  className="btn-secondary px-2 text-[13px]"
                >
                  {copiedMd ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copiedMd ? t.table.copied : t.table.copyMd}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  /** Architectural Engraved Card Slot Registration Plate */
  const renderWireframeSlot = (slot: SpreadSlot) => {
    const isOccupied = placedCards.some((p) => p.slotId === slot.id);
    const isLandingTarget = inFlightSlotIds.has(slot.id);
    if (isOccupied && !isLandingTarget) return null;
    const isNext = nextEmptySlot?.id === slot.id;
    const tf = resolveResponsiveSlotTransform(currentSpread.id, slot, viewport, crossUnfolded);
    const isCrossing = tf.rotation === 90;
    const cc1Filled = placedCards.some((p) => p.slotId === 'cc-1');
    const z = isCrossing && !cc1Filled ? 1 : (slot.zIndex ?? 2) + (isNext ? 3 : 0);

    return (
      <button
        key={slot.id}
        type="button"
        data-spread-slot-id={slot.id}
        data-slot-width={cardWidthPx}
        data-slot-rotation={tf.rotation}
        onClick={() => {
          if (mode === 'physical') {
            setPickerTargetSlot({ slotId: slot.id, label: slotTitle(slot) });
          } else if (ritualPhase === 'fanning' && fanCandidates[0]) {
            placeRitualCard(fanCandidates[0]);
          }
        }}
        style={{
          left: `${tf.x}%`,
          top: `${tf.y}%`,
          width: `${cardWidthPx}px`,
          aspectRatio: String(deckAspect),
          zIndex: z,
          transform: `translate(-50%, -50%) rotate(${tf.rotation}deg)`,
          borderColor: isNext ? 'var(--accent)' : 'var(--line)',
          backgroundColor: isCrossing
            ? isNext
              ? 'var(--accent-soft)'
              : 'transparent'
            : isNext
            ? 'var(--accent-soft)'
            : skinMeta.isDark
            ? 'rgba(0,0,0,0.18)'
            : 'rgba(0,0,0,0.03)',
          transition: 'left 340ms var(--ease-enter), top 340ms var(--ease-enter), transform 340ms var(--ease-enter)',
        }}
        className="slot-registration absolute flex flex-col items-center justify-center p-1.5 text-center"
      >
        {!(isCrossing && !cc1Filled) && (
          <div
            className="flex flex-col items-center"
            style={isCrossing ? { transform: 'rotate(-90deg)' } : undefined}
          >
            <span
              className="font-serif-editorial text-[14px] font-semibold tracking-wider"
              style={{ color: isNext ? 'var(--accent)' : 'var(--muted)' }}
            >
              {ROMAN_SLOT[slot.order - 1] ?? slot.order}
            </span>
            <span
              className="mt-0.5 line-clamp-2 text-[12px] font-medium leading-tight"
              style={{ color: isNext ? 'var(--ink)' : 'var(--muted)' }}
            >
              {slotTitle(slot)}
            </span>
          </div>
        )}
      </button>
    );
  };

  const renderPlacedCard = (placed: PlacedCard) => {
    const card = getTraditionCard(traditionId, placed.cardId);
    const slot = slotMap.get(placed.slotId);
    const label = placed.customLabel || slotTitle(slot);
    if (!card) return null;

    const draggable = canDragCard(placed);
    const tf =
      slot && !draggable
        ? resolveResponsiveSlotTransform(currentSpread.id, slot, viewport, crossUnfolded)
        : { x: placed.x, y: placed.y, rotation: placed.rotation || 0 };

    // On Celtic Cross, when crossed, lift cc-2 slightly higher zIndex; when unfolded, give clean equal zIndex
    const zIndex =
      placed.slotId === 'cc-2' && !crossUnfolded
        ? 12
        : placed.slotId === 'cc-1'
        ? 8
        : placed.zIndex + 5;

    const isCelticStaffSideLabel =
      !isMobile && currentSpread.id === 'celtic-cross' && (slot?.order ?? 0) >= 7;
    const isCelticBaseCrossedTopLabel =
      currentSpread.id === 'celtic-cross' && placed.slotId === 'cc-1' && !crossUnfolded;

    const captionContent = placed.isRevealed ? (
      <>
        {isCelticStaffSideLabel && label && (
          <span className="mr-1.5 text-[11px]" style={{ color: 'var(--muted)' }}>
            {slot ? `${ROMAN_SLOT[slot.order - 1]} ` : ''}
            {label} ·
          </span>
        )}
        {!isMobile && !isCelticStaffSideLabel && !isCelticBaseCrossedTopLabel && currentSpread.cardCount <= 6 && label && (
          <span
            className="block text-[10.5px] font-normal leading-tight"
            style={{ color: 'var(--muted)' }}
          >
            {label}
          </span>
        )}
        {isCelticBaseCrossedTopLabel && slot && (
          <span className="mr-1 text-[10.5px]" style={{ color: 'var(--muted)' }}>
            {ROMAN_SLOT[slot.order - 1]} ·
          </span>
        )}
        <span className="font-medium">{cardDisplayName(card)}</span>
        {placed.isReversed && (
          <span className="ml-1 text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
            · {t.table.reversedShort}
          </span>
        )}
      </>
    ) : (
      <span className="font-medium">
        {(isCelticStaffSideLabel || isCelticBaseCrossedTopLabel) && slot
          ? `${ROMAN_SLOT[slot.order - 1]} · `
          : ''}
        {label}
      </span>
    );

    const isFlyingIn = inFlightSlotIds.has(placed.slotId);
    const arrivedByFlight = arrivedByFlightRef.current.has(placed.slotId);

    return (
      <div
        key={placed.slotId}
        data-card-interactive="true"
        onPointerDown={(e) => startCardDrag(e, placed)}
        onPointerMove={moveCardDrag}
        onPointerUp={endCardDrag}
        onPointerCancel={endCardDrag}
        style={{
          left: `${tf.x}%`,
          top: `${tf.y}%`,
          zIndex,
          opacity: isFlyingIn ? 0 : 1,
          pointerEvents: isFlyingIn ? 'none' : undefined,
          transform: `translate(-50%, -50%) rotate(${
            tf.rotation + (tf.rotation === 0 ? placed.microTilt || 0 : 0)
          }deg)`,
          transition: draggable
            ? undefined
            : 'left 360ms var(--ease-enter), top 360ms var(--ease-enter), transform 360ms var(--ease-enter)',
          touchAction: draggable ? 'none' : 'auto',
        }}
        className={`absolute ${draggable ? 'cursor-grab active:cursor-grabbing' : ''}`}
      >
        <motion.div
          initial={
            settings.reducedMotion || arrivedByFlight
              ? false
              : { opacity: 0, scale: 0.9, y: 26, rotateX: 15, transformPerspective: 1100 }
          }
          animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0, transformPerspective: 1100 }}
          transition={{ duration: 0.42, ease: EASE_ENTER }}
          whileTap={settings.reducedMotion ? undefined : { scale: 0.975 }}
          className="relative flex flex-col items-center"
        >
          {isCelticBaseCrossedTopLabel && (
            <button
              type="button"
              onClick={() => handleCardClick(placed)}
              className={`mb-1 w-max cursor-pointer rounded-[3px] text-center whitespace-normal break-words [text-wrap:balance] line-clamp-2 ${
                isMobile && currentSpread.cardCount >= 9
                  ? 'max-w-[72px] px-1.5 py-0.5 text-[9.5px] leading-[1.15]'
                  : 'max-w-[126px] px-2 py-0.5 text-[10.5px] leading-[1.2]'
              }`}
              style={{
                backgroundColor: 'var(--chrome-bg)',
                border: '1px solid var(--line)',
                color: placed.isRevealed ? 'var(--ink)' : 'var(--muted)',
              }}
            >
              {captionContent}
            </button>
          )}
          <div style={{ width: `${cardWidthPx}px` }}>
            <TarotCardView
              card={card}
              isRevealed={placed.isRevealed}
              isReversed={placed.isReversed}
              deckSkinId={settings.deckSkinId}
              customDeck={activeCustomDeck}
              backStyle={settings.cardBackStyle}
              imageQuality={cardWidthPx <= 135 ? 'thumb' : 'full'}
              onClick={() => handleCardClick(placed)}
              ariaLabel={
                placed.isRevealed
                  ? `${label}: ${cardDisplayName(card)}`
                  : `${label}: ${t.table.tapToFlip}`
              }
            />
          </div>
          {tf.rotation !== 90 && !isCelticBaseCrossedTopLabel && (
            <div
              className={
                isCelticStaffSideLabel
                  ? 'pointer-events-none absolute right-[calc(100%+10px)] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-[3px] px-2 py-1 text-right text-[11.5px] leading-tight'
                  : `mt-1.5 rounded-[3px] text-center whitespace-normal break-words [text-wrap:balance] line-clamp-2 ${
                      isMobile && currentSpread.cardCount >= 9
                        ? 'w-max max-w-[72px] px-1.5 py-0.5 text-[9.5px] leading-[1.15]'
                        : currentSpread.cardCount >= 9
                        ? 'w-max max-w-[116px] px-2 py-0.5 text-[11px] leading-[1.2] sm:max-w-[148px]'
                        : isMobile
                        ? `${
                            currentSpread.cardCount <= 1 ? 'max-w-[190px]' : 'max-w-[108px]'
                          } w-max px-2 py-0.5 text-[10.5px] leading-[1.22]`
                        : 'w-max max-w-[184px] px-2.5 py-1 text-[12.5px] leading-[1.24]'
                    }`
              }
              style={{
                backgroundColor: 'var(--chrome-bg)',
                border: '1px solid var(--line)',
                color: placed.isRevealed ? 'var(--ink)' : 'var(--muted)',
              }}
            >
              {captionContent}
            </div>
          )}
        </motion.div>
      </div>
    );
  };

  /**
   * Centered Single-Card Focus Stage (Zero Right-Edge Clipping at ALL Narrow Widths).
   * Supports touch/pointer horizontal swipe, flank Prev/Next buttons, mouse wheel,
   * keyboard Left/Right arrows, and direct Roman numeral slot jumping.
   */
  const renderMobileCarousel = () => {
    const safeIdx = Math.max(0, Math.min(focusIndex, placedCards.length - 1));
    const placed = placedCards[safeIdx];
    if (!placed) return null;
    const card = getTraditionCard(traditionId, placed.cardId);
    if (!card) return null;
    const slot = slotMap.get(placed.slotId);
    const label = placed.customLabel || slotTitle(slot, `#${safeIdx + 1}`);

    const goPrev = () => {
      if (safeIdx <= 0) return;
      setFocusDir(-1);
      setFocusIndex(safeIdx - 1);
    };
    const goNext = () => {
      if (safeIdx >= placedCards.length - 1) return;
      setFocusDir(1);
      setFocusIndex(safeIdx + 1);
    };

    return (
      <div
        className="relative z-10 flex h-full w-full flex-col items-center justify-between overflow-hidden px-3 py-4"
        onPointerDown={(e) => {
          focusSwipeRef.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          const start = focusSwipeRef.current;
          focusSwipeRef.current = null;
          if (!start) return;
          const dx = e.clientX - start.x;
          const dy = e.clientY - start.y;
          if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            if (dx < 0) goNext();
            else goPrev();
          }
        }}
        onWheel={(e) => {
          if (placedCards.length <= 1) return;
          const now = performance.now();
          if (now - focusWheelTsRef.current < 260) return;
          const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
          if (Math.abs(delta) > 18) {
            focusWheelTsRef.current = now;
            if (delta > 0) goNext();
            else goPrev();
          }
        }}
      >
        {/* Top Slot Engraved Heading */}
        <div className="shrink-0 px-4 text-center">
          <div className="font-engraved-label" style={{ color: 'var(--accent)' }}>
            {ROMAN_SLOT[safeIdx] ?? safeIdx + 1} / {ROMAN_SLOT[placedCards.length - 1] ?? placedCards.length} · {label}
          </div>
        </div>

        {/* Center Single-Card Stage with Flank Navigation Arrows */}
        <div className="relative flex min-h-0 w-full flex-1 items-center justify-center gap-2 sm:gap-5">
          <button
            type="button"
            disabled={safeIdx <= 0}
            onClick={goPrev}
            aria-label={t.table.prevCard}
            className="btn-secondary flex h-11 w-11 shrink-0 items-center justify-center rounded-full p-0"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex min-w-0 flex-1 flex-col items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={placed.slotId}
                initial={settings.reducedMotion ? false : { opacity: 0, x: focusDir * 32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={settings.reducedMotion ? undefined : { opacity: 0, x: focusDir * -32 }}
                transition={{ duration: 0.22, ease: EASE_ENTER }}
                className="flex flex-col items-center text-center"
              >
                <div
                  style={{
                    width: `min(${Math.round(220 * deckScale)}px, 54vw, ${(31 * deckScale).toFixed(1)}dvh)`,
                  }}
                >
                  <TarotCardView
                    card={card}
                    isRevealed={placed.isRevealed}
                    isReversed={placed.isReversed}
                    deckSkinId={settings.deckSkinId}
                    customDeck={activeCustomDeck}
                    backStyle={settings.cardBackStyle}
                    onClick={() => handleCardClick(placed)}
                  />
                </div>

                <div className="mt-3.5 min-h-[64px] max-w-[290px] px-2">
                  {placed.isRevealed ? (
                    <div className="font-serif-editorial text-2xl font-medium leading-tight">
                      {cardDisplayName(card)}
                      {placed.isReversed && (
                        <span className="ml-2 font-sans text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
                          {t.table.reversed}
                        </span>
                      )}
                    </div>
                  ) : (
                    <p className="text-[13px]" style={{ color: 'var(--muted)' }}>
                      {t.table.tapToFlip}
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            disabled={safeIdx >= placedCards.length - 1}
            onClick={goNext}
            aria-label={t.table.nextCard}
            className="btn-secondary flex h-11 w-11 shrink-0 items-center justify-center rounded-full p-0"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Direct Roman Slot Jump Strip */}
        {placedCards.length > 1 && (
          <div className="flex max-w-full shrink-0 flex-wrap items-center justify-center gap-1.5 px-2 pt-1">
            {placedCards.map((p, i) => {
              const active = i === safeIdx;
              return (
                <button
                  key={p.slotId}
                  type="button"
                  onClick={() => {
                    setFocusDir(i >= safeIdx ? 1 : -1);
                    setFocusIndex(i);
                  }}
                  aria-label={`${i + 1}`}
                  className="flex h-8 min-w-[32px] items-center justify-center rounded-[3px] px-2 font-serif-editorial text-[13px] font-medium transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--chrome-bg)',
                    color: active ? 'var(--accent)' : 'var(--muted)',
                    border: `1px solid ${active ? 'var(--accent-line)' : 'var(--line)'}`,
                  }}
                >
                  {ROMAN_SLOT[i] ?? i + 1}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className="relative flex h-full w-full overflow-hidden"
      onPointerMove={(e) => recordHumanInteraction(e.clientX, e.clientY, 1)}
    >
      {/* Vertical Viewport Rail: Conditional Collector Tin Drawer + Sliding Reading Table Below */}
      <div className="relative min-w-0 flex-1 overflow-hidden">
        <AnimatePresence>
          {shelfOpen && (
            <motion.div
              key="tradition-shelf-drawer"
              initial={{ y: '-100%' }}
              animate={{ y: '0%' }}
              exit={{ y: '-100%' }}
              transition={{ duration: settings.reducedMotion ? 0.01 : 0.54, ease: EASE_ENTER }}
              className="absolute inset-0 z-30 overflow-hidden"
            >
              <Suspense fallback={null}>
                <TraditionShelf
                  open={shelfOpen}
                  isMobile={isMobile}
                  language={lang}
                  skin={settings.skin}
                  activeTraditionId={traditionId}
                  activeDeckSkinId={settings.deckSkinId}
                  soundEnabled={settings.soundEnabled}
                  reducedMotion={settings.reducedMotion}
                  onConfirmTradition={async (nextTraditionId, nextDeckSkinId) => {
                    await onChangeTradition(nextTraditionId, nextDeckSkinId);
                    setShelfOpen(false);
                  }}
                  onClose={() => setShelfOpen(false)}
                />
              </Suspense>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Reading Table UI — Smoothly Glides Downward Together With The Resting Deck */}
        <motion.div
          initial={false}
          animate={{ y: shelfOpen ? '100%' : '0%' }}
          transition={{ duration: settings.reducedMotion ? 0.01 : 0.6, ease: EASE_ENTER }}
          className="relative flex h-full w-full min-w-0 flex-col overflow-hidden"
          style={{
            backgroundColor: 'var(--table-ground)',
            pointerEvents: shelfOpen ? 'none' : 'auto',
          }}
        >
        {/* Active Reading Contextual Toolbar (Hidden on Resting Start Screen for Zero SaaS Double-Bar Feel!) */}
        {!isRestingDesk && (
          <header
            className="relative z-30 flex shrink-0 items-center justify-between gap-2 px-3 sm:px-6"
            style={{
              paddingTop: isMobile ? 'max(6px, env(safe-area-inset-top))' : '9px',
              paddingBottom: isMobile ? '6px' : '9px',
              borderBottom: '1px solid var(--line)',
              backgroundColor: 'var(--chrome-bg)',
            }}
          >
            <div className="relative flex min-w-0 flex-1 items-center gap-1.5 sm:flex-initial sm:gap-2">
              <button
                type="button"
                onClick={() =>
                  setSpreadPickerOrigin((curr) => (curr === 'header' ? null : 'header'))
                }
                className="flex min-h-[34px] min-w-0 items-center gap-2 rounded-[4px] px-2 text-[14.5px] font-medium transition-colors sm:min-h-[38px] sm:px-2.5 sm:text-[15px]"
                style={{
                  backgroundColor: spreadPickerOrigin === 'header' ? 'var(--accent-soft)' : 'transparent',
                  color: 'var(--ink)',
                }}
              >
                <span style={{ color: 'var(--accent)' }}>
                  <SpreadSchematic spread={currentSpread} />
                </span>
                <span className="truncate font-serif-editorial text-[16.5px] font-semibold tracking-wide">
                  {spreadName(currentSpread)}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 opacity-60 transition-transform duration-150 ${
                    spreadPickerOrigin === 'header' ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.6}
                />
              </button>

              {mode === 'physical' && (
                <span
                  className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-[3px] px-2 text-[11.5px] font-medium"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                    border: '1px solid var(--accent-line)',
                  }}
                >
                  <IconPhysicalDeck size={13} />
                  {t.table.physicalModeTag}
                </span>
              )}

              {!isMobile && spreadPickerOrigin === 'header' && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setSpreadPickerOrigin(null)} />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.16, ease: EASE_ENTER }}
                    style={{
                      transformOrigin: 'top left',
                      backgroundColor: 'var(--surface)',
                      border: '1px solid var(--line-strong)',
                      boxShadow: 'inset 0 1px 0 var(--top-light), var(--card-shadow-lift)',
                    }}
                    className="absolute left-0 top-12 z-40 w-[272px] overflow-hidden rounded-[7px]"
                  >
                    {compactSpreadPopover}
                  </motion.div>
                </>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {toast && (
                <span className="mr-1 text-[12px] font-medium" style={{ color: 'var(--ink-secondary)' }}>
                  {toast}
                </span>
              )}

              {/* Desktop Celtic Cross Unfold I & II Control */}
              {!isMobile && showCrossUnfoldToggle && (
                <button
                  type="button"
                  onClick={() => setCrossUnfolded((u) => !u)}
                  className="btn-secondary h-[36px] min-h-[36px] gap-1.5 px-3 text-[13px]"
                  style={
                    crossUnfolded
                      ? { borderColor: 'var(--accent-line)', color: 'var(--accent)' }
                      : undefined
                  }
                >
                  {crossUnfolded ? (
                    <Layers className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                  ) : (
                    <Columns2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                  )}
                  {crossUnfolded ? t.table.foldCross : t.table.unfoldCross}
                </button>
              )}

              {!isMobile && unrevealedCount > 0 && (
                <button
                  type="button"
                  onClick={handleRevealAll}
                  className="btn-primary h-[36px] min-h-[36px] gap-1.5 px-3.5 text-[13px]"
                >
                  <Eye className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                  {t.table.revealAll}
                </button>
              )}

              {!isMobile && placedCards.length > 0 && (
                <button
                  type="button"
                  onClick={handleAddClarifier}
                  className="btn-secondary h-[36px] min-h-[36px] gap-1.5 px-3 text-[13px]"
                >
                  <Plus className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                  {t.table.clarifier}
                </button>
              )}

              {!isMobile && analysis.totalRevealed > 0 && (
                <button
                  type="button"
                  onClick={handleCopyForAi}
                  title={t.table.copyForAi}
                  className="btn-secondary h-[36px] min-h-[36px] gap-1.5 px-3 text-[13px]"
                  style={
                    copiedAi
                      ? { borderColor: 'var(--accent-line)', color: 'var(--accent)' }
                      : undefined
                  }
                >
                  {copiedAi ? (
                    <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
                  ) : (
                    <IconAiPrompt size={15} />
                  )}
                  {copiedAi ? t.table.copied : t.table.copyForAi}
                </button>
              )}

              {/* First-Class Direct Save Action on Desktop Top Bar */}
              {!isMobile && placedCards.length > 0 && (
                <button
                  type="button"
                  onClick={handleSaveToJournal}
                  className={`${
                    !isSavedCurrent && unrevealedCount === 0 ? 'btn-primary' : 'btn-secondary'
                  } h-[36px] min-h-[36px] gap-1.5 px-3.5 text-[13px]`}
                  style={
                    isSavedCurrent
                      ? { borderColor: 'var(--accent-line)', color: 'var(--accent)' }
                      : undefined
                  }
                >
                  {isSavedCurrent ? (
                    <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
                  ) : (
                    <Save className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                  )}
                  {isSavedCurrent ? t.table.savedShort : t.table.saveShort}
                </button>
              )}

              {/* Self-Explanatory Labeled Folio Button (Never an Unlabeled Mystery Icon!) */}
              {!isMobile && (
                <button
                  type="button"
                  onClick={() => setDesktopDrawerOpen((o) => !o)}
                  aria-expanded={desktopDrawerOpen}
                  className="btn-secondary h-[36px] min-h-[36px] gap-1.5 px-3 text-[13px]"
                  style={
                    desktopDrawerOpen
                      ? { borderColor: 'var(--accent-line)', color: 'var(--accent)' }
                      : undefined
                  }
                >
                  <IconFolioPanel size={15} />
                  <span>{t.table.folioButton}</span>
                </button>
              )}

              {!isMobile && placedCards.length > 0 && (
                <div
                  aria-hidden="true"
                  className="mx-0.5 h-4 w-[1px] opacity-65"
                  style={{ backgroundColor: 'var(--line-strong)' }}
                />
              )}

              <button
                type="button"
                onClick={() => resetTable(undefined, 'ritual')}
                className="btn-secondary h-[34px] min-h-[34px] gap-1.5 px-2.5 text-[12.5px] sm:h-[36px] sm:min-h-[36px] sm:px-3 sm:text-[13px]"
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                <span>{t.table.reset}</span>
              </button>
            </div>
          </header>
        )}

        {/* Center Reading Stage Wrapper — All 4 Mitered Brass Corners Frame Symmetrically! */}
        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
          {/* Welcoming Ambient Card-Gallery Backdrop — Smoothly Dissolves Once Shuffling/Drawing Begins */}
          <AnimatePresence>
            {showAmbientWall && (
              <AmbientDeckBackdrop
                key={`ambient-welcome-wall-${traditionId}`}
                traditionId={traditionId}
                deckSkinId={settings.deckSkinId}
                customDeck={activeCustomDeck}
                isDark={skinMeta.isDark}
                isMobile={isMobile}
                isActive={isVisible}
              />
            )}
          </AnimatePresence>

          <TableClothCanvas skin={settings.skin} enabled={settings.showTableTexture} />

          {/* Prominent Auto-Wrapping In-Cloth Question Header with Expand Modal Trigger */}
          {!isRestingDesk && !entropyOverlayOpen && (
            <div
              className={`relative z-20 flex shrink-0 justify-center ${
                isMobileCelticSplit
                  ? 'px-5 pb-0.5 pt-[16px]'
                  : 'px-5 pb-1.5 pt-5 sm:px-10 sm:pb-2 sm:pt-7'
              }`}
            >
              <div
                className="flex w-full max-w-[560px] items-center gap-2 border-b pb-1 transition-colors"
                style={{
                  borderColor: question ? 'var(--accent-line)' : 'var(--line-strong)',
                }}
              >
                <span aria-hidden="true" className="h-7 w-7 shrink-0" />
                <textarea
                  ref={inlineQuestionRef}
                  rows={1}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      if (question.trim()) {
                        setQuestionModalOpen(true);
                      } else {
                        e.currentTarget.blur();
                      }
                    }
                  }}
                  placeholder={t.table.questionPlaceholder}
                  aria-label={t.table.inquiryHeading}
                  className={`w-full resize-none overflow-y-auto bg-transparent text-center font-serif-editorial leading-[1.45] outline-none placeholder:opacity-55 ${
                    isMobileCelticSplit ? 'text-[15px]' : 'text-[16px] sm:text-[18px]'
                  }`}
                  style={{ color: 'var(--ink)' }}
                />
                <button
                  type="button"
                  onClick={() => setQuestionModalOpen(true)}
                  aria-label={t.table.expandQuestion}
                  title={t.table.expandQuestion}
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] transition-all ${
                    questionOverflows ? 'opacity-100' : 'opacity-45 hover:opacity-100'
                  }`}
                  style={
                    questionOverflows
                      ? {
                          color: 'var(--accent)',
                          backgroundColor: 'var(--accent-soft)',
                          border: '1px solid var(--accent-line)',
                        }
                      : {
                          color: 'var(--muted)',
                          border: '1px solid transparent',
                        }
                  }
                >
                  <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.7} />
                </button>
              </div>
            </div>
          )}

          {/* Mobile Celtic Cross Persistent View Switcher (全景 | I–VI | VII–X + Unfold Toggle) */}
          {isMobileCelticSplit && (mode === 'physical' || ritualPhase !== 'idle') && mobileViewStyle !== 'carousel' && (
            <div className="relative z-20 mb-1 flex shrink-0 flex-wrap items-center justify-center gap-1.5 px-3 pt-1">
              <div className="segmented-track relative">
                {(
                  [
                    { id: 'all', label: t.table.celticOverview },
                    { id: 'cross', label: 'I–VI', count: `${currentSpread.slots.slice(0, 6).filter((s) => placedCards.some((p) => p.slotId === s.id)).length}/6` },
                    { id: 'staff', label: 'VII–X', count: `${currentSpread.slots.slice(6, 10).filter((s) => placedCards.some((p) => p.slotId === s.id)).length}/4` },
                  ] as const
                ).map((tab) => {
                  const active = celticZone === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setCelticZone(tab.id);
                        resetTableView();
                      }}
                      className="relative z-10 flex h-[28px] items-center gap-1 px-2.5 text-[11.5px] font-medium transition-colors"
                      style={{ color: active ? 'var(--ink)' : 'var(--muted)' }}
                    >
                      {active && (
                        <motion.span
                          layoutId="celtic-zone-thumb"
                          transition={{ duration: 0.2, ease: EASE_ENTER }}
                          className="segmented-thumb absolute inset-0 -z-10 rounded-[3px]"
                        />
                      )}
                      <span>{tab.label}</span>
                      {'count' in tab && tab.count && (
                        <span
                          className="font-mono-tabular text-[10px]"
                          style={{ color: active ? 'var(--accent)' : 'var(--muted)' }}
                        >
                          {tab.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {celticZone !== 'staff' && (
                <button
                  type="button"
                  onClick={() => setCrossUnfolded((u) => !u)}
                  className="btn-secondary h-[36px] min-h-[36px] gap-1 px-2.5 text-[11.5px]"
                  style={
                    crossUnfolded
                      ? { borderColor: 'var(--accent-line)', color: 'var(--accent)' }
                      : undefined
                  }
                >
                  {crossUnfolded ? (
                    <Layers className="h-3.5 w-3.5" strokeWidth={1.6} />
                  ) : (
                    <Columns2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                  )}
                  <span>{crossUnfolded ? t.table.foldCross : t.table.unfoldCross}</span>
                </button>
              )}
            </div>
          )}

          {isMobile && mobileViewStyle === 'carousel' && placedCards.length > 0 ? (
            <div className="relative z-10 min-h-0 flex-1 overflow-hidden">{renderMobileCarousel()}</div>
          ) : isMobileCelticTwoZone && (mode === 'physical' || ritualPhase !== 'idle') ? (
            /* Height-Adaptive & Pinch-Zoomable Mobile Celtic Cross Sub-Views (I–VI & VII–X) */
            (() => {
              const slotById = (id: string) => currentSpread.slots.find((s) => s.id === id);

              const renderCelticSlotCell = (
                slot: SpreadSlot | undefined,
                widthPx: number,
                compactLabel = true,
                topLabel = false
              ) => {
                if (!slot) return null;
                const placed = placedCards.find((p) => p.slotId === slot.id);
                const card = placed ? getTraditionCard(traditionId, placed.cardId) : null;
                const isNext = nextEmptySlot?.id === slot.id;
                const caption = placed && card && placed.isRevealed
                  ? `${topLabel ? `${ROMAN_SLOT[slot.order - 1]} · ` : ''}${cardDisplayName(card)}${placed.isReversed ? ` · ${t.table.reversedShort}` : ''}`
                  : `${ROMAN_SLOT[slot.order - 1]} ${slotTitle(slot)}`;

                const captionPill = (
                  <div
                    className={`${
                      topLabel ? 'mb-1' : 'mt-1'
                    } w-max rounded-[3px] px-1.5 py-0.5 text-center font-medium leading-[1.2] whitespace-normal break-words [text-wrap:balance] line-clamp-2 ${
                      compactLabel ? 'max-w-[96px] text-[10px]' : 'max-w-[128px] text-[11px]'
                    }`}
                    style={{
                      backgroundColor: 'var(--chrome-bg)',
                      border: '1px solid var(--line)',
                      color: placed?.isRevealed ? 'var(--ink)' : 'var(--muted)',
                    }}
                  >
                    {caption}
                  </div>
                );

                const isSlotInFlight = inFlightSlotIds.has(slot.id);
                if (placed && card && !isSlotInFlight) {
                  return (
                    <div
                      data-card-interactive="true"
                      data-spread-slot-id={slot.id}
                      data-slot-width={widthPx}
                      data-slot-rotation={0}
                      className="flex flex-col items-center"
                    >
                      {topLabel && (
                        <button
                          type="button"
                          onClick={() => handleCardClick(placed)}
                          className="cursor-pointer"
                        >
                          {captionPill}
                        </button>
                      )}
                      <div style={{ width: `${widthPx}px` }}>
                        <TarotCardView
                          card={card}
                          isRevealed={placed.isRevealed}
                          isReversed={placed.isReversed}
                          deckSkinId={settings.deckSkinId}
                          customDeck={activeCustomDeck}
                          backStyle={settings.cardBackStyle}
                          imageQuality="thumb"
                          onClick={() => handleCardClick(placed)}
                        />
                      </div>
                      {!topLabel && captionPill}
                    </div>
                  );
                }

                return (
                  <button
                    type="button"
                    data-spread-slot-id={slot.id}
                    data-slot-width={widthPx}
                    data-slot-rotation={0}
                    onClick={() => {
                      if (mode === 'physical') {
                        setPickerTargetSlot({ slotId: slot.id, label: slotTitle(slot) });
                      } else if (ritualPhase === 'fanning' && fanCandidates[0]) {
                        placeRitualCard(fanCandidates[0]);
                      }
                    }}
                    style={{
                      width: `${widthPx}px`,
                      aspectRatio: String(deckAspect),
                      borderColor: isNext ? 'var(--accent)' : 'var(--line)',
                      backgroundColor: isNext
                        ? 'var(--accent-soft)'
                        : skinMeta.isDark
                        ? 'rgba(0,0,0,0.18)'
                        : 'rgba(0,0,0,0.03)',
                    }}
                    className="slot-registration flex flex-col items-center justify-center p-1.5 text-center"
                  >
                    <span
                      className="font-serif-editorial text-[13px] font-semibold"
                      style={{ color: isNext ? 'var(--accent)' : 'var(--muted)' }}
                    >
                      {ROMAN_SLOT[slot.order - 1]}
                    </span>
                    <span
                      className="mt-0.5 line-clamp-2 text-[11px] font-medium leading-tight"
                      style={{ color: isNext ? 'var(--ink)' : 'var(--muted)' }}
                    >
                      {slotTitle(slot)}
                    </span>
                  </button>
                );
              };

              const cc1 = slotById('cc-1');
              const cc2 = slotById('cc-2');
              const cc1Placed = placedCards.find((p) => p.slotId === 'cc-1');
              const cc2Placed = placedCards.find((p) => p.slotId === 'cc-2');
              const cc2Card = cc2Placed ? getTraditionCard(traditionId, cc2Placed.cardId) : null;
              const celticAvailH = Math.max(
                220,
                viewport.height - (showFanTray ? 378 : 232)
              );
              const fitCrossW = Math.round(((celticAvailH - 28) / 3 - 30) * 0.6);
              const maxCrossW = tier === 'compact-mobile' ? 72 : 80;
              const crossCardW = Math.round(
                Math.max(48, Math.min(maxCrossW, fitCrossW)) * deckScale
              );
              const unfoldedCardW = Math.round(
                Math.min(crossCardW, tier === 'compact-mobile' ? 62 : 68)
              );
              const fitStaffW = Math.round(((celticAvailH - 24) / 2 - 30) * 0.6);
              const maxStaffW = tier === 'compact-mobile' ? 96 : 108;
              const staffCardW = Math.round(
                Math.max(64, Math.min(maxStaffW, fitStaffW)) * deckScale
              );
              const centerBoxW = Math.round(crossCardW / deckAspect + 16);
              const centerBoxH = Math.round(crossCardW / deckAspect + 34);
              const isViewModified =
                Math.abs(tableZoom - 1) > 0.005 || tablePan.x !== 0 || tablePan.y !== 0;

              return (
                <div
                  ref={stageRef}
                  onPointerDown={handleStagePointerDown}
                  onPointerMove={handleStagePointerMove}
                  onPointerUp={handleStagePointerUp}
                  onPointerCancel={handleStagePointerUp}
                  onTouchStart={handleStageTouchStart}
                  onTouchMove={handleStageTouchMove}
                  onTouchEnd={handleStageTouchEnd}
                  onDoubleClick={handleStageDoubleClick}
                  style={{ touchAction: canZoomTable ? 'none' : undefined }}
                  className="relative z-10 flex min-h-0 flex-1 flex-col items-center overflow-hidden px-3 pb-2"
                >
                  {isViewModified && (
                    <button
                      type="button"
                      data-zoom-hud="true"
                      onClick={resetTableView}
                      aria-label={t.table.resetZoom}
                      title={t.table.resetZoom}
                      className="btn-secondary absolute right-4 top-1 z-30 h-[28px] min-h-[28px] gap-1.5 rounded-[5px] px-2.5 text-[11px]"
                      style={{
                        borderColor: 'var(--accent-line)',
                        color: 'var(--accent)',
                      }}
                    >
                      <span className="font-mono-tabular font-medium">
                        {Math.round(tableZoom * 100)}%
                      </span>
                      <RotateCcw className="h-3 w-3 shrink-0" strokeWidth={1.8} />
                    </button>
                  )}

                  <div
                    ref={stageCanvasRef}
                    className="flex min-h-0 w-full flex-1 flex-col items-center justify-center"
                    style={{
                      transform: `translate3d(${tablePan.x}px, ${tablePan.y}px, 0) scale(${tableZoom})`,
                      transformOrigin: 'center center',
                      transition: 'transform 140ms var(--ease-enter)',
                      willChange: canZoomTable ? 'transform' : undefined,
                    }}
                  >
                  <AnimatePresence mode="wait" initial={false}>
                    {celticZone === 'cross' ? (
                      <motion.div
                        key="celtic-cross-zone"
                        initial={settings.reducedMotion ? false : { opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={settings.reducedMotion ? undefined : { opacity: 0, x: -16 }}
                        transition={{ duration: 0.2, ease: EASE_ENTER }}
                        className="my-auto flex w-full max-w-[366px] flex-col items-center justify-center gap-2"
                      >
                        {/* Row 1: Crown (V) */}
                        <div className="flex justify-center">
                          {renderCelticSlotCell(slotById('cc-5'), crossCardW)}
                        </div>

                        {/* Row 2: Behind (IV) | Center (I & II) | Before (VI) */}
                        {crossUnfolded ? (
                          <div className="grid w-full grid-cols-4 items-start justify-items-center gap-1.5">
                            {renderCelticSlotCell(slotById('cc-4'), unfoldedCardW)}
                            {renderCelticSlotCell(cc1, unfoldedCardW)}
                            {renderCelticSlotCell(cc2, unfoldedCardW)}
                            {renderCelticSlotCell(slotById('cc-6'), unfoldedCardW)}
                          </div>
                        ) : (
                          <div className="flex w-full items-center justify-center gap-2.5">
                            {renderCelticSlotCell(slotById('cc-4'), crossCardW)}

                            {/* Classical Crossed Center I & II — Card I Lifted & Independently Tappable! */}
                            <div
                              className="relative flex shrink-0 items-center justify-center"
                              style={{ width: `${centerBoxW}px`, height: `${centerBoxH}px` }}
                            >
                              {/* Upright Card I with Exposed Top & Top Micro Caption */}
                              <div className="relative z-10 -translate-y-4">
                                {cc1 && renderCelticSlotCell(cc1, crossCardW, true, true)}
                              </div>

                              {/* Horizontal Crossing Card II resting over lower-center of I */}
                              {cc2 && (
                                <div className="absolute bottom-0 z-20 flex flex-col items-center">
                                  {cc2Placed && cc2Card && !inFlightSlotIds.has(cc2.id) ? (
                                    <>
                                      <div
                                        data-spread-slot-id={cc2.id}
                                        data-slot-width={crossCardW}
                                        data-slot-rotation={90}
                                        className="rotate-90"
                                        style={{ width: `${crossCardW}px` }}
                                      >
                                        <TarotCardView
                                          card={cc2Card}
                                          isRevealed={cc2Placed.isRevealed}
                                          isReversed={cc2Placed.isReversed}
                                          deckSkinId={settings.deckSkinId}
                                          customDeck={activeCustomDeck}
                                          backStyle={settings.cardBackStyle}
                                          imageQuality="thumb"
                                          onClick={() => handleCardClick(cc2Placed)}
                                        />
                                      </div>
                                    </>
                                  ) : (
                                    cc1Placed && (
                                      <button
                                        type="button"
                                        data-spread-slot-id={cc2.id}
                                        data-slot-width={crossCardW}
                                        data-slot-rotation={90}
                                        onClick={() => {
                                          if (mode === 'physical') {
                                            setPickerTargetSlot({
                                              slotId: cc2.id,
                                              label: slotTitle(cc2),
                                            });
                                          } else if (ritualPhase === 'fanning' && fanCandidates[0]) {
                                            placeRitualCard(fanCandidates[0]);
                                          }
                                        }}
                                        style={{
                                          width: `${crossCardW}px`,
                                          aspectRatio: String(deckAspect),
                                          borderColor:
                                            nextEmptySlot?.id === cc2.id
                                              ? 'var(--accent)'
                                              : 'var(--line)',
                                          backgroundColor:
                                            nextEmptySlot?.id === cc2.id
                                              ? 'var(--accent-soft)'
                                              : 'transparent',
                                        }}
                                        className="slot-registration flex rotate-90 items-center justify-center"
                                      >
                                        <span
                                          className="-rotate-90 font-serif-editorial text-[12px] font-semibold"
                                          style={{ color: 'var(--accent)' }}
                                        >
                                          II
                                        </span>
                                      </button>
                                    )
                                  )}
                                </div>
                              )}
                            </div>

                            {renderCelticSlotCell(slotById('cc-6'), crossCardW)}
                          </div>
                        )}

                        {/* Row 3: Beneath (III) */}
                        <div className="flex justify-center">
                          {renderCelticSlotCell(slotById('cc-3'), crossCardW)}
                        </div>
                      </motion.div>
                    ) : (
                      /* Zone 2 (VII–X): Centered 2×2 Staff Plate */
                      <motion.div
                        key="celtic-staff-zone"
                        initial={settings.reducedMotion ? false : { opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={settings.reducedMotion ? undefined : { opacity: 0, x: 16 }}
                        transition={{ duration: 0.2, ease: EASE_ENTER }}
                        className="my-auto flex w-full max-w-[304px] items-center justify-center"
                      >
                        <div className="grid w-full grid-cols-2 justify-items-center gap-x-5 gap-y-3">
                          {currentSpread.slots
                            .slice(6, 10)
                            .map((slot) => (
                              <div key={slot.id}>
                                {renderCelticSlotCell(slot, staffCardW, false)}
                              </div>
                            ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {placedCards.some((p) => p.isClarifier) && (
                    <div
                      data-card-interactive="true"
                      className="mt-2 flex shrink-0 flex-wrap items-start justify-center gap-2.5"
                    >
                      {placedCards
                        .filter((p) => p.isClarifier)
                        .map((placed) => {
                          const clarCard = getTraditionCard(traditionId, placed.cardId);
                          if (!clarCard) return null;
                          const clarCaption = placed.isRevealed
                            ? `${cardDisplayName(clarCard)}${
                                placed.isReversed ? ` · ${t.table.reversedShort}` : ''
                              }`
                            : placed.customLabel || t.table.clarifier;
                          return (
                            <div key={placed.slotId} className="flex flex-col items-center">
                              <div style={{ width: `${Math.min(54, crossCardW)}px` }}>
                                <TarotCardView
                                  card={clarCard}
                                  isRevealed={placed.isRevealed}
                                  isReversed={placed.isReversed}
                                  deckSkinId={settings.deckSkinId}
                                  customDeck={activeCustomDeck}
                                  backStyle={settings.cardBackStyle}
                                  imageQuality="thumb"
                                  onClick={() => handleCardClick(placed)}
                                  ariaLabel={
                                    placed.isRevealed
                                      ? `${placed.customLabel || t.table.clarifier}: ${cardDisplayName(clarCard)}`
                                      : `${placed.customLabel || t.table.clarifier}: ${t.table.tapToFlip}`
                                  }
                                />
                              </div>
                              <div
                                className="mt-1 w-max max-w-[84px] rounded-[3px] px-1.5 py-0.5 text-center text-[10px] font-medium leading-[1.2] line-clamp-1"
                                style={{
                                  backgroundColor: 'var(--chrome-bg)',
                                  border: '1px solid var(--line)',
                                  color: placed.isRevealed ? 'var(--ink)' : 'var(--muted)',
                                }}
                              >
                                {clarCaption}
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  )}
                  </div>
                </div>
              );
            })()
          ) : (
            <div
              ref={stageRef}
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={handleStagePointerUp}
              onPointerCancel={handleStagePointerUp}
              onTouchStart={handleStageTouchStart}
              onTouchMove={handleStageTouchMove}
              onTouchEnd={handleStageTouchEnd}
              onDoubleClick={handleStageDoubleClick}
              style={{ touchAction: canZoomTable ? 'none' : undefined }}
              className={`relative z-10 min-h-0 flex-1 overflow-hidden ${
                canZoomTable ? 'cursor-grab' : ''
              }`}
            >
              {/* Scalable & Pannable Reading Cloth Canvas */}
              <div
                ref={stageCanvasRef}
                className="absolute inset-0"
                style={{
                  transform: `translate3d(${tablePan.x}px, ${tablePan.y}px, 0) scale(${tableZoom})`,
                  transformOrigin: 'center center',
                  transition: 'transform 140ms var(--ease-enter)',
                  willChange: canZoomTable ? 'transform' : undefined,
                }}
              >
                {!currentSpread.isFreeform &&
                  (mode === 'physical' || ritualPhase !== 'idle') &&
                  currentSpread.slots.map((slot) => renderWireframeSlot(slot))}

                {placedCards.map((placed) => renderPlacedCard(placed))}
              </div>

              {/* Editorial Reading Desk at Rest (Desktop 2-Column Stage / Spacious Mobile Hero + Peer Actions) */}
              {isRestingDesk && (
                isMobile ? (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 py-4">
                    {/* Top-Right Fullscreen / Exit Fullscreen / Install / Explicitly Labeled "Hide these" Controls */}
                    {((canFullscreen && isFullscreen && onToggleFullscreen) ||
                      (!isStandalonePwa && !settings.hideHomeUtilityPills)) && (
                      <div className="absolute left-4 right-4 top-4 z-30 flex flex-wrap items-center justify-end gap-1.5">
                        {canFullscreen &&
                          onToggleFullscreen &&
                          (isFullscreen || (!isStandalonePwa && !settings.hideHomeUtilityPills)) && (
                            <button
                              type="button"
                              onClick={onToggleFullscreen}
                              aria-label={isFullscreen ? t.table.exitFullscreen : t.table.fullscreen}
                              className="inline-flex h-[32px] items-center gap-1 rounded-[5px] px-2.5 text-[11.5px] font-medium transition-opacity"
                              style={{
                                backgroundColor: 'var(--pill-bg)',
                                border: '1px solid var(--line)',
                                color: 'var(--ink-secondary)',
                              }}
                            >
                              {isFullscreen ? (
                                <Minimize className="h-3 w-3 shrink-0" strokeWidth={1.7} />
                              ) : (
                                <Maximize className="h-3 w-3 shrink-0" strokeWidth={1.7} />
                              )}
                              <span>{isFullscreen ? t.table.exitFullscreen : t.table.fullscreen}</span>
                            </button>
                          )}
                        {!isStandalonePwa && !settings.hideHomeUtilityPills && onInstallPwa && (
                          <button
                            type="button"
                            onClick={onInstallPwa}
                            aria-label={t.table.installApp}
                            className="inline-flex h-[32px] items-center gap-1 rounded-[5px] px-2.5 text-[11.5px] font-medium transition-opacity"
                            style={{
                              backgroundColor: 'var(--pill-bg)',
                              border: '1px solid var(--line)',
                              color: 'var(--ink-secondary)',
                            }}
                          >
                            <Download className="h-3 w-3 shrink-0" strokeWidth={1.7} />
                            <span>{t.table.installApp}</span>
                          </button>
                        )}
                        {!isStandalonePwa && !settings.hideHomeUtilityPills && onHideHomeUtilityPills && (
                          <button
                            type="button"
                            onClick={onHideHomeUtilityPills}
                            aria-label={t.table.hideUtilityPills}
                            className="inline-flex h-[32px] items-center gap-1 rounded-[5px] px-2.5 text-[11.5px] font-medium transition-opacity"
                            style={{
                              backgroundColor: 'var(--pill-bg)',
                              border: '1px solid var(--line)',
                              color: 'var(--muted)',
                            }}
                          >
                            <EyeOff className="h-3 w-3 shrink-0" strokeWidth={1.7} />
                            <span>{t.table.hideUtilityPills}</span>
                          </button>
                        )}
                      </div>
                    )}

                    <PhysicalDeckStack
                      deckSkinId={settings.deckSkinId}
                      customDeck={activeCustomDeck}
                      backStyle={settings.cardBackStyle}
                      isShuffling={ritualPhase === 'shuffling'}
                      isDark={skinMeta.isDark}
                      reducedMotion={settings.reducedMotion}
                      size="mobile"
                      onClick={() => {
                        if (ritualPhase !== 'shuffling') setMobilePrepSheetOpen(true);
                      }}
                      ariaLabel={t.table.beginReading}
                    />

                    {/* Directly Interactive Deck & Spread Status Chips — Every Pill Actually Does Something! */}
                    <div className="mt-1 flex flex-wrap items-center justify-center gap-1.5">
                      <button
                        type="button"
                        disabled={ritualPhase === 'shuffling'}
                        onClick={() => {
                          tarotAcoustics.playSlide(settings.soundEnabled);
                          setShelfOpen(true);
                        }}
                        className="rounded-[4px] px-2.5 py-1 font-serif-editorial text-[13px] transition-colors active:scale-[0.98]"
                        style={{
                          backgroundColor: 'var(--pill-bg)',
                          border: '1px solid var(--line)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        {traditionMeta.name[lang]}
                      </button>
                      <span className="text-[12px]" style={{ color: 'var(--muted)' }}>
                        ·
                      </span>
                      <button
                        type="button"
                        disabled={ritualPhase === 'shuffling'}
                        onClick={() => setMobilePrepSheetOpen(true)}
                        className="rounded-[4px] px-2.5 py-1 font-serif-editorial text-[13px] transition-colors active:scale-[0.98]"
                        style={{
                          backgroundColor: 'var(--pill-bg)',
                          border: '1px solid var(--line)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        {spreadName(currentSpread)}
                      </button>
                    </div>

                    {/* Peer-Level Entry Points: Begin Reading (Primary), Switch Deck, Log Physical Deck */}
                    <div className="mt-4 flex w-full max-w-[276px] flex-col gap-2">
                      <button
                        type="button"
                        disabled={ritualPhase === 'shuffling'}
                        onClick={() => setMobilePrepSheetOpen(true)}
                        className="btn-primary h-[44px] min-h-[44px] w-full text-[14.5px]"
                      >
                        <span>
                          {ritualPhase === 'shuffling' ? t.table.shuffling : t.table.beginReading}
                        </span>
                      </button>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          disabled={ritualPhase === 'shuffling'}
                          onClick={() => {
                            tarotAcoustics.playSlide(settings.soundEnabled);
                            setShelfOpen(true);
                          }}
                          className="btn-secondary h-[38px] min-h-[38px] px-2.5 text-[12.5px]"
                        >
                          <span>{t.table.switchTradition}</span>
                        </button>
                        <button
                          type="button"
                          disabled={ritualPhase === 'shuffling'}
                          onClick={() => resetTable(undefined, 'physical')}
                          className="btn-secondary h-[38px] min-h-[38px] gap-1.5 px-2.5 text-[12.5px]"
                        >
                          <IconPhysicalDeck size={14} style={{ color: 'var(--accent)' }} />
                          <span className="truncate">{t.table.logPhysicalBtn}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 z-20 flex items-center justify-center overflow-y-auto px-8 py-6">
                    <div className="mx-auto grid w-full max-w-[920px] grid-cols-[minmax(240px,38%)_1fr] items-center gap-10">
                      {/* Left Column: Sculpted 3D Physical Deck + Quiet Deck Caption (Zero Shadow Bleed!) */}
                      <div className="flex flex-col items-center justify-center">
                        <PhysicalDeckStack
                          deckSkinId={settings.deckSkinId}
                          customDeck={activeCustomDeck}
                          backStyle={settings.cardBackStyle}
                          isShuffling={ritualPhase === 'shuffling'}
                          isDark={skinMeta.isDark}
                          reducedMotion={settings.reducedMotion}
                          size="desktop"
                          onClick={handleStartShuffle}
                          ariaLabel={t.table.shuffle}
                        />
                        <p
                          className="mt-2 text-center font-serif-editorial text-[14px]"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {traditionMeta.name[lang]} · {activeEditionName}
                        </p>
                      </div>

                      {/* Right Column: Fine-Press Preparation Folio Sheet With Front-and-Center Inquiry */}
                      <div
                        className="w-full rounded-[10px] p-7"
                        style={{
                          backgroundColor: 'var(--desk-glass-bg)',
                          border: '1px solid var(--line-strong)',
                          boxShadow: 'inset 0 1px 0 var(--top-light), var(--card-shadow-lift)',
                          WebkitBackdropFilter: 'blur(10px)',
                          backdropFilter: 'blur(10px)',
                        }}
                      >
                        <div>
                          <label
                            htmlFor="desktop-resting-inquiry"
                            className="block text-[13px]"
                            style={{ color: 'var(--muted)' }}
                          >
                            {t.table.inquiryHeading}
                          </label>
                          <div
                            className="mt-1.5 flex items-center gap-2 border-b pb-1.5 transition-colors"
                            style={{
                              borderColor: question ? 'var(--accent-line)' : 'var(--line-strong)',
                            }}
                          >
                            <input
                              id="desktop-resting-inquiry"
                              type="text"
                              value={question}
                              onChange={(e) => setQuestion(e.target.value)}
                              placeholder={t.table.questionPlaceholder}
                              className="h-10 w-full bg-transparent font-serif-editorial text-[20px] outline-none placeholder:opacity-60"
                              style={{ color: 'var(--ink)' }}
                            />
                            <button
                              type="button"
                              onClick={() => setQuestionModalOpen(true)}
                              aria-label={t.table.expandQuestion}
                              title={t.table.expandQuestion}
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] opacity-55 transition-opacity hover:opacity-100"
                              style={{ color: question ? 'var(--accent)' : 'var(--muted)' }}
                            >
                              <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.7} />
                            </button>
                          </div>
                        </div>

                        <div className="mt-5 grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            disabled={ritualPhase === 'shuffling'}
                            onClick={() => setSpreadPickerOrigin('console')}
                            className="flex min-h-[68px] items-center gap-3 rounded-[6px] px-3.5 py-2.5 text-left transition-colors hover:border-[var(--accent-line)]"
                            style={{
                              backgroundColor: 'var(--surface-recessed)',
                              border: '1px solid var(--line)',
                            }}
                          >
                            <div
                              className="flex h-11 w-10 shrink-0 items-center justify-center rounded-[4px]"
                              style={{
                                backgroundColor: 'var(--surface)',
                                border: '1px solid var(--line)',
                                color: 'var(--accent)',
                              }}
                            >
                              <SpreadSchematic spread={currentSpread} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2 text-[11.5px]" style={{ color: 'var(--muted)' }}>
                                <span>{t.table.spreadField}</span>
                                <span>{t.table.changeAction}</span>
                              </div>
                              <div className="mt-0.5 flex items-baseline justify-between gap-1.5">
                                <span className="truncate font-serif-editorial text-[16px] font-medium">
                                  {spreadName(currentSpread)}
                                </span>
                                {!currentSpread.isFreeform && (
                                  <span
                                    className="shrink-0 font-mono-tabular text-[11.5px]"
                                    style={{ color: 'var(--muted)' }}
                                  >
                                    {currentSpread.cardCount} {t.studio.cardsUnit}
                                  </span>
                                )}
                              </div>
                            </div>
                          </button>

                          <button
                            type="button"
                            disabled={ritualPhase === 'shuffling'}
                            onClick={() => {
                              tarotAcoustics.playSlide(settings.soundEnabled);
                              setShelfOpen(true);
                            }}
                            className="flex min-h-[68px] items-center gap-3 rounded-[6px] px-3.5 py-2.5 text-left transition-colors hover:border-[var(--accent-line)]"
                            style={{
                              backgroundColor: 'var(--surface-recessed)',
                              border: '1px solid var(--line)',
                            }}
                          >
                            <div
                              className="h-12 shrink-0 overflow-hidden rounded-[2px]"
                              style={{
                                aspectRatio: String(deckAspect),
                                backgroundColor: getDeckPaperGround(settings.deckSkinId, activeCustomDeck),
                                border: '1px solid var(--card-edge)',
                              }}
                            >
                              <img
                                src={traditionMeta.tinArtwork}
                                alt={traditionMeta.name[lang]}
                                className={`h-full w-full object-contain ${
                                  traditionId === 'rws' ? 'rws-img-centennial' : ''
                                }`}
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2 text-[11.5px]" style={{ color: 'var(--muted)' }}>
                                <span>{t.table.deckField}</span>
                                <span>{t.table.changeAction}</span>
                              </div>
                              <div className="mt-0.5 truncate font-serif-editorial text-[16px] font-medium">
                                {traditionMeta.name[lang]}
                              </div>
                              <div className="truncate text-[11.5px]" style={{ color: 'var(--muted)' }}>
                                {activeEditionName}
                              </div>
                            </div>
                          </button>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            disabled={ritualPhase === 'shuffling'}
                            onClick={handleStartShuffle}
                            className="btn-primary h-[44px] w-full px-4"
                          >
                            <IconAutoShuffle size={16} />
                            <span className="truncate">
                              {ritualPhase === 'shuffling' ? t.table.shuffling : t.table.shuffle}
                            </span>
                          </button>
                          <button
                            type="button"
                            disabled={ritualPhase === 'shuffling'}
                            onClick={() => setEntropyOverlayOpen(true)}
                            className="btn-secondary h-[44px] w-full px-4"
                          >
                            <IconManualTrace size={16} />
                            <span className="truncate">{t.table.traceEntropy}</span>
                          </button>
                        </div>

                        <div className="mt-4 border-t pt-3.5" style={{ borderColor: 'var(--line)' }}>
                          <button
                            type="button"
                            disabled={ritualPhase === 'shuffling'}
                            onClick={() => resetTable(undefined, 'physical')}
                            className="btn-secondary h-[40px] w-full text-[13px]"
                          >
                            <IconPhysicalDeck size={15} style={{ color: 'var(--accent)' }} />
                            <span>{t.table.logPhysicalBtn}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              )}

              {currentSpread.isFreeform && mode === 'physical' && placedCards.length === 0 && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 px-6">
                  <span className="font-serif-editorial text-2xl font-medium">
                    {t.table.freeformTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setPickerTargetSlot({
                        slotId: `free-${Date.now()}`,
                        label: `${t.table.slotPrefix} 1`,
                        isNew: true,
                      })
                    }
                    className="btn-primary px-6"
                  >
                    <Plus className="h-4 w-4" />
                    {t.table.logFirstCard}
                  </button>
                </div>
              )}

              {currentSpread.isFreeform && placedCards.length > 0 && !showFanTray && (
                <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2">
                  <button
                    type="button"
                    onClick={() => {
                      if (mode === 'physical') {
                        setPickerTargetSlot({
                          slotId: `free-${Date.now()}`,
                          label: `${t.table.slotPrefix} ${placedCards.length + 1}`,
                          isNew: true,
                        });
                      } else {
                        handleDealRemaining();
                      }
                    }}
                    className="btn-secondary"
                  >
                    <Plus className="h-4 w-4" />
                    {mode === 'physical' ? t.table.addAnotherLog : t.table.addAnotherDraw}
                  </button>
                </div>
              )}

              {/* Desktop Tactile Zoom Cluster / Mobile Featherweight Reset Pill (Shown ONLY When Zoomed/Panned!) */}
              {canZoomTable && (() => {
                const isViewModified =
                  Math.abs(tableZoom - 1) > 0.005 || tablePan.x !== 0 || tablePan.y !== 0;

                if (isMobile) {
                  if (!isViewModified) return null;
                  return (
                    <button
                      type="button"
                      data-zoom-hud="true"
                      onClick={resetTableView}
                      aria-label={t.table.resetZoom}
                      title={t.table.resetZoom}
                      className="btn-secondary absolute right-4 top-1.5 z-20 h-[28px] min-h-[28px] gap-1.5 rounded-[5px] px-2.5 text-[11px]"
                      style={{
                        borderColor: 'var(--accent-line)',
                        color: 'var(--accent)',
                      }}
                    >
                      <span className="font-mono-tabular font-medium">
                        {Math.round(tableZoom * 100)}%
                      </span>
                      <RotateCcw className="h-3 w-3 shrink-0" strokeWidth={1.8} />
                    </button>
                  );
                }

                return (
                  <div
                    data-zoom-hud="true"
                    className="absolute bottom-5 right-5 z-20 flex items-center gap-1.5 sm:bottom-6 sm:right-6"
                  >
                    <div
                      className="inline-flex h-[34px] items-center overflow-hidden rounded-[6px]"
                      style={{
                        background: 'linear-gradient(180deg, var(--sec-hi), var(--sec-lo))',
                        border: '1px solid var(--line-strong)',
                        boxShadow:
                          'inset 0 1px 0 var(--sec-bevel-top), inset 0 -1.5px 0 var(--sec-bevel-bot), var(--sec-shadow)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => applyTableZoom(tableZoom - 0.15)}
                        disabled={tableZoom <= MIN_TABLE_ZOOM + 0.005}
                        aria-label={t.table.zoomOut}
                        title={t.table.zoomOut}
                        className="flex h-full w-[32px] items-center justify-center transition-colors hover:bg-[var(--accent-soft)] disabled:opacity-35"
                        style={{ color: 'var(--ink)' }}
                      >
                        <Minus className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        onClick={resetTableView}
                        disabled={!isViewModified}
                        aria-label={t.table.resetZoom}
                        title={t.table.resetZoom}
                        className="font-mono-tabular flex h-full min-w-[50px] items-center justify-center border-x px-2 text-[12px] font-medium leading-none tracking-tight transition-colors"
                        style={{
                          borderColor: 'var(--line)',
                          color: isViewModified ? 'var(--accent)' : 'var(--ink-secondary)',
                        }}
                      >
                        {Math.round(tableZoom * 100)}%
                      </button>
                      <button
                        type="button"
                        onClick={() => applyTableZoom(tableZoom + 0.15)}
                        disabled={tableZoom >= MAX_TABLE_ZOOM - 0.005}
                        aria-label={t.table.zoomIn}
                        title={t.table.zoomIn}
                        className="flex h-full w-[32px] items-center justify-center transition-colors hover:bg-[var(--accent-soft)] disabled:opacity-35"
                        style={{ color: 'var(--ink)' }}
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={resetTableView}
                      disabled={!isViewModified}
                      aria-label={t.table.resetZoom}
                      title={t.table.resetZoom}
                      className="btn-secondary flex h-[34px] min-h-[34px] w-[34px] items-center justify-center rounded-[6px] p-0"
                      style={
                        isViewModified
                          ? { borderColor: 'var(--accent-line)', color: 'var(--accent)' }
                          : undefined
                      }
                    >
                      <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>
                  </div>
                );
              })()}
            </div>
          )}
          {/* 5-Second Non-Intrusive Undo Bar After Clearing / Switching Spread */}
          <AnimatePresence>
            {undoSnapshot && placedCards.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.18, ease: EASE_ENTER }}
                role="status"
                className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-[6px] px-3.5 py-2 text-[13px]"
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  border: '1px solid var(--line-strong)',
                  boxShadow: 'inset 0 1px 0 var(--top-light), var(--card-shadow-lift)',
                  color: 'var(--ink)',
                }}
              >
                <span>{t.table.toastReset}</span>
                <button
                  type="button"
                  onClick={handleUndoReset}
                  className="font-medium underline underline-offset-4"
                  style={{ color: 'var(--accent)' }}
                >
                  {t.table.undo}
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hand-Drawn Gesture-Line Entropy Seeding Overlay */}
          <AnimatePresence>
            {entropyOverlayOpen && (
              <Suspense fallback={null}>
                <EntropyDrawOverlay
                  open={entropyOverlayOpen}
                  language={lang}
                  soundEnabled={settings.soundEnabled}
                  allowReversals={settings.allowReversals}
                  isDark={skinMeta.isDark}
                  onCancel={() => setEntropyOverlayOpen(false)}
                  onComplete={handleGestureEntropyComplete}
                />
              </Suspense>
            )}
          </AnimatePresence>
        </div>

        {/* Seamless 1–78 Virtual Circular Card Wheel (Desktop Wheel Spin + Click; Mobile Edge-Spin + Swipe-Up-to-Draw) */}
        <AnimatePresence>
          {showFanTray && (
            <motion.div
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 36, opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_ENTER }}
              className="relative z-20 shrink-0 px-3 pb-1.5 pt-2 sm:px-5 sm:pb-2"
              style={{
                borderTop: '1px solid var(--line)',
                backgroundColor: 'var(--chrome-bg)',
              }}
            >
              <div className="mb-1 flex items-center justify-between gap-2 text-[13px]">
                <span className="truncate font-serif-editorial text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
                  {currentSpread.isFreeform
                    ? `${placedCards.length} ${t.studio.cardsUnit}`
                    : `${ROMAN_SLOT[(nextEmptySlot?.order ?? 1) - 1] ?? nextEmptySlot?.order} · ${slotTitle(nextEmptySlot ?? undefined)}`}
                </span>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDealRemaining}
                    className="btn-secondary min-h-[34px] px-3 text-[12.5px]"
                  >
                    {currentSpread.isFreeform ? t.table.drawOne : t.table.dealRemaining}
                  </button>
                  {currentSpread.isFreeform && placedCards.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setRitualPhase('complete')}
                      className="btn-ghost min-h-[34px] px-2.5 text-[12.5px]"
                    >
                      {t.table.done}
                    </button>
                  )}
                </div>
              </div>

              <CircularCardWheel
                cards={fanCandidates}
                totalDeckSize={physicalDeck.length}
                isMobile={isMobile}
                viewportWidth={viewportWidth}
                containerOffsetW={!isMobile && desktopDrawerOpen ? 348 : 0}
                deckScale={deckScale}
                language={lang}
                drawLabel={t.table.draw}
                deckSkinId={settings.deckSkinId}
                customDeck={activeCustomDeck}
                backStyle={settings.cardBackStyle}
                soundEnabled={settings.soundEnabled}
                onDrawCard={(card, origin) => placeRitualCard(card, origin)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Thumb-Zone Action Bar — Guaranteed Single-Row Fit From 360px Up Across All 6 Languages */}
        {isMobile && placedCards.length > 0 && !showFanTray && (
          <div
            className="relative z-20 flex shrink-0 items-center justify-between gap-1 px-2 py-2 sm:px-2.5"
            style={{
              borderTop: '1px solid var(--line)',
              backgroundColor: 'var(--chrome-bg)',
            }}
          >
            <div className="flex shrink-0 items-center gap-1">
              {unrevealedCount > 0 ? (
                <button
                  type="button"
                  onClick={handleRevealAll}
                  className="btn-primary h-[36px] min-h-[36px] gap-1.5 px-3 text-[12.5px]"
                >
                  <Eye className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.table.revealAll}</span>
                </button>
              ) : (
                placedCards.length > 1 && (
                  <div className="segmented-track relative shrink-0">
                    {(['spread', 'carousel'] as const).map((st) => {
                      const active = mobileViewStyle === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setMobileViewStyle(st)}
                          className="relative z-10 h-[28px] shrink-0 whitespace-nowrap px-2 text-[12px] font-medium"
                          style={{ color: active ? 'var(--ink)' : 'var(--muted)' }}
                        >
                          {active && (
                            <motion.span
                              layoutId="mobile-view-thumb"
                              transition={{ duration: 0.18, ease: EASE_ENTER }}
                              className="segmented-thumb absolute inset-0 -z-10 rounded-[3px]"
                            />
                          )}
                          {st === 'spread' ? t.table.modeTable : t.table.modeCarousel}
                        </button>
                      );
                    })}
                  </div>
                )
              )}

              <button
                type="button"
                onClick={handleAddClarifier}
                aria-label={t.table.clarifier}
                title={t.table.clarifier}
                className="btn-secondary h-[36px] min-h-[36px] shrink-0 gap-1 px-2 text-[12px]"
              >
                <Plus className="h-3.5 w-3.5 shrink-0" />
                {viewport.width >= 380 && (lang === 'zh' || lang === 'ja' || viewport.width >= 430) && (
                  <span>{t.table.clarifier}</span>
                )}
              </button>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handleSaveToJournal}
                aria-label={isSavedCurrent ? t.table.savedShort : t.table.saveShort}
                className={`${
                  !isSavedCurrent && unrevealedCount === 0 ? 'btn-primary' : 'btn-secondary'
                } h-[36px] min-h-[36px] gap-1 px-2 text-[12px]`}
                style={
                  isSavedCurrent
                    ? { borderColor: 'var(--accent-line)', color: 'var(--accent)' }
                    : undefined
                }
              >
                {isSavedCurrent ? (
                  <Check className="h-3.5 w-3.5 shrink-0" />
                ) : (
                  <Save className="h-3.5 w-3.5 shrink-0" />
                )}
                <span>{isSavedCurrent ? t.table.savedShort : t.table.saveShort}</span>
              </button>

              {analysis.totalRevealed > 0 && (
                <button
                  type="button"
                  onClick={handleCopyForAi}
                  aria-label={t.table.copyForAi}
                  title={t.table.copyForAi}
                  className="btn-secondary h-[36px] min-h-[36px] gap-1 px-2 text-[12px]"
                  style={
                    copiedAi
                      ? { borderColor: 'var(--accent-line)', color: 'var(--accent)' }
                      : undefined
                  }
                >
                  {copiedAi ? (
                    <Check className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <IconAiPrompt size={14} />
                  )}
                  {(copiedAi || (viewport.width >= 380 && (lang === 'zh' || lang === 'ja' || viewport.width >= 430))) && (
                    <span>{copiedAi ? '✓' : 'AI'}</span>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => setMobileSheetOpen(true)}
                className="btn-secondary h-[36px] min-h-[36px] gap-1 px-2 text-[12px]"
              >
                <IconFolioPanel size={14} />
                <span>{t.table.folioShort}</span>
              </button>
            </div>
          </div>
        )}
        </motion.div>
      </div>

      {/* Desktop Smooth Collapsible Drawer — Synchronously Unmounts On Mobile Resize */}
      {!isMobile && (
        <AnimatePresence>
          {desktopDrawerOpen && (
            <motion.aside
              key="desktop-folio"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 348, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_ENTER }}
              aria-label={t.table.panel}
              className="h-full shrink-0 overflow-hidden"
              style={{
                backgroundColor: 'var(--surface)',
                borderLeft: '1px solid var(--line)',
              }}
            >
              <div className="h-full w-[348px]">{folioContent}</div>
            </motion.aside>
          )}
        </AnimatePresence>
      )}

      {/* Desktop Centered Spread Gallery Modal — Opens Right At Center When Triggered From Preparation Console */}
      <AnimatePresence>
        {!isMobile && spreadPickerOrigin === 'console' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ backgroundColor: 'rgba(6, 10, 8, 0.66)' }}
            role="dialog"
            aria-modal="true"
            aria-label={t.table.selectSpread}
            onClick={() => setSpreadPickerOrigin(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 4 }}
              transition={{ duration: 0.2, ease: EASE_ENTER }}
              style={{
                transformOrigin: 'center center',
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--line-strong)',
                boxShadow: 'inset 0 1px 0 var(--top-light), var(--card-shadow-lift)',
              }}
              className="w-full max-w-[600px] overflow-hidden rounded-[8px]"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="flex items-center justify-between px-5 py-3.5"
                style={{ borderBottom: '1px solid var(--line)' }}
              >
                <h2 className="font-serif-editorial text-lg font-medium">
                  {t.table.selectSpread}
                </h2>
                <button
                  type="button"
                  onClick={() => setSpreadPickerOrigin(null)}
                  aria-label={t.inspector.close}
                  className="btn-icon"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>
              {spreadListContent}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Native Bottom Sheets */}
      {isMobile && (
        <>
          <ReadingPrepSheet
            open={
              isRestingDesk &&
              mobilePrepSheetOpen &&
              spreadPickerOrigin === null &&
              !questionModalOpen &&
              !shelfOpen &&
              !entropyOverlayOpen &&
              !spreadEditorOpen
            }
            language={lang}
            question={question}
            isShuffling={ritualPhase === 'shuffling'}
            allSpreads={allSpreads}
            selectedSpreadId={spreadId}
            onChangeQuestion={setQuestion}
            onExpandQuestion={() => setQuestionModalOpen(true)}
            onSelectSpread={(nextId) => resetTable(nextId)}
            onOpenNewSpread={() => {
              setMobilePrepSheetOpen(false);
              setSpreadEditorOpen(true);
            }}
            onAutoShuffle={handleStartShuffle}
            onManualShuffle={() => {
              setMobilePrepSheetOpen(false);
              setEntropyOverlayOpen(true);
            }}
            onClose={() => setMobilePrepSheetOpen(false)}
          />

          <BottomSheet
            open={spreadPickerOrigin !== null}
            title={t.table.selectSpread}
            onClose={() => setSpreadPickerOrigin(null)}
          >
            {spreadListContent}
          </BottomSheet>

          <BottomSheet
            open={mobileSheetOpen}
            title={`${spreadName(currentSpread)} · ${t.table.panel}`}
            onClose={() => setMobileSheetOpen(false)}
          >
            {folioContent}
          </BottomSheet>
        </>
      )}

      {/* Modals & Monograph Plate with Book-Style Prev/Next Page Turning */}
      {pickerTargetSlot && (
        <Suspense fallback={null}>
          <PhysicalCardPickerModal
            open={Boolean(pickerTargetSlot)}
            isMobile={isMobile}
            language={lang}
            traditionId={traditionId}
            slotLabel={pickerTargetSlot?.label ?? ''}
            usedCardIds={usedCardIds}
            allowReversals={settings.allowReversals}
            deckSkinId={settings.deckSkinId}
            customDeck={activeCustomDeck}
            onSelect={handlePhysicalSelect}
            onClose={() => setPickerTargetSlot(null)}
          />
        </Suspense>
      )}

      {inspectedCard && (
        <Suspense fallback={null}>
          <CardInspectorModal
            card={inspectedCard}
            traditionId={traditionId}
            isMobile={isMobile}
            language={lang}
            initialReversed={inspectedPlaced?.isReversed ?? false}
            slotLabel={inspectedPlaced?.customLabel || slotTitle(inspectedSlot)}
            slotDescription={lang === 'zh' ? inspectedSlot?.description : undefined}
            slotNote={inspectedPlaced?.note}
            isCrossing={inspectedPlaced?.rotation === 90}
            deckSkinId={settings.deckSkinId}
            customDeck={activeCustomDeck}
            backStyle={settings.cardBackStyle}
            pageIndicator={
              inspectedIndex >= 0 && revealedOrdered.length > 1
                ? `${inspectedIndex + 1} / ${revealedOrdered.length}`
                : undefined
            }
            onPrevCard={
              inspectedIndex > 0
                ? () => setInspectedSlotId(revealedOrdered[inspectedIndex - 1].slotId)
                : undefined
            }
            onNextCard={
              inspectedIndex >= 0 && inspectedIndex < revealedOrdered.length - 1
                ? () => setInspectedSlotId(revealedOrdered[inspectedIndex + 1].slotId)
                : undefined
            }
            onClose={() => setInspectedSlotId(null)}
            onToggleReversed={
              inspectedPlaced
                ? () =>
                    setPlacedCards((prev) =>
                      prev.map((p) =>
                        p.slotId === inspectedPlaced.slotId ? { ...p, isReversed: !p.isReversed } : p
                      )
                    )
                : undefined
            }
            onToggleCrossing={
              inspectedPlaced
                ? () =>
                    setPlacedCards((prev) =>
                      prev.map((p) =>
                        p.slotId === inspectedPlaced.slotId
                          ? { ...p, rotation: p.rotation === 90 ? 0 : 90 }
                          : p
                      )
                    )
                : undefined
            }
            onUpdateSlotNote={
              inspectedPlaced
                ? (note) =>
                    setPlacedCards((prev) =>
                      prev.map((p) => (p.slotId === inspectedPlaced.slotId ? { ...p, note } : p))
                    )
                : undefined
            }
            onReplaceCard={
              inspectedPlaced
                ? () => {
                    const sid = inspectedPlaced.slotId;
                    const lbl = inspectedPlaced.customLabel || slotTitle(inspectedSlot, '#');
                    setInspectedSlotId(null);
                    setPickerTargetSlot({ slotId: sid, label: lbl });
                  }
                : undefined
            }
            onRemoveCard={
              inspectedPlaced && (currentSpread.isFreeform || inspectedPlaced.isClarifier)
                ? () => {
                    const targetId = inspectedPlaced.slotId;
                    setInspectedSlotId(null);
                    setPlacedCards((prev) => prev.filter((p) => p.slotId !== targetId));
                  }
                : undefined
            }
          />
        </Suspense>
      )}

      {spreadEditorOpen && (
        <Suspense fallback={null}>
          <SpreadEditorModal
            open={spreadEditorOpen}
            language={lang}
            onSave={async (spread) => {
              await onSaveCustomSpread(spread);
              resetTable(spread.id);
              showToast(t.table.toastCreatedSpread);
            }}
            onClose={() => setSpreadEditorOpen(false)}
          />
        </Suspense>
      )}

      <QuestionEditorModal
        open={questionModalOpen}
        isMobile={isMobile}
        language={lang}
        question={question}
        onChangeQuestion={setQuestion}
        onClose={() => setQuestionModalOpen(false)}
      />

      {/* Full-Trajectory Card Flight Layer (portaled to document.body so viewport coordinates are exact & never clipped by any parent) */}
      {flyingCards.length > 0 &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            data-card-flight-layer="true"
            className="pointer-events-none fixed inset-0 z-[95] overflow-hidden"
            aria-hidden="true"
          >
            {flyingCards.map((job) => {
              const cardH = Math.round(job.toW / deckAspect);
              const fromScale = Math.max(0.45, job.fromW / Math.max(job.toW, 1));
              const midX = (job.fromX + job.toX) / 2;
              const arcLift = Math.max(28, Math.min(86, Math.abs(job.fromY - job.toY) * 0.2));
              const midY = Math.min(job.fromY, job.toY) - arcLift;
              const midScale = Math.max(fromScale, 1) * 1.08;
              const midRot = (job.fromRot + job.toRot) * 0.5;

              return (
                <motion.div
                  key={job.id}
                  data-flying-card={job.slotId}
                  initial={{
                    x: job.fromX,
                    y: job.fromY,
                    scale: fromScale,
                    rotate: job.fromRot,
                    opacity: 1,
                  }}
                  animate={{
                    x: [job.fromX, midX, job.toX],
                    y: [job.fromY, midY, job.toY],
                    scale: [fromScale, midScale, 1],
                    rotate: [job.fromRot, midRot, job.toRot],
                    opacity: 1,
                  }}
                  transition={{
                    duration: 0.52,
                    delay: job.delayMs / 1000,
                    times: [0, 0.44, 1],
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onAnimationComplete={() => finishFlight(job.id)}
                  style={{
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    width: `${job.toW}px`,
                    marginLeft: `${-job.toW / 2}px`,
                    marginTop: `${-cardH / 2}px`,
                    transformOrigin: 'center center',
                    boxShadow: '0 22px 44px rgba(0, 0, 0, 0.5)',
                    borderRadius: '6px',
                    willChange: 'transform',
                  }}
                >
                  <TarotCardView
                    isRevealed={false}
                    interactiveTilt={false}
                    deckSkinId={settings.deckSkinId}
                    customDeck={activeCustomDeck}
                    imageQuality="thumb"
                    backStyle={settings.cardBackStyle}
                    noShadow
                  />
                </motion.div>
              );
            })}
          </div>,
          document.body
        )}
    </div>
  );
}
