import { getTraditionCard } from '../data/tarotSystems';
import { UI_TEXT, type AppLanguage } from '../i18n/translations';
import type { ElementType, PlacedCard, TarotCard, TarotTraditionId } from '../types/tarot';

export type DignityRelation = 'same' | 'friendly' | 'active' | 'weakening';

export interface AdjacentDignity {
  leftCard: TarotCard;
  rightCard: TarotCard;
  relation: DignityRelation;
  label: string;
  summary: string;
}

export interface StructuralAnalysis {
  totalRevealed: number;
  majorCount: number;
  minorCount: number;
  majorRatio: number;
  reversedCount: number;
  courtCount: number;
  elements: Record<ElementType, number>;
  dominantElements: ElementType[];
  missingElements: ElementType[];
  repeatedNumbers: { number: number; label: string; cards: TarotCard[] }[];
  dignities: AdjacentDignity[];
  observations: string[];
}

const NUMBER_LABELS_BY_LANG: Record<AppLanguage, Record<number, string>> = {
  zh: {
    1: '王牌（起点）',
    2: '数字二（平衡 / 对照）',
    3: '数字三（初步显化）',
    4: '数字四（结构 / 稳固）',
    5: '数字五（变动 / 冲突）',
    6: '数字六（调和 / 过渡）',
    7: '数字七（审视 / 策略）',
    8: '数字八（聚焦 / 推进）',
    9: '数字九（完熟 / 沉淀）',
    10: '数字十（周期终点）',
  },
  en: {
    1: 'Ace (Origin)',
    2: 'Two (Balance / Polarity)',
    3: 'Three (First Form)',
    4: 'Four (Structure / Stability)',
    5: 'Five (Shift / Friction)',
    6: 'Six (Harmony / Passage)',
    7: 'Seven (Review / Strategy)',
    8: 'Eight (Focus / Momentum)',
    9: 'Nine (Ripeness / Depth)',
    10: 'Ten (Completion)',
  },
  ja: {
    1: 'エース（起点）',
    2: '2（均衡・対照）',
    3: '3（初期顕現）',
    4: '4（構造・安定）',
    5: '5（変化・摩擦）',
    6: '6（調和・移行）',
    7: '7（検証・戦略）',
    8: '8（集中・推進）',
    9: '9（成熟・蓄積）',
    10: '10（周期の完結）',
  },
  fr: {
    1: 'As (Origine)',
    2: 'Deux (Équilibre / Dualité)',
    3: 'Trois (Première forme)',
    4: 'Quatre (Structure / Stabilité)',
    5: 'Cinq (Mouvement / Tension)',
    6: 'Six (Harmonie / Transition)',
    7: 'Sept (Examen / Stratégie)',
    8: 'Huit (Concentration / Élan)',
    9: 'Neuf (Maturité / Aboutissement)',
    10: 'Dix (Fin de cycle)',
  },
  es: {
    1: 'As (Origen)',
    2: 'Dos (Equilibrio / Contraste)',
    3: 'Tres (Primera forma)',
    4: 'Cuatro (Estructura / Base)',
    5: 'Cinco (Cambio / Fricción)',
    6: 'Seis (Armonía / Transición)',
    7: 'Siete (Revisión / Estrategia)',
    8: 'Ocho (Enfoque / Impulso)',
    9: 'Nueve (Madurez / Síntesis)',
    10: 'Diez (Cierre de ciclo)',
  },
  de: {
    1: 'Ass (Ursprung)',
    2: 'Zwei (Balance / Polarität)',
    3: 'Drei (Erste Form)',
    4: 'Vier (Struktur / Halt)',
    5: 'Fünf (Wandel / Reibung)',
    6: 'Sechs (Harmonie / Übergang)',
    7: 'Sieben (Prüfung / Strategie)',
    8: 'Acht (Fokus / Dynamik)',
    9: 'Neun (Reife / Verdichtung)',
    10: 'Zehn (Zyklusende)',
  },
};

function formatDignitySummary(
  relation: DignityRelation,
  elA: string,
  elB: string,
  lang: AppLanguage
): string {
  switch (lang) {
    case 'en':
      if (relation === 'same') return `Both ${elA}; energy reinforced`;
      if (relation === 'friendly') return `${elA} and ${elB} strengthen each other`;
      if (relation === 'weakening') return `${elA} and ${elB} counter each other`;
      return `${elA} and ${elB} coexist in parallel`;
    case 'ja':
      if (relation === 'same') return `同じ${elA}元素で性質が増幅`;
      if (relation === 'friendly') return `${elA}と${elB}が互いに助け合う`;
      if (relation === 'weakening') return `${elA}と${elB}が互いに打ち消し合う`;
      return `${elA}と${elB}が中立的に並存`;
    case 'fr':
      if (relation === 'same') return `Même élément (${elA}) ; énergie amplifiée`;
      if (relation === 'friendly') return `${elA} et ${elB} se renforcent mutuellement`;
      if (relation === 'weakening') return `${elA} et ${elB} se contrarient`;
      return `${elA} et ${elB} coexistent en parallèle`;
    case 'es':
      if (relation === 'same') return `Ambos de ${elA}; energía reforzada`;
      if (relation === 'friendly') return `${elA} y ${elB} se potencian mutuamente`;
      if (relation === 'weakening') return `${elA} y ${elB} se contrarrestan`;
      return `${elA} y ${elB} coexisten en paralelo`;
    case 'de':
      if (relation === 'same') return `Beide ${elA}; Energie verstärkt`;
      if (relation === 'friendly') return `${elA} und ${elB} stärken einander`;
      if (relation === 'weakening') return `${elA} und ${elB} schwächen einander`;
      return `${elA} und ${elB} bestehen neutral nebeneinander`;
    case 'zh':
    default:
      if (relation === 'same') return `同属${elA}，能量叠加放大`;
      if (relation === 'friendly') return `${elA}与${elB}相互助长`;
      if (relation === 'weakening') return `${elA}与${elB}彼此牵制`;
      return `${elA}与${elB}平行共存`;
  }
}

/**
 * Traditional Golden Dawn Elemental Dignities between two adjacent cards:
 * - Same element: mutual reinforcement
 * - Fire + Air / Water + Earth: Friendly & Active (mutual support)
 * - Fire + Water / Air + Earth: Weakening / Opposite (friction or attenuation)
 * - Fire + Earth / Air + Water: Neutral / Productive tension
 */
export function evaluateElementalDignity(
  a: TarotCard,
  b: TarotCard,
  lang: AppLanguage = 'zh'
): Omit<AdjacentDignity, 'leftCard' | 'rightCard'> {
  const t = UI_TEXT[lang];
  const elA = t.elements[a.element];
  const elB = t.elements[b.element];
  if (a.element === b.element) {
    return {
      relation: 'same',
      label: t.dignities.same,
      summary: formatDignitySummary('same', elA, elB, lang),
    };
  }
  const pair = new Set([a.element, b.element]);
  if ((pair.has('fire') && pair.has('air')) || (pair.has('water') && pair.has('earth'))) {
    return {
      relation: 'friendly',
      label: t.dignities.friendly,
      summary: formatDignitySummary('friendly', elA, elB, lang),
    };
  }
  if ((pair.has('fire') && pair.has('water')) || (pair.has('air') && pair.has('earth'))) {
    return {
      relation: 'weakening',
      label: t.dignities.weakening,
      summary: formatDignitySummary('weakening', elA, elB, lang),
    };
  }
  return {
    relation: 'active',
    label: t.dignities.active,
    summary: formatDignitySummary('active', elA, elB, lang),
  };
}

export function analyzeSpreadStructure(
  placedCards: PlacedCard[],
  traditionId: TarotTraditionId = 'rws',
  lang: AppLanguage = 'zh'
): StructuralAnalysis {
  const t = UI_TEXT[lang];
  const numLabels = NUMBER_LABELS_BY_LANG[lang];
  const revealed = placedCards.filter((p) => p.isRevealed);
  const items = revealed
    .map((p) => ({ placed: p, card: getTraditionCard(traditionId, p.cardId) }))
    .filter((item): item is { placed: PlacedCard; card: TarotCard } => Boolean(item.card));

  const elements: Record<ElementType, number> = { fire: 0, water: 0, air: 0, earth: 0 };
  let majorCount = 0;
  let minorCount = 0;
  let reversedCount = 0;
  let courtCount = 0;
  const minorNumMap = new Map<number, TarotCard[]>();

  for (const { placed, card } of items) {
    elements[card.element] += 1;
    if (card.arcana === 'major') {
      majorCount += 1;
    } else {
      minorCount += 1;
      if (card.number >= 11) {
        courtCount += 1;
      } else {
        const list = minorNumMap.get(card.number) ?? [];
        list.push(card);
        minorNumMap.set(card.number, list);
      }
    }
    if (placed.isReversed) reversedCount += 1;
  }

  const totalRevealed = items.length;
  const majorRatio = totalRevealed > 0 ? majorCount / totalRevealed : 0;

  const maxEl = Math.max(...Object.values(elements));
  const dominantElements: ElementType[] =
    totalRevealed > 0 && maxEl > 0
      ? (Object.keys(elements) as ElementType[]).filter((el) => elements[el] === maxEl)
      : [];

  const missingElements: ElementType[] =
    totalRevealed >= 3
      ? (Object.keys(elements) as ElementType[]).filter((el) => elements[el] === 0)
      : [];

  const repeatedNumbers = Array.from(minorNumMap.entries())
    .filter(([, list]) => list.length >= 2)
    .sort((a, b) => b[1].length - a[1].length || a[0] - b[0])
    .map(([num, list]) => ({
      number: num,
      label: numLabels[num] ?? String(num),
      cards: list,
    }));

  const dignities: AdjacentDignity[] = [];
  for (let i = 0; i < items.length - 1; i++) {
    const leftCard = items[i].card;
    const rightCard = items[i + 1].card;
    const d = evaluateElementalDignity(leftCard, rightCard, lang);
    dignities.push({ leftCard, rightCard, ...d });
  }

  const observations: string[] = [];
  if (totalRevealed >= 3) {
    if (majorRatio >= 0.5) {
      observations.push(
        lang === 'en'
          ? `Major Arcana account for ${majorCount}/${totalRevealed}, pointing to longer-term turning points.`
          : lang === 'ja'
          ? `大アルカナが ${majorCount}/${totalRevealed} を占め、長期構造や転機を示唆しています。`
          : lang === 'fr'
          ? `Les arcanes majeurs représentent ${majorCount}/${totalRevealed} du tirage (enjeux de fond).`
          : lang === 'es'
          ? `Los arcanos mayores suponen ${majorCount}/${totalRevealed} de la tirada (cambios de fondo).`
          : lang === 'de'
          ? `Große Arkana machen ${majorCount}/${totalRevealed} aus (grundlegende Wendepunkte).`
          : `大阿卡纳占 ${majorCount}/${totalRevealed}，议题偏长期结构与阶段转折。`
      );
    } else if (majorCount === 0) {
      observations.push(
        lang === 'en'
          ? 'All Minor Arcana — focused on day-to-day practical matters.'
          : lang === 'ja'
          ? `すべて小アルカナで、日常の具体的な状況と実践的調整に焦点があります。`
          : lang === 'fr'
          ? 'Uniquement des arcanes mineurs — centré sur le quotidien concret.'
          : lang === 'es'
          ? 'Solo arcanos menores: enfoque en lo cotidiano y acciones prácticas.'
          : lang === 'de'
          ? 'Nur Kleine Arkana — Fokus auf konkrete Alltagsthemen.'
          : '全为小阿卡纳，偏向日常具体事务与可执行调整。'
      );
    }
    if (missingElements.length > 0 && missingElements.length <= 2) {
      const sep = lang === 'zh' || lang === 'ja' ? '、' : ', ';
      const m = missingElements.map((el) => t.elements[el]).join(sep);
      observations.push(
        lang === 'en'
          ? `Missing element(s): ${m}.`
          : lang === 'ja'
          ? `欠如している元素：${m}。`
          : lang === 'fr'
          ? `Élément(s) absent(s) : ${m}.`
          : lang === 'es'
          ? `Elemento(s) ausente(s): ${m}.`
          : lang === 'de'
          ? `Fehlende(s) Element(e): ${m}.`
          : `牌面缺少${m}元素，可留意该维度是否被忽略。`
      );
    }
    if (courtCount >= 2) {
      observations.push(
        lang === 'en'
          ? `Contains ${courtCount} court cards, indicating active personas or perspectives.`
          : lang === 'ja'
          ? `コートカードが ${courtCount} 枚含まれ、複数の人物像や態度の交錯を示します。`
          : lang === 'fr'
          ? `Contient ${courtCount} figures de cour (rôles ou postures en interaction).`
          : lang === 'es'
          ? `Incluye ${courtCount} cartas de corte (roles o actitudes en interacción).`
          : lang === 'de'
          ? `Enthält ${courtCount} Hofkarten (mehrere Rollen oder Haltungen).`
          : `含 ${courtCount} 张宫廷牌，涉及多方人物角色或态度博弈。`
      );
    }
    if (repeatedNumbers.length > 0) {
      const n = repeatedNumbers[0].cards.length;
      const lbl = repeatedNumbers[0].label;
      observations.push(
        lang === 'en'
          ? `Repeated rank: ${n}× ${lbl}.`
          : lang === 'ja'
          ? `重複する数字：${lbl} × ${n}。`
          : lang === 'fr'
          ? `Degré répété : ${n}× ${lbl}.`
          : lang === 'es'
          ? `Número repetido: ${n}× ${lbl}.`
          : lang === 'de'
          ? `Wiederholte Zahl: ${n}× ${lbl}.`
          : `重复数字：${n} 张${lbl}。`
      );
    }
  }

  return {
    totalRevealed,
    majorCount,
    minorCount,
    majorRatio,
    reversedCount,
    courtCount,
    elements,
    dominantElements,
    missingElements,
    repeatedNumbers,
    dignities,
    observations,
  };
}
