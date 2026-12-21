import type { AppLanguage } from '../i18n/translations';
import { WAITE_1910, type Waite1910Entry } from './waite1910';
import { WAITE_1910_ZH } from './waite1910.zh';

/**
 * Multi-Language Primary-Source Literature Registry.
 * Designed so adding future UI languages (e.g., Arabic 'ar', Japanese 'ja', French 'fr')
 * automatically renders the localized translation by default and offers a single toggle
 * back to each work's own native original language (originalLang), never cross-mixing
 * unrelated third languages.
 */
export interface PrimarySourceWorkMeta {
  id: string;
  originalLang: AppLanguage;
  originalLangNativeLabel: string;
  year: number;
}

export const WAITE_1910_WORK: PrimarySourceWorkMeta = {
  id: 'waite-pictorial-key-1910',
  originalLang: 'en',
  originalLangNativeLabel: 'English',
  year: 1910,
};

export const BOOK_T_WORK: PrimarySourceWorkMeta = {
  id: 'golden-dawn-book-t-1888',
  originalLang: 'en',
  originalLangNativeLabel: 'English',
  year: 1888,
};

const WAITE_1910_TRANSLATIONS: Partial<Record<AppLanguage, Record<string, Waite1910Entry>>> = {
  zh: WAITE_1910_ZH,
  en: WAITE_1910,
};

export function resolveWaite1910(
  cardId: string,
  uiLang: AppLanguage,
  showOriginalSource: boolean
): {
  entry: Waite1910Entry;
  isShowingOriginal: boolean;
  canToggleOriginal: boolean;
  originalLangLabel: string;
} | null {
  const original = WAITE_1910[cardId];
  if (!original) return null;

  const isNativeOriginal = uiLang === WAITE_1910_WORK.originalLang;
  if (isNativeOriginal || showOriginalSource) {
    return {
      entry: original,
      isShowingOriginal: true,
      canToggleOriginal: !isNativeOriginal,
      originalLangLabel: WAITE_1910_WORK.originalLangNativeLabel,
    };
  }

  const localized = WAITE_1910_TRANSLATIONS[uiLang]?.[cardId];
  return {
    entry: localized ?? original,
    isShowingOriginal: !localized,
    canToggleOriginal: Boolean(localized),
    originalLangLabel: WAITE_1910_WORK.originalLangNativeLabel,
  };
}

/**
 * Clean native-locale correspondence formatter.
 * Ensures English mode never displays Chinese fragments and Chinese mode never mixes raw English.
 */
export function formatCardAstrology(raw: string, lang: AppLanguage): string {
  const parts = raw.split(' · ');
  if (parts.length >= 2) {
    return lang === 'en' ? parts[1].trim() : parts[0].trim();
  }
  return raw;
}
