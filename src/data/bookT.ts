import type { AppLanguage } from '../i18n/translations';

/**
 * Hermetic Order of the Golden Dawn — "Book T" (S.L. MacGregor Mathers, c. 1888, Public Domain)
 * Original work language: English ('en').
 * Stored cleanly per locale so each UI language renders pure native text by default,
 * with a direct toggle back to the book's original language ('en') whenever UI lang !== 'en'.
 */
export interface BookTEntry {
  titleEn: string;
  titleZh: string;
  sephirahEn: string;
  sephirahZh: string;
}

const SEPHIROTH_EN: Record<number, string> = {
  1: '1 · Kether (Crown)',
  2: '2 · Chokmah (Wisdom)',
  3: '3 · Binah (Understanding)',
  4: '4 · Chesed (Mercy)',
  5: '5 · Geburah (Severity)',
  6: '6 · Tiphareth (Beauty)',
  7: '7 · Netzach (Victory)',
  8: '8 · Hod (Splendour)',
  9: '9 · Yesod (Foundation)',
  10: '10 · Malkuth (Kingdom)',
};

const SEPHIROTH_ZH: Record<number, string> = {
  1: '第 1 质点 · 王冠',
  2: '第 2 质点 · 智慧',
  3: '第 3 质点 · 理解',
  4: '第 4 质点 · 慈悲',
  5: '第 5 质点 · 严厉',
  6: '第 6 质点 · 美丽',
  7: '第 7 质点 · 胜利',
  8: '第 8 质点 · 荣光',
  9: '第 9 质点 · 基础',
  10: '第 10 质点 · 王国',
};

export const BOOK_T: Record<string, BookTEntry> = {
  // 22 Major Arcana
  'major-00': { titleEn: 'The Spirit of Aether', titleZh: '以太之灵', sephirahEn: 'Path 11 · Kether → Chokmah', sephirahZh: '第 11 路径 · 王冠 → 智慧' },
  'major-01': { titleEn: 'The Magus of Power', titleZh: '力量之术士', sephirahEn: 'Path 12 · Kether → Binah', sephirahZh: '第 12 路径 · 王冠 → 理解' },
  'major-02': { titleEn: 'The Priestess of the Silver Star', titleZh: '银星女祭司', sephirahEn: 'Path 13 · Kether → Tiphareth', sephirahZh: '第 13 路径 · 王冠 → 美丽' },
  'major-03': { titleEn: 'The Daughter of the Mighty Ones', titleZh: '大能者之女', sephirahEn: 'Path 14 · Chokmah → Binah', sephirahZh: '第 14 路径 · 智慧 → 理解' },
  'major-04': { titleEn: 'Son of the Morning, Chief among the Mighty', titleZh: '晨星之子 · 众强之首', sephirahEn: 'Path 15 · Chokmah → Tiphareth', sephirahZh: '第 15 路径 · 智慧 → 美丽' },
  'major-05': { titleEn: 'The Magus of the Eternal', titleZh: '永恒之导师', sephirahEn: 'Path 16 · Chokmah → Chesed', sephirahZh: '第 16 路径 · 智慧 → 慈悲' },
  'major-06': { titleEn: 'The Children of the Voice; Oracle of the Mighty Gods', titleZh: '圣音之子 · 众神神谕', sephirahEn: 'Path 17 · Binah → Tiphareth', sephirahZh: '第 17 路径 · 理解 → 美丽' },
  'major-07': { titleEn: 'The Child of the Powers of the Waters; Lord of the Triumph of Light', titleZh: '水力之子 · 光明凯旋之主', sephirahEn: 'Path 18 · Binah → Geburah', sephirahZh: '第 18 路径 · 理解 → 严厉' },
  'major-08': { titleEn: 'The Daughter of the Flaming Sword', titleZh: '烈焰之剑的女儿', sephirahEn: 'Path 19 · Chesed → Geburah', sephirahZh: '第 19 路径 · 慈悲 → 严厉' },
  'major-09': { titleEn: 'The Magus of the Voice of Power; Prophet of the Eternal', titleZh: '力量之音的术士 · 永恒先知', sephirahEn: 'Path 20 · Chesed → Tiphareth', sephirahZh: '第 20 路径 · 慈悲 → 美丽' },
  'major-10': { titleEn: 'The Lord of the Forces of Life', titleZh: '生命原力之主', sephirahEn: 'Path 21 · Chesed → Netzach', sephirahZh: '第 21 路径 · 慈悲 → 胜利' },
  'major-11': { titleEn: 'The Daughter of the Lords of Truth; Ruler of the Balance', titleZh: '真理诸主之女 · 天平执掌者', sephirahEn: 'Path 22 · Geburah → Tiphareth', sephirahZh: '第 22 路径 · 严厉 → 美丽' },
  'major-12': { titleEn: 'The Spirit of the Mighty Waters', titleZh: '浩瀚水域之灵', sephirahEn: 'Path 23 · Geburah → Hod', sephirahZh: '第 23 路径 · 严厉 → 荣光' },
  'major-13': { titleEn: 'The Child of the Great Transformers; Lord of the Gate of Death', titleZh: '大蜕变者之子 · 死亡之门主宰', sephirahEn: 'Path 24 · Tiphareth → Netzach', sephirahZh: '第 24 路径 · 美丽 → 胜利' },
  'major-14': { titleEn: 'The Daughter of the Reconcilers; Bringer-Forth of Life', titleZh: '调和者之女 · 生命催生者', sephirahEn: 'Path 25 · Tiphareth → Yesod', sephirahZh: '第 25 路径 · 美丽 → 基础' },
  'major-15': { titleEn: 'The Lord of the Gates of Matter; Child of the Forces of Time', titleZh: '物质之门主宰 · 时间之力之子', sephirahEn: 'Path 26 · Tiphareth → Hod', sephirahZh: '第 26 路径 · 美丽 → 荣光' },
  'major-16': { titleEn: 'The Lord of the Hosts of the Mighty', titleZh: '大能军势之主', sephirahEn: 'Path 27 · Netzach → Hod', sephirahZh: '第 27 路径 · 胜利 → 荣光' },
  'major-17': { titleEn: 'The Daughter of the Firmament; Dweller between the Waters', titleZh: '苍穹之女 · 居于诸水之间者', sephirahEn: 'Path 28 · Netzach → Yesod', sephirahZh: '第 28 路径 · 胜利 → 基础' },
  'major-18': { titleEn: 'The Ruler of Flux and Reflux; Child of the Sons of the Mighty', titleZh: '潮汐涨落之主', sephirahEn: 'Path 29 · Netzach → Malkuth', sephirahZh: '第 29 路径 · 胜利 → 王国' },
  'major-19': { titleEn: 'The Lord of the Fire of the World', titleZh: '世界之火主宰', sephirahEn: 'Path 30 · Hod → Yesod', sephirahZh: '第 30 路径 · 荣光 → 基础' },
  'major-20': { titleEn: 'The Spirit of the Primal Fire', titleZh: '原初之火的灵', sephirahEn: 'Path 31 · Hod → Malkuth', sephirahZh: '第 31 路径 · 荣光 → 王国' },
  'major-21': { titleEn: 'The Great One of the Night of Time', titleZh: '时间长夜之伟者', sephirahEn: 'Path 32 · Yesod → Malkuth', sephirahZh: '第 32 路径 · 基础 → 王国' },

  // Wands (Fire — Atziluth)
  'wands-01': { titleEn: 'The Root of the Powers of Fire', titleZh: '火之力量根源', sephirahEn: SEPHIROTH_EN[1], sephirahZh: SEPHIROTH_ZH[1] },
  'wands-02': { titleEn: 'Lord of Dominion', titleZh: '统御之主', sephirahEn: SEPHIROTH_EN[2], sephirahZh: SEPHIROTH_ZH[2] },
  'wands-03': { titleEn: 'Lord of Established Strength', titleZh: '稳固力量之主', sephirahEn: SEPHIROTH_EN[3], sephirahZh: SEPHIROTH_ZH[3] },
  'wands-04': { titleEn: 'Lord of Perfected Work', titleZh: '圆满成就之主', sephirahEn: SEPHIROTH_EN[4], sephirahZh: SEPHIROTH_ZH[4] },
  'wands-05': { titleEn: 'Lord of Strife', titleZh: '争斗之主', sephirahEn: SEPHIROTH_EN[5], sephirahZh: SEPHIROTH_ZH[5] },
  'wands-06': { titleEn: 'Lord of Victory', titleZh: '胜利之主', sephirahEn: SEPHIROTH_EN[6], sephirahZh: SEPHIROTH_ZH[6] },
  'wands-07': { titleEn: 'Lord of Valour', titleZh: '勇毅之主', sephirahEn: SEPHIROTH_EN[7], sephirahZh: SEPHIROTH_ZH[7] },
  'wands-08': { titleEn: 'Lord of Swiftness', titleZh: '迅捷之主', sephirahEn: SEPHIROTH_EN[8], sephirahZh: SEPHIROTH_ZH[8] },
  'wands-09': { titleEn: 'Lord of Great Strength', titleZh: '大力量之主', sephirahEn: SEPHIROTH_EN[9], sephirahZh: SEPHIROTH_ZH[9] },
  'wands-10': { titleEn: 'Lord of Oppression', titleZh: '压迫之主', sephirahEn: SEPHIROTH_EN[10], sephirahZh: SEPHIROTH_ZH[10] },
  'wands-11': { titleEn: 'Princess of the Shining Flame', titleZh: '耀焰公主（火中之土）', sephirahEn: 'Malkuth of Atziluth', sephirahZh: '原初界之王国' },
  'wands-12': { titleEn: 'Prince of the Chariot of Fire', titleZh: '火焰战车王子（火中之火）', sephirahEn: 'Tiphareth of Atziluth', sephirahZh: '原初界之美丽' },
  'wands-13': { titleEn: 'Queen of the Thrones of Flame', titleZh: '火焰宝座皇后（火中之水）', sephirahEn: 'Binah of Atziluth', sephirahZh: '原初界之理解' },
  'wands-14': { titleEn: 'Lord of the Flame and Lightning', titleZh: '烈焰与雷电之王（火中之风）', sephirahEn: 'Chokmah of Atziluth', sephirahZh: '原初界之智慧' },

  // Cups (Water — Briah)
  'cups-01': { titleEn: 'The Root of the Powers of Water', titleZh: '水之力量根源', sephirahEn: SEPHIROTH_EN[1], sephirahZh: SEPHIROTH_ZH[1] },
  'cups-02': { titleEn: 'Lord of Love', titleZh: '爱之主', sephirahEn: SEPHIROTH_EN[2], sephirahZh: SEPHIROTH_ZH[2] },
  'cups-03': { titleEn: 'Lord of Abundance', titleZh: '丰饶之主', sephirahEn: SEPHIROTH_EN[3], sephirahZh: SEPHIROTH_ZH[3] },
  'cups-04': { titleEn: 'Lord of Blended Pleasure', titleZh: '混杂欢愉之主', sephirahEn: SEPHIROTH_EN[4], sephirahZh: SEPHIROTH_ZH[4] },
  'cups-05': { titleEn: 'Lord of Loss in Pleasure', titleZh: '欢愉失落之主', sephirahEn: SEPHIROTH_EN[5], sephirahZh: SEPHIROTH_ZH[5] },
  'cups-06': { titleEn: 'Lord of Pleasure', titleZh: '愉悦之主', sephirahEn: SEPHIROTH_EN[6], sephirahZh: SEPHIROTH_ZH[6] },
  'cups-07': { titleEn: 'Lord of Illusory Success', titleZh: '虚幻成功之主', sephirahEn: SEPHIROTH_EN[7], sephirahZh: SEPHIROTH_ZH[7] },
  'cups-08': { titleEn: 'Lord of Abandoned Success', titleZh: '舍弃成功之主', sephirahEn: SEPHIROTH_EN[8], sephirahZh: SEPHIROTH_ZH[8] },
  'cups-09': { titleEn: 'Lord of Material Happiness', titleZh: '世俗幸福之主', sephirahEn: SEPHIROTH_EN[9], sephirahZh: SEPHIROTH_ZH[9] },
  'cups-10': { titleEn: 'Lord of Perfected Success', titleZh: '圆满成功之主', sephirahEn: SEPHIROTH_EN[10], sephirahZh: SEPHIROTH_ZH[10] },
  'cups-11': { titleEn: 'Princess of the Waters; Lotus of the Palace of Floods', titleZh: '流水公主（水中之土）', sephirahEn: 'Malkuth of Briah', sephirahZh: '创造界之王国' },
  'cups-12': { titleEn: 'Prince of the Chariot of the Waters', titleZh: '水流战车王子（水中之火）', sephirahEn: 'Tiphareth of Briah', sephirahZh: '创造界之美丽' },
  'cups-13': { titleEn: 'Queen of the Thrones of the Waters', titleZh: '水域宝座皇后（水中之水）', sephirahEn: 'Binah of Briah', sephirahZh: '创造界之理解' },
  'cups-14': { titleEn: 'Lord of the Waves and the Waters', titleZh: '波涛与水域之王（水中之风）', sephirahEn: 'Chokmah of Briah', sephirahZh: '创造界之智慧' },

  // Swords (Air — Yetzirah)
  'swords-01': { titleEn: 'The Root of the Powers of Air', titleZh: '风之力量根源', sephirahEn: SEPHIROTH_EN[1], sephirahZh: SEPHIROTH_ZH[1] },
  'swords-02': { titleEn: 'Lord of Peace Restored', titleZh: '复归平静之主', sephirahEn: SEPHIROTH_EN[2], sephirahZh: SEPHIROTH_ZH[2] },
  'swords-03': { titleEn: 'Lord of Sorrow', titleZh: '哀伤之主', sephirahEn: SEPHIROTH_EN[3], sephirahZh: SEPHIROTH_ZH[3] },
  'swords-04': { titleEn: 'Lord of Rest from Strife', titleZh: '休战安息之主', sephirahEn: SEPHIROTH_EN[4], sephirahZh: SEPHIROTH_ZH[4] },
  'swords-05': { titleEn: 'Lord of Defeat', titleZh: '挫败之主', sephirahEn: SEPHIROTH_EN[5], sephirahZh: SEPHIROTH_ZH[5] },
  'swords-06': { titleEn: 'Lord of Earned Success', titleZh: '历练有成之主', sephirahEn: SEPHIROTH_EN[6], sephirahZh: SEPHIROTH_ZH[6] },
  'swords-07': { titleEn: 'Lord of Unstable Effort', titleZh: '不稳努力之主', sephirahEn: SEPHIROTH_EN[7], sephirahZh: SEPHIROTH_ZH[7] },
  'swords-08': { titleEn: 'Lord of Shortened Force', titleZh: '受限力量之主', sephirahEn: SEPHIROTH_EN[8], sephirahZh: SEPHIROTH_ZH[8] },
  'swords-09': { titleEn: 'Lord of Despair and Cruelty', titleZh: '绝望与残酷之主', sephirahEn: SEPHIROTH_EN[9], sephirahZh: SEPHIROTH_ZH[9] },
  'swords-10': { titleEn: 'Lord of Ruin', titleZh: '倾覆之主', sephirahEn: SEPHIROTH_EN[10], sephirahZh: SEPHIROTH_ZH[10] },
  'swords-11': { titleEn: 'Princess of the Rushing Winds', titleZh: '疾风公主（风中之土）', sephirahEn: 'Malkuth of Yetzirah', sephirahZh: '形成界之王国' },
  'swords-12': { titleEn: 'Prince of the Chariot of the Winds', titleZh: '疾风战车王子（风中之火）', sephirahEn: 'Tiphareth of Yetzirah', sephirahZh: '形成界之美丽' },
  'swords-13': { titleEn: 'Queen of the Thrones of Air', titleZh: '气之宝座皇后（风中之水）', sephirahEn: 'Binah of Yetzirah', sephirahZh: '形成界之理解' },
  'swords-14': { titleEn: 'Lord of the Winds and the Breezes', titleZh: '狂风与清风之王（风中之风）', sephirahEn: 'Chokmah of Yetzirah', sephirahZh: '形成界之智慧' },

  // Pentacles (Earth — Assiah)
  'pentacles-01': { titleEn: 'The Root of the Powers of Earth', titleZh: '土之力量根源', sephirahEn: SEPHIROTH_EN[1], sephirahZh: SEPHIROTH_ZH[1] },
  'pentacles-02': { titleEn: 'Lord of Harmonious Change', titleZh: '和谐变动之主', sephirahEn: SEPHIROTH_EN[2], sephirahZh: SEPHIROTH_ZH[2] },
  'pentacles-03': { titleEn: 'Lord of Material Works', titleZh: '物质工巧之主', sephirahEn: SEPHIROTH_EN[3], sephirahZh: SEPHIROTH_ZH[3] },
  'pentacles-04': { titleEn: 'Lord of Earthly Power', titleZh: '尘世权力之主', sephirahEn: SEPHIROTH_EN[4], sephirahZh: SEPHIROTH_ZH[4] },
  'pentacles-05': { titleEn: 'Lord of Material Trouble', titleZh: '物质困顿之主', sephirahEn: SEPHIROTH_EN[5], sephirahZh: SEPHIROTH_ZH[5] },
  'pentacles-06': { titleEn: 'Lord of Material Success', titleZh: '物质顺遂之主', sephirahEn: SEPHIROTH_EN[6], sephirahZh: SEPHIROTH_ZH[6] },
  'pentacles-07': { titleEn: 'Lord of Success Unfulfilled', titleZh: '未竟之功之主', sephirahEn: SEPHIROTH_EN[7], sephirahZh: SEPHIROTH_ZH[7] },
  'pentacles-08': { titleEn: 'Lord of Prudence', titleZh: '审慎勤谨之主', sephirahEn: SEPHIROTH_EN[8], sephirahZh: SEPHIROTH_ZH[8] },
  'pentacles-09': { titleEn: 'Lord of Material Gain', titleZh: '物质收获之主', sephirahEn: SEPHIROTH_EN[9], sephirahZh: SEPHIROTH_ZH[9] },
  'pentacles-10': { titleEn: 'Lord of Wealth', titleZh: '富足之主', sephirahEn: SEPHIROTH_EN[10], sephirahZh: SEPHIROTH_ZH[10] },
  'pentacles-11': { titleEn: 'Princess of the Echoing Hills; Rose of the Palace of Earth', titleZh: '回响山丘公主（土中之土）', sephirahEn: 'Malkuth of Assiah', sephirahZh: '物质界之王国' },
  'pentacles-12': { titleEn: 'Prince of the Chariot of Earth', titleZh: '大地战车王子（土中之火）', sephirahEn: 'Tiphareth of Assiah', sephirahZh: '物质界之美丽' },
  'pentacles-13': { titleEn: 'Queen of the Thrones of Earth', titleZh: '大地宝座皇后（土中之水）', sephirahEn: 'Binah of Assiah', sephirahZh: '物质界之理解' },
  'pentacles-14': { titleEn: 'Lord of the Wide and Fertile Land', titleZh: '广袤沃土之王（土中之风）', sephirahEn: 'Chokmah of Assiah', sephirahZh: '物质界之智慧' },
};

export function resolveBookT(
  cardId: string,
  lang: AppLanguage,
  showOriginalSource: boolean
): { title: string; sephirah: string; isOriginal: boolean } | null {
  const entry = BOOK_T[cardId];
  if (!entry) return null;
  const useOriginal = showOriginalSource || lang === 'en';
  return {
    title: useOriginal ? entry.titleEn : entry.titleZh,
    sephirah: lang === 'en' ? entry.sephirahEn : entry.sephirahZh,
    isOriginal: useOriginal,
  };
}
