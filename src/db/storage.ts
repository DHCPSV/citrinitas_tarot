import Dexie, { type EntityTable } from 'dexie';
import type {
  AppSettings,
  CustomDeckSkin,
  PhysicalCardState,
  ReadingRecord,
  SpreadTemplate,
} from '../types/tarot';

export const DEFAULT_SETTINGS: AppSettings = {
  language: 'zh',
  skin: 'baize',
  traditionId: 'rws',
  deckSkinId: 'centennial-1909',
  cardBackStyle: 'atelier-gilt',
  allowReversals: true,
  soundEnabled: true,
  reducedMotion: false,
  showTableTexture: true,
  showAmbientBackdrop: true,
  uiScale: 'standard',
  hideHomeUtilityPills: false,
  hideNavLanguageButton: false,
  hasChosenLanguage: false,
  hasCompletedOnboarding: false,
};

interface SettingEntry {
  key: string;
  value: AppSettings;
}

interface CardNoteEntry {
  cardId: string;
  note: string;
  updatedAt: number;
}

interface PhysicalDeckEntry {
  key: string;
  cards: PhysicalCardState[];
  updatedAt: number;
}

class ArcanaDatabase extends Dexie {
  readings!: EntityTable<ReadingRecord, 'id'>;
  customSpreads!: EntityTable<SpreadTemplate, 'id'>;
  customDecks!: EntityTable<CustomDeckSkin, 'id'>;
  cardNotes!: EntityTable<CardNoteEntry, 'cardId'>;
  deckState!: EntityTable<PhysicalDeckEntry, 'key'>;
  settings!: EntityTable<SettingEntry, 'key'>;

  constructor() {
    super('ArcanaTarotAtelierDB');
    this.version(1).stores({
      readings: 'id, createdAt, spreadId, outcomeStatus, *tags',
      customSpreads: 'id, nameZh',
      settings: 'key',
    });
    this.version(2).stores({
      readings: 'id, createdAt, spreadId, outcomeStatus, *tags',
      customSpreads: 'id, nameZh',
      customDecks: 'id, name, createdAt',
      settings: 'key',
    });
    this.version(3).stores({
      readings: 'id, createdAt, spreadId, outcomeStatus, *tags',
      customSpreads: 'id, nameZh',
      customDecks: 'id, name, createdAt',
      cardNotes: 'cardId, updatedAt',
      settings: 'key',
    });
    this.version(4).stores({
      readings: 'id, createdAt, spreadId, outcomeStatus, *tags',
      customSpreads: 'id, nameZh',
      customDecks: 'id, name, createdAt',
      cardNotes: 'cardId, updatedAt',
      deckState: 'key, updatedAt',
      settings: 'key',
    });
  }
}

export const db = new ArcanaDatabase();

export async function loadSettings(): Promise<AppSettings> {
  try {
    const entry = await db.settings.get('app-settings');
    if (entry?.value) {
      // Migrate v1 settings gracefully if present
      const raw = entry.value as Partial<AppSettings> & {
        theme?: 'obsidian' | 'vellum';
        deckColorProfile?: 'centennial' | 'original1909';
      };
      const migratedSkin =
        raw.skin ?? (raw.theme === 'vellum' ? 'rag-paper' : DEFAULT_SETTINGS.skin);
      const rawDeck =
        raw.deckSkinId ??
        (raw.deckColorProfile === 'original1909' ? 'pam-a-1909' : DEFAULT_SETTINGS.deckSkinId);
      const migratedDeck = rawDeck === 'marseille-cbd' ? 'marseille-conver' : rawDeck;
      return {
        ...DEFAULT_SETTINGS,
        ...raw,
        skin: migratedSkin,
        deckSkinId: migratedDeck,
      };
    }
  } catch {
    // fallback
  }
  try {
    const raw = localStorage.getItem('arcana-settings-v2');
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppSettings>;
      if (parsed.deckSkinId === 'marseille-cbd') parsed.deckSkinId = 'marseille-conver';
      return { ...DEFAULT_SETTINGS, ...parsed };
    }
  } catch {
    // ignore
  }
  return DEFAULT_SETTINGS;
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  try {
    await db.settings.put({ key: 'app-settings', value: settings });
  } catch {
    // fallback
  }
  try {
    localStorage.setItem('arcana-settings-v2', JSON.stringify(settings));
  } catch {
    // ignore
  }
}

export async function listReadings(): Promise<ReadingRecord[]> {
  return db.readings.orderBy('createdAt').reverse().toArray();
}

export async function upsertReading(record: ReadingRecord): Promise<void> {
  await db.readings.put(record);
}

export async function deleteReading(id: string): Promise<void> {
  await db.readings.delete(id);
}

export async function listCustomSpreads(): Promise<SpreadTemplate[]> {
  return db.customSpreads.toArray();
}

export async function saveCustomSpread(spread: SpreadTemplate): Promise<void> {
  await db.customSpreads.put({ ...spread, isCustom: true });
}

export async function deleteCustomSpread(id: string): Promise<void> {
  await db.customSpreads.delete(id);
}

export async function listCustomDecks(): Promise<CustomDeckSkin[]> {
  return db.customDecks.orderBy('createdAt').reverse().toArray();
}

export async function saveCustomDeck(deck: CustomDeckSkin): Promise<void> {
  await db.customDecks.put(deck);
}

export async function deleteCustomDeck(id: string): Promise<void> {
  await db.customDecks.delete(id);
}

export async function loadCardPersonalNote(cardId: string): Promise<string> {
  try {
    const entry = await db.cardNotes.get(cardId);
    return entry?.note ?? '';
  } catch {
    return '';
  }
}

export async function saveCardPersonalNote(cardId: string, note: string): Promise<void> {
  try {
    await db.cardNotes.put({ cardId, note, updatedAt: Date.now() });
  } catch {
    // ignore
  }
}

export async function loadPhysicalDeckState(): Promise<PhysicalCardState[] | null> {
  try {
    const entry = await db.deckState.get('primary-78');
    if (entry?.cards && entry.cards.length === 78) return entry.cards;
  } catch {
    // fallback
  }
  return null;
}

export async function savePhysicalDeckState(cards: PhysicalCardState[]): Promise<void> {
  try {
    await db.deckState.put({ key: 'primary-78', cards, updatedAt: Date.now() });
  } catch {
    // ignore
  }
}

export interface BackupPayload {
  version: 3;
  exportedAt: number;
  readings: ReadingRecord[];
  customSpreads: SpreadTemplate[];
  customDecks?: CustomDeckSkin[];
  cardNotes?: CardNoteEntry[];
  settings: AppSettings;
}

export async function exportFullBackup(): Promise<BackupPayload> {
  const [readings, customSpreads, customDecks, cardNotes, settings] = await Promise.all([
    listReadings(),
    listCustomSpreads(),
    listCustomDecks(),
    db.cardNotes.toArray(),
    loadSettings(),
  ]);
  return {
    version: 3,
    exportedAt: Date.now(),
    readings,
    customSpreads,
    customDecks,
    cardNotes,
    settings,
  };
}

export async function importFullBackup(
  payload: Partial<BackupPayload> & { version?: number }
): Promise<{ importedReadings: number; importedSpreads: number; importedDecks: number }> {
  if (!payload || !Array.isArray(payload.readings)) {
    throw new Error('备份文件格式不正确');
  }
  let importedSpreads = 0;
  let importedDecks = 0;
  await db.transaction(
    'rw',
    db.readings,
    db.customSpreads,
    db.customDecks,
    db.cardNotes,
    async () => {
      for (const r of payload.readings ?? []) {
        if (r?.id && Array.isArray(r.cards)) {
          await db.readings.put(r);
        }
      }
      for (const s of payload.customSpreads ?? []) {
        if (s?.id && Array.isArray(s.slots)) {
          await db.customSpreads.put({ ...s, isCustom: true });
          importedSpreads += 1;
        }
      }
      for (const d of payload.customDecks ?? []) {
        if (d?.id && d.name) {
          await db.customDecks.put(d);
          importedDecks += 1;
        }
      }
      for (const n of payload.cardNotes ?? []) {
        if (n?.cardId && typeof n.note === 'string') {
          await db.cardNotes.put(n);
        }
      }
    }
  );
  return {
    importedReadings: payload.readings.length,
    importedSpreads,
    importedDecks,
  };
}

/** Resize an uploaded image file to crisp tarot cardstock resolution (~600px wide WebP/JPEG) for compact IndexedDB storage */
export function compressImageFileToDataUrl(file: File, maxWidth = 640): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('读取图片失败'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('不支持的图片格式'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/webp', 0.86));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}
