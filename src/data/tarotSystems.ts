import type {
  AppLanguage,
  BuiltinDeckSkinId,
  CustomDeckSkin,
  TarotCard,
  TarotTraditionId,
} from '../types/tarot';
import { TAROT_BY_ID, TAROT_DECK } from './tarotDeck';

export interface TraditionEditionMeta {
  id: BuiltinDeckSkinId;
  traditionId: TarotTraditionId;
  /** Authentic physical card width / height ratio for zero-crop display */
  aspectRatio: number;
  /** Archival paper cardstock tone matching the historical scan edge */
  paperGround: string;
  name: Record<AppLanguage, string>;
  summary: Record<AppLanguage, string>;
  licenseCredit: string;
}

export interface TarotTraditionMeta {
  id: TarotTraditionId;
  year: string;
  colophonCode: string;
  defaultDeckSkinId: BuiltinDeckSkinId;
  /** Public-domain classical plate printed on the aluminum tin lid */
  tinArtwork: string;
  /** Photorealistic studio brushed-aluminum texture for the 3D tin chassis */
  tinMetalTexture: string;
  /** Secondary antique foil & kraft-seal aesthetic styling */
  tinMetalBg: string;
  tinMetalBorder: string;
  tinKraftSealBg: string;
  tinKraftSealInk: string;
  name: Record<AppLanguage, string>;
  subtitle: Record<AppLanguage, string>;
  lineageNote: Record<AppLanguage, string>;
  editions: TraditionEditionMeta[];
}

export const TAROT_TRADITIONS: TarotTraditionMeta[] = [
  {
    id: 'rws',
    year: '1909',
    colophonCode: '1909 · London',
    defaultDeckSkinId: 'centennial-1909',
    tinArtwork: './cards/rws-1909/19_Sun.jpg',
    tinMetalTexture: './textures/metal-champagne.jpg',
    tinMetalBg: 'linear-gradient(145deg, #4b473e 0%, #2b2823 48%, #3c3830 100%)',
    tinMetalBorder: 'rgba(218, 193, 138, 0.44)',
    tinKraftSealBg: '#d8c7a8',
    tinKraftSealInk: '#261e14',
    name: {
      zh: '韦特塔罗',
      en: 'Rider-Waite-Smith',
      ja: 'ウェイト版タロット',
      fr: 'Rider-Waite-Smith',
      es: 'Rider-Waite-Smith',
      de: 'Rider-Waite-Smith',
    },
    subtitle: {
      zh: '1909 英伦金色黎明全场景体系',
      en: '1909 Golden Dawn Scenic System',
      ja: '1909年 黄金の夜明け団・絵札体系',
      fr: 'Système scénique Golden Dawn (1909)',
      es: 'Sistema escénico Golden Dawn (1909)',
      de: 'Szenisches Golden-Dawn-System (1909)',
    },
    lineageNote: {
      zh: 'VIII 力量 · XI 正义 · 全 56 张场景小牌 · 韦特 1910 原典',
      en: 'VIII Strength · XI Justice · Scenic Minors · Waite 1910',
      ja: 'VIII 力・XI 正義・情景小アルカナ・ウェイト1910年原典',
      fr: 'VIII Force · XI Justice · Mineurs illustrés · Waite 1910',
      es: 'VIII Fuerza · XI Justicia · Menores escénicos · Waite 1910',
      de: 'VIII Kraft · XI Gerechtigkeit · Szenische Kleine Arkana',
    },
    editions: [
      {
        id: 'centennial-1909',
        traditionId: 'rws',
        aspectRatio: 0.6,
        paperGround: '#ebe0c8',
        name: {
          zh: '韦特世纪调色版',
          en: 'Centennial Archival',
          ja: 'センテニアル復古調',
          fr: 'Teinte Centenaire',
          es: 'Tono Centenario',
          de: 'Centennial-Patina',
        },
        summary: {
          zh: '做旧羊皮纸与柔和复古水彩',
          en: 'Warm parchment tone & muted 1909 inks',
          ja: '温かみのある羊皮紙調と落ち着いた彩色',
          fr: 'Papier parchemin et encres adoucies',
          es: 'Tono pergamino y tintas suaves',
          de: 'Warmes Pergament & gedämpfte Farben',
        },
        licenseCredit: '1909 Pamela Colman Smith Pam-A (Public Domain)',
      },
      {
        id: 'pam-a-1909',
        traditionId: 'rws',
        aspectRatio: 0.6,
        paperGround: '#ebe0c8',
        name: {
          zh: '1909 Pam-A 初印原色',
          en: '1909 Pam-A Original',
          ja: '1909年 初版原色',
          fr: 'Original Pam-A 1909',
          es: 'Original Pam-A 1909',
          de: '1909 Pam-A Original',
        },
        summary: {
          zh: '伦敦初版平版印刷原始色彩',
          en: 'Unfiltered 1909 London first-edition lithograph',
          ja: '1909年ロンドン初版リトグラフ原色',
          fr: 'Lithographie originale de Londres 1909',
          es: 'Litografía original de Londres 1909',
          de: 'Ungefilterte Londoner Erstausgabe 1909',
        },
        licenseCredit: '1909 Pamela Colman Smith Pam-A (Public Domain)',
      },
      {
        id: 'etching-mono',
        traditionId: 'rws',
        aspectRatio: 0.6,
        paperGround: '#e5dcc8',
        name: {
          zh: '铜版单色蚀刻',
          en: 'Sepia Etching',
          ja: 'セピア銅版画調',
          fr: 'Gravure Sépia',
          es: 'Grabado Sepia',
          de: 'Sepia-Radierung',
        },
        summary: {
          zh: '古典褐墨单色版画影调',
          en: 'Monochrome archival gravure finish',
          ja: '古典モノクロ銅版画トーン',
          fr: 'Finition gravure monochrome d’archive',
          es: 'Acabado grabado monocromo de archivo',
          de: 'Monochrome Archiv-Radierung',
        },
        licenseCredit: '1909 Pamela Colman Smith Pam-A (Public Domain)',
      },
    ],
  },
  {
    id: 'marseille',
    year: '1701',
    colophonCode: '1701 · Lyon',
    defaultDeckSkinId: 'marseille-dodal',
    tinArtwork: './cards/marseille-dodal/major-19.jpg',
    tinMetalTexture: './textures/metal-pewter.jpg',
    tinMetalBg: 'linear-gradient(145deg, #3c464f 0%, #21282e 48%, #313b43 100%)',
    tinMetalBorder: 'rgba(186, 202, 214, 0.42)',
    tinKraftSealBg: '#d2c2a3',
    tinKraftSealInk: '#1b2229',
    name: {
      zh: '马赛塔罗',
      en: 'Tarot de Marseille',
      ja: 'マルセイユ版タロット',
      fr: 'Tarot de Marseille',
      es: 'Tarot de Marsella',
      de: 'Tarot de Marseille',
    },
    subtitle: {
      zh: '1701–1760 法式古典木刻几何体系',
      en: '1701–1760 Classical French Woodblock Tradition',
      ja: '1701–1760年 仏蘭西古典木版・数札体系',
      fr: 'Tradition classique française gravée sur bois (1701–1760)',
      es: 'Tradición clásica francesa grabada en madera (1701–1760)',
      de: 'Klassische französische Holzschnitt-Tradition (1701–1760)',
    },
    lineageNote: {
      zh: 'VIII 正义 · XI 力量 · XIII 无名牌 · 几何数字小牌 · 帕普斯 1889',
      en: 'VIII Justice · XI Force · XIII Unnamed · Geometric Pips · Papus 1889',
      ja: 'VIII 正義・XI 力・XIII 無名・数札体系・パピュス1889年',
      fr: 'VIII La Justice · XI La Force · XIII Sans Nom · Papus 1889',
      es: 'VIII Justicia · XI Fuerza · XIII Sin Nombre · Papus 1889',
      de: 'VIII Gerechtigkeit · XI Kraft · XIII Namenlos · Papus 1889',
    },
    editions: [
      {
        id: 'marseille-dodal',
        traditionId: 'marseille',
        aspectRatio: 0.545,
        paperGround: '#ede4d0',
        name: {
          zh: '让·多达尔 1701 里昂古版',
          en: 'Jean Dodal (1701)',
          ja: 'ジャン・ドダル 1701年古版',
          fr: 'Jean Dodal (Lyon, 1701)',
          es: 'Jean Dodal (Lyon, 1701)',
          de: 'Jean Dodal (Lyon, 1701)',
        },
        summary: {
          zh: '法国国家图书馆藏 1701 木刻手工着色原版',
          en: 'BnF Lyon 1701 hand-stenciled woodblock scan',
          ja: 'フランス国立図書館蔵 1701年木版原画',
          fr: 'Gravure sur bois de Lyon 1701, BnF',
          es: 'Xilografía original de Lyon 1701, BnF',
          de: 'Original-Holzschnitt Lyon 1701, BnF',
        },
        licenseCredit: 'Jean Dodal, Lyon c. 1701, BnF Gallica (Public Domain)',
      },
      {
        id: 'marseille-conver',
        traditionId: 'marseille',
        aspectRatio: 0.527,
        paperGround: '#dfd7c5',
        name: {
          zh: '康韦尔 1760 馆藏版',
          en: 'Nicolas Conver (1760)',
          ja: 'ニコラ・コンヴェール1760',
          fr: 'Nicolas Conver (1760)',
          es: 'Nicolas Conver (1760)',
          de: 'Nicolas Conver (1760)',
        },
        summary: {
          zh: '法国国家图书馆藏 1760 康韦尔版式原件（公版）',
          en: 'BnF archival edition on the 1760 Conver model (Public Domain)',
          ja: 'フランス国立図書館蔵1760年コンヴェール様式原版（パブリックドメイン）',
          fr: 'Édition BnF sur le modèle Nicolas Conver 1760 (Domaine public)',
          es: 'Edición BnF sobre el modelo Nicolas Conver 1760 (Dominio público)',
          de: 'BnF-Archivausgabe nach Nicolas Conver 1760 (Gemeinfrei)',
        },
        licenseCredit: 'Nicolas Conver model (1760), BnF Gallica btv1b10539497f (Public Domain)',
      },
      {
        id: 'marseille-besancon',
        traditionId: 'marseille',
        aspectRatio: 0.529,
        paperGround: '#eee7d6',
        name: {
          zh: '贝桑松塔罗 · Lequart 1890',
          en: 'Besançon (Lequart, 1890)',
          ja: 'ブザンソン版（1890年）',
          fr: 'Tarot de Besançon (Lequart, 1890)',
          es: 'Tarot de Besanzón (Lequart, 1890)',
          de: 'Besançon-Tarot (Lequart, 1890)',
        },
        summary: {
          zh: '瑞法古典变体：朱诺与朱庇特取代女祭司与教皇',
          en: 'Franco-Swiss variant with Juno & Jupiter trumps',
          ja: 'ジュノーとジュピターを配した瑞仏古典系統',
          fr: 'Variante franco-suisse avec Junon et Jupiter',
          es: 'Variante franco-suiza con Juno y Júpiter',
          de: 'Französisch-schweizerische Variante mit Juno & Jupiter',
        },
        licenseCredit: 'Tarot de Besançon, Lequart Paris c. 1890, BnF (Public Domain)',
      },
    ],
  },
  {
    id: 'sola-busca',
    year: '1491',
    colophonCode: '1491 · Ferrara',
    defaultDeckSkinId: 'sola-busca-brera',
    tinArtwork: './cards/sola-busca/major-21.jpg',
    tinMetalTexture: './textures/metal-copper.jpg',
    tinMetalBg: 'linear-gradient(145deg, #544133 0%, #2c2018 48%, #443326 100%)',
    tinMetalBorder: 'rgba(216, 178, 124, 0.46)',
    tinKraftSealBg: '#d9c5a2',
    tinKraftSealInk: '#2b1b12',
    name: {
      zh: '索拉·布斯卡',
      en: 'Sola Busca',
      ja: 'ソラ・ブスカ・タロット',
      fr: 'Tarot Sola-Busca',
      es: 'Tarot Sola-Busca',
      de: 'Sola-Busca-Tarot',
    },
    subtitle: {
      zh: '1491 意大利文艺复兴现存最古全 78 张牌',
      en: '1491 Renaissance Ferrara — Earliest Complete 78-Card Deck',
      ja: '1491年 イタリア・ルネサンス最古の完全78枚組',
      fr: 'Renaissance italienne (1491) — Plus ancien jeu complet de 78 cartes',
      es: 'Renacimiento italiano (1491) — Baraja completa de 78 cartas más antigua',
      de: 'Italienische Renaissance (1491) — Ältestes vollständiges 78-Karten-Deck',
    },
    lineageNote: {
      zh: '22 张古罗马炼金主牌 · 历史上首批全场景小牌 · 1907 大英馆藏编目',
      en: '22 Roman/Alchemical Trumps · First Scenic Minors · Brera & BM 1907',
      ja: '22枚の古代ローマ錬金術大アルカナ・史上初の絵札小アルカナ',
      fr: '22 Triomphes antiques · Premiers mineurs illustrés · Brera 1491',
      es: '22 Triunfos romanos · Primeros menores escénicos · Brera 1491',
      de: '22 Römische Trümpfe · Erste szenische Kleine Arkana · Brera 1491',
    },
    editions: [
      {
        id: 'sola-busca-brera',
        traditionId: 'sola-busca',
        aspectRatio: 0.54,
        paperGround: '#dfd2b8',
        name: {
          zh: '1491 布雷拉手绘彩印原版',
          en: '1491 Brera Illuminated',
          ja: '1491年 ブレラ美術館手彩色版',
          fr: 'Enluminure Brera (1491)',
          es: 'Iluminado Brera (1491)',
          de: 'Brera Handkoloriert (1491)',
        },
        summary: {
          zh: '米兰布雷拉美术馆藏 1491 手工敷彩铜版画',
          en: 'Pinacoteca di Brera 1491 hand-illuminated engravings',
          ja: 'ミラノ・ブレラ美術館蔵 1491年手彩色銅版画',
          fr: 'Gravures enluminées de 1491, Pinacothèque de Brera',
          es: 'Grabados iluminados de 1491, Pinacoteca de Brera',
          de: 'Handkolorierte Kupferstiche 1491, Pinacoteca di Brera',
        },
        licenseCredit: 'Sola-Busca Tarot, c. 1491, Pinacoteca di Brera (Public Domain)',
      },
      {
        id: 'sola-busca-copper',
        traditionId: 'sola-busca',
        aspectRatio: 0.54,
        paperGround: '#e1d6c0',
        name: {
          zh: '1491 大英铜版单色原拓',
          en: '1491 Copperplate Proofs',
          ja: '1491年 銅版モノクロ刷り',
          fr: 'Épreuves sur cuivre (1491)',
          es: 'Pruebas en cobre (1491)',
          de: 'Kupferstich-Abzüge (1491)',
        },
        summary: {
          zh: '1907 年史密斯于大英博物馆研读之黑白铜版拓片影调',
          en: 'Monochrome copperplate proof aesthetic studied by P. C. Smith in 1907',
          ja: '1907年大英博物館のモノクロ銅版画の風合いを再現',
          fr: 'Esthétique des épreuves monochromes du British Museum 1907',
          es: 'Estética de pruebas monocromas del Museo Británico 1907',
          de: 'Monochrome Kupferstich-Ästhetik (British Museum 1907)',
        },
        licenseCredit: 'Sola-Busca Tarot, c. 1491, Public Domain',
      },
    ],
  },
];

export const TRADITION_MAP: Record<TarotTraditionId, TarotTraditionMeta> = Object.fromEntries(
  TAROT_TRADITIONS.map((t) => [t.id, t])
) as Record<TarotTraditionId, TarotTraditionMeta>;

export const ALL_BUILTIN_EDITIONS: TraditionEditionMeta[] = TAROT_TRADITIONS.flatMap(
  (t) => t.editions
);

export const BUILTIN_EDITION_MAP: Record<BuiltinDeckSkinId, TraditionEditionMeta> =
  Object.fromEntries(ALL_BUILTIN_EDITIONS.map((e) => [e.id, e])) as Record<
    BuiltinDeckSkinId,
    TraditionEditionMeta
  >;

export function getDeckAspectRatio(
  deckSkinId: string,
  customDeck?: CustomDeckSkin | null
): number {
  if (customDeck && customDeck.id === deckSkinId) {
    return BUILTIN_EDITION_MAP[customDeck.fallbackFilter]?.aspectRatio ?? 0.6;
  }
  return BUILTIN_EDITION_MAP[deckSkinId as BuiltinDeckSkinId]?.aspectRatio ?? 0.6;
}

export function getDeckPaperGround(
  deckSkinId: string,
  customDeck?: CustomDeckSkin | null
): string {
  if (customDeck && customDeck.id === deckSkinId) {
    return BUILTIN_EDITION_MAP[customDeck.fallbackFilter]?.paperGround ?? '#ebe0c8';
  }
  return BUILTIN_EDITION_MAP[deckSkinId as BuiltinDeckSkinId]?.paperGround ?? '#ebe0c8';
}

/** Authentic 1491 Sola Busca 22 Trump titles (verified against Pinacoteca di Brera & BM 1907 Catalogue) */
export const SOLA_BUSCA_TRUMPS: Record<
  string,
  { roman: string; nameIt: string; nameZh: string; nameEn: string; historicalFigure: string }
> = {
  'major-00': { roman: '0', nameIt: 'Mato', nameZh: '愚人 · Mato', nameEn: 'Mato (The Fool)', historicalFigure: 'The Fool / Unbound Spirit' },
  'major-01': { roman: 'I', nameIt: 'Panfilio', nameZh: '潘菲利奥 · Panfilio', nameEn: 'Panfilio', historicalFigure: 'Marcus Baebius Tamphilus' },
  'major-02': { roman: 'II', nameIt: 'Postumio', nameZh: '波斯图米乌斯 · Postumio', nameEn: 'Postumio', historicalFigure: 'Aulus Postumius Albinus' },
  'major-03': { roman: 'III', nameIt: 'Lenpio', nameZh: '伦皮奥 · Lenpio', nameEn: 'Lenpio', historicalFigure: 'Gnaeus Cornelius Lentulus' },
  'major-04': { roman: 'IIII', nameIt: 'Mario', nameZh: '马略 · Mario', nameEn: 'Mario', historicalFigure: 'Gaius Marius' },
  'major-05': { roman: 'V', nameIt: 'Catulo', nameZh: '卡图卢斯 · Catulo', nameEn: 'Catulo', historicalFigure: 'Quintus Lutatius Catulus' },
  'major-06': { roman: 'VI', nameIt: 'Sesto', nameZh: '塞克斯图斯 · Sesto', nameEn: 'Sesto', historicalFigure: 'Sextus Pompeius' },
  'major-07': { roman: 'VII', nameIt: 'Deo Tauro', nameZh: '德奥塔鲁斯 · Deo Tauro', nameEn: 'Deo Tauro', historicalFigure: 'King Deiotarus of Galatia' },
  'major-08': { roman: 'VIII', nameIt: 'Nerone', nameZh: '尼禄 · Nerone', nameEn: 'Nerone', historicalFigure: 'Emperor Nero' },
  'major-09': { roman: 'VIIII', nameIt: 'Falco', nameZh: '法尔科 · Falco', nameEn: 'Falco', historicalFigure: 'Quintus Pompeius Falco' },
  'major-10': { roman: 'X', nameIt: 'Venturio', nameZh: '文图里奥 · Venturio', nameEn: 'Venturio', historicalFigure: 'Publius Ventidius Bassus' },
  'major-11': { roman: 'XI', nameIt: 'Tulio', nameZh: '图利乌斯 · Tulio', nameEn: 'Tulio', historicalFigure: 'Marcus Tullius Cicero' },
  'major-12': { roman: 'XII', nameIt: 'Carbone', nameZh: '卡尔博 · Carbone', nameEn: 'Carbone', historicalFigure: 'Gnaeus Papirius Carbo' },
  'major-13': { roman: 'XIII', nameIt: 'Catone', nameZh: '小加图 · Catone', nameEn: 'Catone', historicalFigure: 'Cato the Younger' },
  'major-14': { roman: 'XIIII', nameIt: 'Bocho', nameZh: '波库斯 · Bocho', nameEn: 'Bocho', historicalFigure: 'King Bocchus I of Mauretania' },
  'major-15': { roman: 'XV', nameIt: 'Metelo', nameZh: '梅特卢斯 · Metelo', nameEn: 'Metelo', historicalFigure: 'Quintus Caecilius Metellus Scipio' },
  'major-16': { roman: 'XVI', nameIt: 'Olivo', nameZh: '奥利沃 · Olivo', nameEn: 'Olivo', historicalFigure: 'Alchemical Olive / Peace Emblem' },
  'major-17': { roman: 'XVII', nameIt: 'Ipeo', nameZh: '伊佩奥 · Ipeo', nameEn: 'Ipeo', historicalFigure: 'Hypsaeus / Classical Hero' },
  'major-18': { roman: 'XVIII', nameIt: 'Lentulo', nameZh: '伦图卢斯 · Lentulo', nameEn: 'Lentulo', historicalFigure: 'Publius Cornelius Lentulus Sura' },
  'major-19': { roman: 'XVIIII', nameIt: 'Sabino', nameZh: '萨宾努斯 · Sabino', nameEn: 'Sabino', historicalFigure: 'Quintus Titurius Sabinus' },
  'major-20': { roman: 'XX', nameIt: 'Nenbroto', nameZh: '宁录 · Nenbroto', nameEn: 'Nenbroto', historicalFigure: 'Nimrod, Builder of Babel' },
  'major-21': { roman: 'XXI', nameIt: 'Nabuchodenasor', nameZh: '尼布甲尼撒 · Nabuchodenasor', nameEn: 'Nabuchodenasor', historicalFigure: 'King Nebuchadnezzar II of Babylon' },
};

/** Authentic Marseille Major Arcana overrides (VIII = La Justice, XI = La Force, XIII = Unnamed, Le Mat = Unnumbered) */
const MARSEILLE_DECK_CACHE: TarotCard[] = TAROT_DECK.map((base) => {
  // In Marseille, major-08 IS Justice (VIII) and major-11 IS Strength/Force (XI)!
  const source =
    base.id === 'major-08'
      ? TAROT_BY_ID['major-11']
      : base.id === 'major-11'
      ? TAROT_BY_ID['major-08']
      : base;

  const isLeMat = base.id === 'major-00';
  const isUnnamed = base.id === 'major-13';

  return {
    ...source,
    id: base.id,
    index: base.index,
    number: base.number,
    roman: isLeMat ? '—' : base.roman,
    nameZh: isUnnamed ? '无名牌 XIII' : source.nameZh,
    nameEn: isUnnamed ? 'Arcanum XIII (Unnamed)' : base.id === 'major-01' ? 'The Juggler' : base.id === 'major-02' ? 'The Popess' : base.id === 'major-05' ? 'The Pope' : base.id === 'major-16' ? 'The House of God' : source.nameEn,
    image: `./cards/marseille-dodal/${base.id}.jpg`,
  };
});

const SOLA_BUSCA_DECK_CACHE: TarotCard[] = TAROT_DECK.map((base) => {
  const sb = SOLA_BUSCA_TRUMPS[base.id];
  return {
    ...base,
    roman: sb ? sb.roman : base.roman,
    nameZh: sb ? sb.nameZh : base.nameZh,
    nameEn: sb ? sb.nameEn : base.nameEn,
    image: `./cards/sola-busca/${base.id}.jpg`,
  };
});

const DECK_BY_TRADITION: Record<TarotTraditionId, TarotCard[]> = {
  rws: TAROT_DECK,
  marseille: MARSEILLE_DECK_CACHE,
  'sola-busca': SOLA_BUSCA_DECK_CACHE,
};

const CARD_MAP_BY_TRADITION: Record<TarotTraditionId, Record<string, TarotCard>> = {
  rws: TAROT_BY_ID,
  marseille: Object.fromEntries(MARSEILLE_DECK_CACHE.map((c) => [c.id, c])),
  'sola-busca': Object.fromEntries(SOLA_BUSCA_DECK_CACHE.map((c) => [c.id, c])),
};

export function getTraditionDeck(traditionId: TarotTraditionId): TarotCard[] {
  return DECK_BY_TRADITION[traditionId] ?? TAROT_DECK;
}

export function getTraditionCard(
  traditionId: TarotTraditionId,
  cardId: string
): TarotCard | undefined {
  return CARD_MAP_BY_TRADITION[traditionId]?.[cardId] ?? TAROT_BY_ID[cardId];
}

/** Resolve which TarotTradition a built-in deck skin belongs to */
export function resolveTraditionForDeckSkin(
  deckSkinId: string,
  fallback: TarotTraditionId = 'rws'
): TarotTraditionId {
  const meta = BUILTIN_EDITION_MAP[deckSkinId as BuiltinDeckSkinId];
  return meta ? meta.traditionId : fallback;
}
