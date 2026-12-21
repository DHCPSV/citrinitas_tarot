export type AppLanguage = 'zh' | 'en' | 'ja' | 'fr' | 'es' | 'de';

export type TarotTraditionId = 'rws' | 'marseille' | 'sola-busca';

export type ArcanaType = 'major' | 'minor';

export type SuitType = 'major' | 'wands' | 'cups' | 'swords' | 'pentacles';

export type ElementType = 'fire' | 'water' | 'air' | 'earth';

export interface TarotCard {
  id: string;
  index: number;
  number: number;
  roman: string;
  arcana: ArcanaType;
  suit: SuitType;
  nameZh: string;
  nameEn: string;
  image: string;
  element: ElementType;
  subElement?: ElementType;
  astrology: string;
  hebrewLetter?: string;
  kabbalahPath?: string;
  keywordsUpright: string[];
  keywordsReversed: string[];
  uprightMeaning: string;
  reversedMeaning: string;
  imagery: string;
  contemplation: string;
  searchAliases: string[];
}

export interface SpreadSlot {
  id: string;
  order: number;
  label: string;
  labelEn: string;
  description: string;
  descriptionEn?: string;
  /** Normalized percentage coordinates on the reading surface (0..100) */
  x: number;
  y: number;
  rotation?: number;
  zIndex?: number;
}

export interface SpreadTemplate {
  id: string;
  nameZh: string;
  nameEn: string;
  subtitle: string;
  description: string;
  descriptionEn?: string;
  cardCount: number;
  isFreeform?: boolean;
  isCustom?: boolean;
  slots: SpreadSlot[];
}

/** Real physical card state persisted inside the 78-card deck between readings */
export interface PhysicalCardState {
  cardId: string;
  isReversed: boolean;
  /** Position number (1..78) assigned after the most recent shuffle — pure spatial index, never bound to a fixed card */
  deckNumber?: number;
}

export interface PlacedCard {
  slotId: string;
  cardId: string;
  isReversed: boolean;
  isRevealed: boolean;
  x: number;
  y: number;
  rotation: number;
  microTilt: number;
  zIndex: number;
  customLabel?: string;
  note?: string;
  isClarifier?: boolean;
}

export type ReadingMode = 'ritual' | 'physical';

export type OutcomeStatus = 'pending' | 'verified' | 'partial' | 'revised';

export interface ReadingRecord {
  id: string;
  createdAt: number;
  updatedAt: number;
  question: string;
  querent?: string;
  traditionId?: TarotTraditionId;
  deckSkinId?: string;
  spreadId: string;
  spreadNameZh: string;
  spreadNameEn: string;
  mode: ReadingMode;
  cards: PlacedCard[];
  interpretation: string;
  outcomeReflection: string;
  outcomeStatus: OutcomeStatus;
  tags: string[];
}

/** 4 cohesive software design languages (matte dark, cotton paper, tactile green baize, Swiss minimal) */
export type AppSkinId = 'inkstone' | 'rag-paper' | 'baize' | 'porcelain';

export type UiScale = 'compact' | 'standard' | 'large';

/** Built-in commercial-safe deck finishes across all 3 authoritative traditions */
export type BuiltinDeckSkinId =
  | 'centennial-1909'
  | 'pam-a-1909'
  | 'etching-mono'
  | 'marseille-dodal'
  | 'marseille-conver'
  | 'marseille-besancon'
  | 'sola-busca-brera'
  | 'sola-busca-copper';

export type CardBackStyle =
  | 'atelier-gilt'
  | 'centennial-botanical'
  | 'pam-a-crackle'
  | 'walnut-minimal'
  | 'custom';

/** Extensible custom deck plugin stored offline in IndexedDB */
export interface CustomDeckSkin {
  id: string;
  name: string;
  author?: string;
  createdAt: number;
  /** Base treatment for cards that haven't been overridden individually */
  fallbackFilter: BuiltinDeckSkinId;
  /** Optional custom 180°-symmetrical back image (data URL or relative URL) */
  backImage?: string;
  /** Map of TarotCard.id -> image data URL / URL */
  cardImages: Record<string, string>;
}

export interface AppSettings {
  language: AppLanguage;
  skin: AppSkinId;
  traditionId: TarotTraditionId;
  deckSkinId: string; // BuiltinDeckSkinId or CustomDeckSkin.id
  cardBackStyle: CardBackStyle;
  allowReversals: boolean;
  soundEnabled: boolean;
  reducedMotion: boolean;
  showTableTexture: boolean;
  /** Ambient drifting card-gallery backdrop shown before shuffling/drawing */
  showAmbientBackdrop: boolean;
  uiScale?: UiScale;
  /** Allows minimalist users to dismiss top-right Home fullscreen/install pills */
  hideHomeUtilityPills?: boolean;
  /** Allows users to hide the quick language button in the navigation bar */
  hideNavLanguageButton?: boolean;
  /** True after the user has explicitly selected their UI language (used on first launch in native Android APK) */
  hasChosenLanguage?: boolean;
  /** True after the user has completed or dismissed the first-run guide */
  hasCompletedOnboarding?: boolean;
}

export type AppView = 'table' | 'journal' | 'compendium' | 'studio';
