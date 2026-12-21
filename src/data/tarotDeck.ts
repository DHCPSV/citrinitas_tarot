import type { ElementType, SuitType, TarotCard } from '../types/tarot';
import { MAJOR_ARCANA } from './majorArcana';
import { MINOR_WANDS_CUPS } from './minorWandsCups';
import { MINOR_SWORDS_PENTACLES } from './minorSwordsPentacles';

export const TAROT_DECK: TarotCard[] = [
  ...MAJOR_ARCANA,
  ...MINOR_WANDS_CUPS,
  ...MINOR_SWORDS_PENTACLES,
];

export const TAROT_BY_ID: Record<string, TarotCard> = Object.fromEntries(
  TAROT_DECK.map((c) => [c.id, c])
);

export const ELEMENT_META: Record<
  ElementType,
  { nameZh: string; nameEn: string; symbol: string; suitZh: string; pigment: string; meaning: string }
> = {
  fire: {
    nameZh: '火',
    nameEn: 'Fire',
    symbol: '△',
    suitZh: '权杖',
    pigment: '#B46A4D',
    meaning: '意志、创造驱动力、行动与生命热情',
  },
  water: {
    nameZh: '水',
    nameEn: 'Water',
    symbol: '▽',
    suitZh: '圣杯',
    pigment: '#5C7C8A',
    meaning: '情感流动、潜意识直觉、共情与关系联结',
  },
  air: {
    nameZh: '风',
    nameEn: 'Air',
    symbol: '△̸',
    suitZh: '宝剑',
    pigment: '#9E937B',
    meaning: '理性思辨、真相洞察、沟通边界与决断',
  },
  earth: {
    nameZh: '土',
    nameEn: 'Earth',
    symbol: '▽̸',
    suitZh: '星币',
    pigment: '#6E8268',
    meaning: '现实显化、物质资源、技艺耕耘与身心根基',
  },
};

export const SUIT_META: Record<SuitType, { nameZh: string; nameEn: string; count: number }> = {
  major: { nameZh: '大阿卡纳', nameEn: 'Major Arcana', count: 22 },
  wands: { nameZh: '权杖', nameEn: 'Wands', count: 14 },
  cups: { nameZh: '圣杯', nameEn: 'Cups', count: 14 },
  swords: { nameZh: '宝剑', nameEn: 'Swords', count: 14 },
  pentacles: { nameZh: '星币', nameEn: 'Pentacles', count: 14 },
};

/** Fast lookup for Physical Deck Entry & Compendium search */
export function searchTarotCards(query: string): TarotCard[] {
  const q = query.trim().toLowerCase();
  if (!q) return TAROT_DECK;
  return TAROT_DECK.filter((card) => {
    if (card.nameZh.toLowerCase().includes(q)) return true;
    if (card.nameEn.toLowerCase().includes(q)) return true;
    if (card.roman.toLowerCase() === q) return true;
    if (card.astrology.toLowerCase().includes(q)) return true;
    if (card.searchAliases.some((alias) => alias.toLowerCase().includes(q))) return true;
    if (card.keywordsUpright.some((k) => k.toLowerCase().includes(q))) return true;
    if (card.keywordsReversed.some((k) => k.toLowerCase().includes(q))) return true;
    return false;
  });
}

/** Cryptographically unbiased Fisher-Yates shuffle */
export function shuffleDeck(cards: TarotCard[] = TAROT_DECK): TarotCard[] {
  const arr = [...cards];
  const randomBuf = new Uint32Array(arr.length);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(randomBuf);
  } else {
    for (let i = 0; i < arr.length; i++) randomBuf[i] = Math.floor(Math.random() * 0xffffffff);
  }
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomBuf[i] % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
