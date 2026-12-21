import { SOLA_BUSCA_TRUMPS } from '../data/tarotSystems';
import type {
  AppLanguage,
  SpreadSlot,
  SpreadTemplate,
  SuitType,
  TarotCard,
  TarotTraditionId,
} from '../types/tarot';

/** Native 6-language Major Arcana titles (RWS order 0..21; Marseille VIII/XI auto-resolved via tradition!) */
const MAJOR_NAMES: Record<AppLanguage, string[]> = {
  zh: [
    '愚者', '魔术师', '女祭司', '女皇', '皇帝', '教皇', '恋人', '战车',
    '力量', '隐士', '命运之轮', '正义', '倒吊人', '死神', '节制', '恶魔',
    '高塔', '星星', '月亮', '太阳', '审判', '世界',
  ],
  en: [
    'The Fool', 'The Magician', 'The High Priestess', 'The Empress', 'The Emperor',
    'The Hierophant', 'The Lovers', 'The Chariot', 'Strength', 'The Hermit',
    'Wheel of Fortune', 'Justice', 'The Hanged Man', 'Death', 'Temperance',
    'The Devil', 'The Tower', 'The Star', 'The Moon', 'The Sun', 'Judgement', 'The World',
  ],
  ja: [
    '愚者', '魔術師', '女教皇', '女帝', '皇帝', '法王', '恋人', '戦車',
    '力', '隠者', '運命の輪', '正義', '吊るされた男', '死神', '節制', '悪魔',
    '塔', '星', '月', '太陽', '審判', '世界',
  ],
  fr: [
    'Le Mat', 'Le Bateleur', 'La Papesse', 'L’Impératrice', 'L’Empereur',
    'Le Pape', 'L’Amoureux', 'Le Chariot', 'La Force', 'L’Hermite',
    'La Roue de Fortune', 'La Justice', 'Le Pendu', 'La Mort', 'Tempérance',
    'Le Diable', 'La Maison Dieu', 'L’Étoile', 'La Lune', 'Le Soleil', 'Le Jugement', 'Le Monde',
  ],
  es: [
    'El Loco', 'El Mago', 'La Sacerdotisa', 'La Emperatriz', 'El Emperador',
    'El Sumo Sacerdote', 'Los Enamorados', 'El Carro', 'La Fuerza', 'El Ermitaño',
    'La Rueda de la Fortuna', 'La Justicia', 'El Colgado', 'La Muerte', 'La Templanza',
    'El Diablo', 'La Torre', 'La Estrella', 'La Luna', 'El Sol', 'El Juicio', 'El Mundo',
  ],
  de: [
    'Der Narr', 'Der Magier', 'Die Hohepriesterin', 'Die Herrscherin', 'Der Herrscher',
    'Der Hierophant', 'Die Liebenden', 'Der Wagen', 'Die Kraft', 'Der Eremit',
    'Rad des Schicksals', 'Die Gerechtigkeit', 'Der Gehängte', 'Der Tod', 'Die Mäßigkeit',
    'Der Teufel', 'Der Turm', 'Der Stern', 'Der Mond', 'Die Sonne', 'Das Gericht', 'Die Welt',
  ],
};

const MARSEILLE_UNNAMED_XIII: Record<AppLanguage, string> = {
  zh: '无名牌 XIII',
  en: 'Arcanum XIII (Unnamed)',
  ja: '死神（無名 XIII）',
  fr: 'L’Arcane Sans Nom',
  es: 'El Arcano Sin Nombre',
  de: 'Das namenlose Arkanum XIII',
};

const SUIT_LOCALE: Record<AppLanguage, Record<Exclude<SuitType, 'major'>, string>> = {
  zh: { wands: '权杖', cups: '圣杯', swords: '宝剑', pentacles: '星币' },
  en: { wands: 'Wands', cups: 'Cups', swords: 'Swords', pentacles: 'Pentacles' },
  ja: { wands: 'ワンド', cups: 'カップ', swords: 'ソード', pentacles: 'ペンタクル' },
  fr: { wands: 'Bâtons', cups: 'Coupes', swords: 'Épées', pentacles: 'Deniers' },
  es: { wands: 'Bastos', cups: 'Copas', swords: 'Espadas', pentacles: 'Oros' },
  de: { wands: 'Stäbe', cups: 'Kelche', swords: 'Schwerter', pentacles: 'Münzen' },
};

const RANK_LOCALE: Record<AppLanguage, Record<number, string>> = {
  zh: {
    1: '王牌', 2: '二', 3: '三', 4: '四', 5: '五', 6: '六', 7: '七', 8: '八', 9: '九', 10: '十',
    11: '侍从', 12: '骑士', 13: '皇后', 14: '国王',
  },
  en: {
    1: 'Ace', 2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight', 9: 'Nine', 10: 'Ten',
    11: 'Page', 12: 'Knight', 13: 'Queen', 14: 'King',
  },
  ja: {
    1: 'エース', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6', 7: '7', 8: '8', 9: '9', 10: '10',
    11: 'ペイジ', 12: 'ナイト', 13: 'クイーン', 14: 'キング',
  },
  fr: {
    1: 'As', 2: 'Deux', 3: 'Trois', 4: 'Quatre', 5: 'Cinq', 6: 'Six', 7: 'Sept', 8: 'Huit', 9: 'Neuf', 10: 'Dix',
    11: 'Valet', 12: 'Cavalier', 13: 'Reine', 14: 'Roi',
  },
  es: {
    1: 'As', 2: 'Dos', 3: 'Tres', 4: 'Cuatro', 5: 'Cinco', 6: 'Seis', 7: 'Siete', 8: 'Ocho', 9: 'Nueve', 10: 'Diez',
    11: 'Sota', 12: 'Caballero', 13: 'Reina', 14: 'Rey',
  },
  de: {
    1: 'Ass', 2: 'Zwei', 3: 'Drei', 4: 'Vier', 5: 'Fünf', 6: 'Sechs', 7: 'Sieben', 8: 'Acht', 9: 'Neun', 10: 'Zehn',
    11: 'Bube', 12: 'Ritter', 13: 'Königin', 14: 'König',
  },
};

const ROMAN_TO_RANK_NUM: Record<string, number> = {
  Ace: 1,
  Page: 11,
  Knight: 12,
  Queen: 13,
  King: 14,
};

export function getLocalizedRank(roman: string, lang: AppLanguage): string {
  const num = ROMAN_TO_RANK_NUM[roman];
  if (!num) return roman;
  return RANK_LOCALE[lang][num] ?? roman;
}

const COLOPHON_CITIES: Record<string, Record<AppLanguage, string>> = {
  London: { zh: '伦敦', en: 'London', ja: 'ロンドン', fr: 'Londres', es: 'Londres', de: 'London' },
  Lyon: { zh: '里昂', en: 'Lyon', ja: 'リヨン', fr: 'Lyon', es: 'Lyon', de: 'Lyon' },
  Ferrara: { zh: '费拉拉', en: 'Ferrara', ja: 'フェラーラ', fr: 'Ferrare', es: 'Ferrara', de: 'Ferrara' },
};

export function getLocalizedColophon(colophonCode: string, lang: AppLanguage): string {
  const parts = colophonCode.split(' · ');
  if (parts.length !== 2) return colophonCode;
  const city = COLOPHON_CITIES[parts[1]]?.[lang] ?? parts[1];
  return `${parts[0]} · ${city}`;
}

export function getLocalizedSuitName(
  suit: SuitType,
  lang: AppLanguage,
  traditionId: TarotTraditionId = 'rws'
): string {
  if (suit === 'major') {
    const map: Record<AppLanguage, string> = {
      zh: '大阿卡纳',
      en: 'Major',
      ja: '大アルカナ',
      fr: 'Majeurs',
      es: 'Mayores',
      de: 'Große Arkana',
    };
    return map[lang];
  }
  // In Marseille zh, Deniers is traditionally 钱币; in Sola Busca zh, 钱币/星币
  if (lang === 'zh' && suit === 'pentacles' && traditionId === 'marseille') {
    return '钱币';
  }
  return SUIT_LOCALE[lang][suit];
}

export function getLocalizedCardName(
  card: TarotCard,
  traditionId: TarotTraditionId,
  lang: AppLanguage
): string {
  if (card.arcana === 'major') {
    if (traditionId === 'sola-busca') {
      const sb = SOLA_BUSCA_TRUMPS[card.id];
      if (sb) {
        if (lang === 'zh') return sb.nameZh;
        if (lang === 'en') return sb.nameEn;
        return `${sb.roman} · ${sb.nameIt}`;
      }
    }
    if (traditionId === 'marseille') {
      if (card.id === 'major-13') return MARSEILLE_UNNAMED_XIII[lang];
      // Marseille swaps VIII (Justice, idx 11 in RWS) and XI (Strength, idx 8 in RWS)
      const rwsIdx = card.number === 8 ? 11 : card.number === 11 ? 8 : card.number;
      if (lang === 'en' && card.number === 1) return 'The Juggler';
      if (lang === 'en' && card.number === 2) return 'The Popess';
      if (lang === 'en' && card.number === 5) return 'The Pope';
      if (lang === 'en' && card.number === 16) return 'The House of God';
      return MAJOR_NAMES[lang][rwsIdx] ?? card.nameEn;
    }
    return MAJOR_NAMES[lang][card.number] ?? card.nameEn;
  }

  const suitKey = card.suit as Exclude<SuitType, 'major'>;
  const suitLabel = getLocalizedSuitName(suitKey, lang, traditionId);
  const rankLabel = RANK_LOCALE[lang][card.number] ?? String(card.number);

  if (lang === 'zh') return `${suitLabel}${rankLabel}`;
  if (lang === 'ja') return `${suitLabel}の${rankLabel}`;
  if (lang === 'fr') {
    return suitKey === 'swords' ? `${rankLabel} d’${suitLabel}` : `${rankLabel} de ${suitLabel}`;
  }
  if (lang === 'es') return `${rankLabel} de ${suitLabel}`;
  if (lang === 'de') return `${rankLabel} der ${suitLabel}`;
  return `${rankLabel} of ${suitLabel}`;
}

/** Clean 6-language correspondence translator (parses canonical patterns with zero double-replace leaks) */
const ASTRO_TERMS: Record<Exclude<AppLanguage, 'zh' | 'en'>, Record<string, string>> = {
  ja: {
    Uranus: '天王星', Mercury: '水星', Moon: '月', Venus: '金星', Mars: '火星',
    Jupiter: '木星', Saturn: '土星', Sun: '太陽', Neptune: '海王星', Pluto: '冥王星',
    Aries: '牡羊座', Taurus: '牡牛座', Gemini: '双子座', Cancer: '蟹座', Leo: '獅子座',
    Virgo: '乙女座', Libra: '天秤座', Scorpio: '蠍座', Sagittarius: '射手座',
    Capricorn: '山羊座', Aquarius: '水瓶座', Pisces: '魚座',
    Fire: '火', Water: '水', Air: '風', Earth: '地',
  },
  fr: {
    Uranus: 'Uranus', Mercury: 'Mercure', Moon: 'Lune', Venus: 'Vénus', Mars: 'Mars',
    Jupiter: 'Jupiter', Saturn: 'Saturne', Sun: 'Soleil', Neptune: 'Neptune', Pluto: 'Pluton',
    Aries: 'Bélier', Taurus: 'Taureau', Gemini: 'Gémeaux', Cancer: 'Cancer', Leo: 'Lion',
    Virgo: 'Vierge', Libra: 'Balance', Scorpio: 'Scorpion', Sagittarius: 'Sagittaire',
    Capricorn: 'Capricorne', Aquarius: 'Verseau', Pisces: 'Poissons',
    Fire: 'Feu', Water: 'Eau', Air: 'Air', Earth: 'Terre',
  },
  es: {
    Uranus: 'Urano', Mercury: 'Mercurio', Moon: 'Luna', Venus: 'Venus', Mars: 'Marte',
    Jupiter: 'Júpiter', Saturn: 'Saturno', Sun: 'Sol', Neptune: 'Neptuno', Pluto: 'Plutón',
    Aries: 'Aries', Taurus: 'Tauro', Gemini: 'Géminis', Cancer: 'Cáncer', Leo: 'Leo',
    Virgo: 'Virgo', Libra: 'Libra', Scorpio: 'Escorpio', Sagittarius: 'Sagitario',
    Capricorn: 'Capricornio', Aquarius: 'Acuario', Pisces: 'Piscis',
    Fire: 'Fuego', Water: 'Agua', Air: 'Aire', Earth: 'Tierra',
  },
  de: {
    Uranus: 'Uranus', Mercury: 'Merkur', Moon: 'Mond', Venus: 'Venus', Mars: 'Mars',
    Jupiter: 'Jupiter', Saturn: 'Saturn', Sun: 'Sonne', Neptune: 'Neptun', Pluto: 'Pluto',
    Aries: 'Widder', Taurus: 'Stier', Gemini: 'Zwillinge', Cancer: 'Krebs', Leo: 'Löwe',
    Virgo: 'Jungfrau', Libra: 'Waage', Scorpio: 'Skorpion', Sagittarius: 'Schütze',
    Capricorn: 'Steinbock', Aquarius: 'Wassermann', Pisces: 'Fische',
    Fire: 'Feuer', Water: 'Wasser', Air: 'Luft', Earth: 'Erde',
  },
};

function frOfElement(el: string): string {
  return el === 'Air' || el === 'Eau' ? `d’${el}` : `de ${el}`;
}

export function getLocalizedAstrology(raw: string, lang: AppLanguage): string {
  const parts = raw.split(' · ');
  const zhPart = parts[0]?.trim() ?? raw;
  const enPart = parts[1]?.trim() ?? raw;
  if (lang === 'zh') return zhPart;
  if (lang === 'en') return enPart;

  const dict = ASTRO_TERMS[lang];
  const tr = (token: string) => dict[token.trim()] ?? token.trim();

  if (enPart.startsWith('Root of ')) {
    const elRaw = enPart.slice('Root of '.length).trim();
    const el = tr(elRaw);
    if (lang === 'ja') return `${el}元素の根源`;
    if (lang === 'fr') return elRaw === 'Air' || elRaw === 'Water' ? `Racine de l’${el}` : `Racine du ${el}`;
    if (lang === 'es') return `Raíz de ${el}`;
    return `Wurzel von ${el}`;
  }

  if (enPart.includes(' in ')) {
    const [planetRaw, signRaw] = enPart.split(' in ');
    const planet = tr(planetRaw);
    const sign = tr(signRaw);
    if (lang === 'ja') return `${sign}の${planet}`;
    if (lang === 'fr') return `${planet} en ${sign}`;
    if (lang === 'es') return `${planet} en ${sign}`;
    return `${planet} in ${sign}`;
  }

  if (enPart.includes(' of ')) {
    const [subRaw, mainRaw] = enPart.split(' of ');
    const sub = tr(subRaw);
    const main = tr(mainRaw);
    if (lang === 'ja') return `${main}の中の${sub}`;
    if (lang === 'fr') return `${sub} ${frOfElement(main)}`;
    if (lang === 'es') return `${sub} de ${main}`;
    return `${sub} aus ${main}`;
  }

  return tr(enPart);
}

/** 6-language Built-in Spread Names, Descriptions, and Slot Labels */
const SPREAD_LOCALES: Record<
  string,
  Partial<Record<AppLanguage, { name: string; desc: string }>>
> = {
  'single-focus': {
    ja: { name: 'ワンオラクル', desc: '現在の核心を1枚で照らす基本展開。' },
    fr: { name: 'Lame unique', desc: 'Éclairage direct sur le cœur de la question.' },
    es: { name: 'Carta única', desc: 'Enfoque directo sobre el núcleo de la consulta.' },
    de: { name: 'Einzelkarte', desc: 'Direkter Fokus auf den Kern der Frage.' },
  },
  'three-card-flow': {
    ja: { name: 'スリーカード', desc: '過去・現在・展開、または現状・課題・助言の三段構成。' },
    fr: { name: 'Trois lames', desc: 'Structure linéaire classique : Passé · Présent · Trajectoire.' },
    es: { name: 'Tres cartas', desc: 'Estructura lineal clásica: Pasado · Presente · Tendencia.' },
    de: { name: 'Drei Karten', desc: 'Klassische Linie: Vergangenheit · Gegenwart · Entwicklung.' },
  },
  'sacred-triangle': {
    ja: { name: 'トライアド', desc: '表層・根因・対応の三点から事象を構造化。' },
    fr: { name: 'Triade', desc: 'Relie situation visible, racine profonde et action juste.' },
    es: { name: 'Tríada', desc: 'Analiza situación visible, raíz oculta y respuesta práctica.' },
    de: { name: 'Triade', desc: 'Verbindet sichtbare Lage, Ursache und Handlung.' },
  },
  crossroads: {
    ja: { name: '二者択一', desc: '現在地を軸に2つの選択肢の経過と行方を並べて比較。' },
    fr: { name: 'Deux voies', desc: 'Compare côte à côte deux options de leur base à leur issue.' },
    es: { name: 'Dos caminos', desc: 'Compara en paralelo dos opciones desde la base al resultado.' },
    de: { name: 'Zwei Wege', desc: 'Vergleicht zwei Optionen parallel von der Basis zum Ergebnis.' },
  },
  'relationship-mirror': {
    ja: { name: '関係性6枚', desc: '双方の立場・相互作用・課題・外部要因・行方を俯瞰。' },
    fr: { name: 'Miroir relationnel', desc: 'Met en regard les deux positions, la dynamique et l’évolution.' },
    es: { name: 'Espejo relacional', desc: 'Contrasta ambas posturas, dinámica, fricción y dirección.' },
    de: { name: 'Beziehungsspiegel', desc: 'Spiegelt beide Perspektiven, Dynamik, Reibung und Tendenz.' },
  },
  'celtic-cross': {
    ja: { name: 'ケルト十字', desc: '1910年ウェイト原典の標準10枚スプレッド。中心の横置きと右柱4枚。' },
    fr: { name: 'Croix celtique', desc: 'Grand tirage classique en 10 lames : croix centrale et bâton.' },
    es: { name: 'Cruz celta', desc: 'Tirada clásica de 10 cartas: cruz central y columna derecha.' },
    de: { name: 'Keltisches Kreuz', desc: 'Klassisches 10-Karten-System mit Kreuz und rechtem Stab.' },
  },
  'freeform-canvas': {
    ja: { name: 'フリー展開', desc: '枚数制限なく自由に配置・移動できるキャンバス。' },
    fr: { name: 'Tapis libre', desc: 'Disposition libre : tirez, déplacez et organisez à votre guise.' },
    es: { name: 'Tapete libre', desc: 'Sin límites: saca, arrastra y organiza libremente.' },
    de: { name: 'Freies Tuch', desc: 'Unbegrenztes Auslegen, Verschieben und Ordnen.' },
  },
};

const SLOT_LABELS_INTL: Record<string, Partial<Record<AppLanguage, string>>> = {
  Core: { ja: '核心', fr: 'Cœur', es: 'Núcleo', de: 'Kern' },
  Past: { ja: '過去', fr: 'Passé', es: 'Pasado', de: 'Vergangenheit' },
  Present: { ja: '現在', fr: 'Présent', es: 'Presente', de: 'Gegenwart' },
  Future: { ja: '未来', fr: 'Avenir', es: 'Futuro', de: 'Zukunft' },
  Trajectory: { ja: '未来', fr: 'Avenir', es: 'Futuro', de: 'Zukunft' },
  Situation: { ja: '現状', fr: 'Situation', es: 'Situación', de: 'Lage' },
  Cause: { ja: '根因', fr: 'Racine', es: 'Causa', de: 'Ursache' },
  Action: { ja: '対応', fr: 'Action', es: 'Acción', de: 'Handlung' },
  Base: { ja: '現在地', fr: 'Base', es: 'Base', de: 'Basis' },
  'A · Process': { ja: 'A・経過', fr: 'A · Parcours', es: 'A · Proceso', de: 'A · Verlauf' },
  'A · Outcome': { ja: 'A・結果', fr: 'A · Issue', es: 'A · Resultado', de: 'A · Ergebnis' },
  'B · Process': { ja: 'B・経過', fr: 'B · Parcours', es: 'B · Proceso', de: 'B · Verlauf' },
  'B · Outcome': { ja: 'B・結果', fr: 'B · Issue', es: 'B · Resultado', de: 'B · Ergebnis' },
  Self: { ja: '自分', fr: 'Soi', es: 'Propio', de: 'Selbst' },
  Other: { ja: '相手', fr: 'L’autre', es: 'Otro', de: 'Gegenüber' },
  Dynamic: { ja: '関係性', fr: 'Dynamique', es: 'Dinámica', de: 'Dynamik' },
  Friction: { ja: '課題', fr: 'Tension', es: 'Fricción', de: 'Reibung' },
  External: { ja: '外部環境', fr: 'Extérieur', es: 'Externo', de: 'Umfeld' },
  Outcome: { ja: '結果', fr: 'Issue', es: 'Resultado', de: 'Ergebnis' },
  Cover: { ja: '現状', fr: 'Couvre', es: 'Presente', de: 'Zentrum' },
  Crossing: { ja: '交差', fr: 'Croise', es: 'Cruce', de: 'Kreuzung' },
  Beneath: { ja: '基盤', fr: 'Fondation', es: 'Base', de: 'Fundament' },
  Behind: { ja: '近い過去', fr: 'Passé proche', es: 'Pasado', de: 'Nahe Vergangenheit' },
  Crown: { ja: '目標', fr: 'Couronne', es: 'Corona', de: 'Krone' },
  Before: { ja: '近い未来', fr: 'Futur proche', es: 'Futuro próximo', de: 'Nahe Zukunft' },
  Attitude: { ja: '自身の姿勢', fr: 'Attitude', es: 'Actitud', de: 'Haltung' },
  Environment: { ja: '周囲の環境', fr: 'Milieu', es: 'Entorno', de: 'Umfeld' },
  'Hopes & Fears': { ja: '望みと恐れ', fr: 'Espoirs & Craintes', es: 'Deseos y temores', de: 'Hoffnung & Furcht' },
};

export function getLocalizedSpreadName(spread: SpreadTemplate, lang: AppLanguage): string {
  if (lang === 'zh') return spread.nameZh;
  if (lang === 'en') return spread.nameEn || spread.nameZh;
  return SPREAD_LOCALES[spread.id]?.[lang]?.name ?? spread.nameEn ?? spread.nameZh;
}

export function getLocalizedSpreadDesc(spread: SpreadTemplate, lang: AppLanguage): string {
  if (lang === 'zh') return spread.description;
  if (lang === 'en') return spread.descriptionEn ?? spread.nameEn;
  return SPREAD_LOCALES[spread.id]?.[lang]?.desc ?? spread.descriptionEn ?? spread.nameEn;
}

export function getLocalizedSlotLabel(slot: SpreadSlot | undefined, lang: AppLanguage, fallback = ''): string {
  if (!slot) return fallback;
  if (lang === 'zh') return slot.label;
  if (lang === 'en') return slot.labelEn || slot.label;
  return SLOT_LABELS_INTL[slot.labelEn]?.[lang] ?? slot.labelEn ?? slot.label;
}
