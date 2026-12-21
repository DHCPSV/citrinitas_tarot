import type { AppLanguage, AppSkinId, CardBackStyle } from '../types/tarot';

export interface AppSkinDefinition {
  id: AppSkinId;
  name: Record<AppLanguage, string>;
  styleTag: Record<AppLanguage, string>;
  themeColor: string;
  isDark: boolean;
  isTactile: boolean;
  swatches: [string, string, string];
}

export const APP_SKINS: AppSkinDefinition[] = [
  {
    id: 'baize',
    name: {
      zh: '绿毡牌桌',
      en: 'Heritage Baize',
      ja: '深緑フェルト',
      fr: 'Tapis Vert Classique',
      es: 'Tapete Verde',
      de: 'Klassisches Filztuch',
    },
    styleTag: {
      zh: '古典拟物',
      en: 'Tactile Felt',
      ja: '古典フェルト',
      fr: 'Feutre tactile',
      es: 'Fieltro táctil',
      de: 'Taktiler Filz',
    },
    themeColor: '#0f1a16',
    isDark: true,
    isTactile: true,
    swatches: ['#0f1a16', '#162620', '#c9a96d'],
  },
  {
    id: 'inkstone',
    name: {
      zh: '黑檀砚石',
      en: 'Ebony Slate',
      ja: '黒檀スレート',
      fr: 'Ardoise Ébène',
      es: 'Pizarra Ébano',
      de: 'Ebenholz-Schiefer',
    },
    styleTag: {
      zh: '深沉哑光',
      en: 'Matte Dark',
      ja: '重厚マット',
      fr: 'Sombre mat',
      es: 'Mate oscuro',
      de: 'Mattdunkel',
    },
    themeColor: '#141210',
    isDark: true,
    isTactile: true,
    swatches: ['#141210', '#1d1a17', '#c2a36c'],
  },
  {
    id: 'rag-paper',
    name: {
      zh: '手工棉纸',
      en: 'Rag Paper',
      ja: '手漉き綿紙',
      fr: 'Papier Chiffon',
      es: 'Papel Algodón',
      de: 'Büttenpapier',
    },
    styleTag: {
      zh: '书卷印本',
      en: 'Fine Press',
      ja: '活版装丁',
      fr: 'Édition d’art',
      es: 'Imprenta fina',
      de: 'Buchdruck',
    },
    themeColor: '#f1ece1',
    isDark: false,
    isTactile: true,
    swatches: ['#f1ece1', '#e7e0d2', '#8a6630'],
  },
  {
    id: 'porcelain',
    name: {
      zh: '素瓷极简',
      en: 'Porcelain',
      ja: '白磁ミニマル',
      fr: 'Porcelaine',
      es: 'Porcelana',
      de: 'Porzellan',
    },
    styleTag: {
      zh: '现代扁平',
      en: 'Swiss Flat',
      ja: 'スイス・フラット',
      fr: 'Épure suisse',
      es: 'Plano suizo',
      de: 'Schweizer Minimal',
    },
    themeColor: '#f8f7f5',
    isDark: false,
    isTactile: false,
    swatches: ['#f8f7f5', '#efeeeb', '#161616'],
  },
];

export const APP_SKIN_MAP: Record<AppSkinId, AppSkinDefinition> = Object.fromEntries(
  APP_SKINS.map((s) => [s.id, s])
) as Record<AppSkinId, AppSkinDefinition>;

export interface CardBackMeta {
  id: Exclude<CardBackStyle, 'custom'>;
  name: Record<AppLanguage, string>;
  summary: Record<AppLanguage, string>;
}

export const CARD_BACK_OPTIONS: CardBackMeta[] = [
  {
    id: 'atelier-gilt',
    name: {
      zh: '黑底黄铜罗盘',
      en: 'Gilt Compass',
      ja: '黒地真鍮コンパス',
      fr: 'Boussole Dorée',
      es: 'Brújula Dorada',
      de: 'Messing-Kompass',
    },
    summary: {
      zh: '180° 对称金线',
      en: 'Symmetrical brass',
      ja: '180°対称金線',
      fr: 'Laiton symétrique',
      es: 'Latón simétrico',
      de: 'Symmetrisches Messing',
    },
  },
  {
    id: 'walnut-minimal',
    name: {
      zh: '素面双线框',
      en: 'Monolith Frame',
      ja: '無地二重罫線',
      fr: 'Cadre Monolithe',
      es: 'Marco Monolito',
      de: 'Monolith-Rahmen',
    },
    summary: {
      zh: '建筑极简边框',
      en: 'Architectural rule',
      ja: '建築的ミニマル',
      fr: 'Filet architectural',
      es: 'Trazo arquitectónico',
      de: 'Architektonische Linie',
    },
  },
  {
    id: 'centennial-botanical',
    name: {
      zh: '世纪羊皮花格',
      en: 'Archival Lattice',
      ja: '羊皮紙ボタニカル',
      fr: 'Treillis d’Archive',
      es: 'Celosía de Archivo',
      de: 'Archiv-Gitter',
    },
    summary: {
      zh: '1909 草木纹饰',
      en: '1909 botanical',
      ja: '1909年植物文様',
      fr: 'Botanique 1909',
      es: 'Botánico 1909',
      de: 'Botanisch 1909',
    },
  },
  {
    id: 'pam-a-crackle',
    name: {
      zh: '1909 原版裂纹',
      en: 'Pam-A Crackle',
      ja: '1909年初版クラック',
      fr: 'Craquelé Pam-A',
      es: 'Craquelado Pam-A',
      de: 'Pam-A Krakelee',
    },
    summary: {
      zh: '首印陶土原背',
      en: 'Original terracotta',
      ja: '初版テラコッタ背',
      fr: 'Terre cuite 1909',
      es: 'Terracota 1909',
      de: 'Original-Terrakotta',
    },
  },
];
