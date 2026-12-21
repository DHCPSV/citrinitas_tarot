import { resolveBookT } from '../data/bookT';
import { APP_SKIN_MAP } from '../data/skins';
import { getTraditionCard, SOLA_BUSCA_TRUMPS, TRADITION_MAP } from '../data/tarotSystems';
import { getCachedLocaleLiterature } from '../data/traditionLiterature';
import {
  getLocalizedAstrology,
  getLocalizedCardName,
  getLocalizedSlotLabel,
  getLocalizedSpreadDesc,
  getLocalizedSpreadName,
} from '../i18n/cardLocales';
import { getAppName, LANGUAGE_OPTION_MAP, UI_TEXT, type AppLanguage } from '../i18n/translations';
import type {
  AppSkinId,
  CustomDeckSkin,
  PlacedCard,
  SpreadTemplate,
  TarotTraditionId,
} from '../types/tarot';
import { analyzeSpreadStructure } from './analysis';
import { resolveCardFace } from '../components/TarotCardView';

const AI_EXPORT_LABELS: Record<
  AppLanguage,
  {
    title: string;
    metaHeading: string;
    deckLabel: string;
    spreadLabel: string;
    inquiryLabel: string;
    noInquiry: string;
    refLabel: string;
    dateLabel: string;
    seedLabel: string;
    cardsHeading: string;
    cardLabel: string;
    elementLabel: string;
    corrLabel: string;
    slotNoteLabel: string;
    structureHeading: string;
    compLabel: string;
    elementsLabel: string;
    dignitiesLabel: string;
    notesHeading: string;
    reqHeading: string;
    reqIntro: (deckName: string) => string;
    reqBullets: [string, string, string];
  }
> = {
  zh: {
    title: '塔罗牌阵结构化记录（供 AI 辅助解读）',
    metaHeading: '基本信息',
    deckLabel: '牌组体系',
    spreadLabel: '牌阵',
    inquiryLabel: '问卜问题',
    noInquiry: '未填写具体文字问题（请立足牌面本身脉络解析）',
    refLabel: '档案编号',
    dateLabel: '时间',
    seedLabel: '洗牌熵源',
    cardsHeading: '牌面明细',
    cardLabel: '牌面',
    elementLabel: '元素',
    corrLabel: '对应',
    slotNoteLabel: '牌位批注',
    structureHeading: '牌阵结构与元素尊贵',
    compLabel: '构成比例',
    elementsLabel: '四元素分布',
    dignitiesLabel: '相邻元素尊贵',
    notesHeading: '占卜师初步笔记',
    reqHeading: '解读要求',
    reqIntro: (deckName) =>
      `请以专业、客观、克制的塔罗解牌视角，严格立足上述牌位定义、正逆位、「${deckName}」体系传统象征、元素分布及相邻元素尊贵关系进行解读：`,
    reqBullets: [
      '1. 先提炼整副牌阵的整体格局、主导元素/缺失元素与核心张力；',
      '2. 结合各牌位语境逐张解析，并重点分析相邻牌之间的呼应、推进或制约关系；',
      '3. 给出冷静、务实的综合判断，避免宿命论、迎合式鸡汤或脱离牌面的泛泛而谈。',
    ],
  },
  en: {
    title: 'Tarot Reading — Structured Context for Interpretation',
    metaHeading: 'Session Metadata',
    deckLabel: 'Deck Tradition',
    spreadLabel: 'Spread',
    inquiryLabel: 'Inquiry',
    noInquiry: 'Open reading (no specific text prompt supplied)',
    refLabel: 'Reference',
    dateLabel: 'Date',
    seedLabel: 'Shuffle Seed',
    cardsHeading: 'Cards Drawn',
    cardLabel: 'Card',
    elementLabel: 'Element',
    corrLabel: 'Correspondence',
    slotNoteLabel: 'Position Note',
    structureHeading: 'Structural & Elemental Dignities Overview',
    compLabel: 'Composition',
    elementsLabel: 'Elements',
    dignitiesLabel: 'Adjacent Dignities',
    notesHeading: 'Reader Preliminary Notes',
    reqHeading: 'Interpretation Request',
    reqIntro: (deckName) =>
      `Please provide a clear, grounded, unbiased tarot interpretation based strictly on the spread positions, upright/reversed orientations, ${deckName} symbolism, elemental balance, and adjacent elemental dignities above:`,
    reqBullets: [
      '1. Synthesize the overarching pattern and core tension across the spread first.',
      '2. Analyze each position in context and highlight meaningful interactions between neighboring cards.',
      '3. Offer practical, candid takeaways without fatalism, flattery, or generic filler.',
    ],
  },
  ja: {
    title: 'タロット展開の構造化記録（AI リーディング補助用）',
    metaHeading: '基本情報',
    deckLabel: '使用体系',
    spreadLabel: 'スプレッド',
    inquiryLabel: '問い',
    noInquiry: '具体的な設問なし（カード全体の文脈から読解）',
    refLabel: '参照コード',
    dateLabel: '日時',
    seedLabel: 'シャッフル乱数',
    cardsHeading: '展開カード一覧',
    cardLabel: 'カード',
    elementLabel: '元素',
    corrLabel: '対応',
    slotNoteLabel: '位置メモ',
    structureHeading: '構造・エレメンタル・ディグニティ',
    compLabel: '構成比',
    elementsLabel: '四元素分布',
    dignitiesLabel: '隣接ディグニティ',
    notesHeading: 'リーダーの初期メモ',
    reqHeading: 'リーディング方針',
    reqIntro: (deckName) =>
      `上記の配置定義・正逆位置・「${deckName}」体系の伝統的象徴・元素バランス・隣接関係に基づき、客観的かつ構造的に解説してください：`,
    reqBullets: [
      '1. まず展開全体の構造・優勢/欠如元素・核心的な緊張関係を要約する。',
      '2. 各位置の文脈に沿って個別に分析し、隣接カード間の呼応・強化・相克を示す。',
      '3. 宿命論や誇張を避け、実務的で冷静な示唆を提示する。',
    ],
  },
  fr: {
    title: 'Tirage de Tarot — Contexte structuré pour interprétation',
    metaHeading: 'Métadonnées de séance',
    deckLabel: 'Tradition du jeu',
    spreadLabel: 'Tirage',
    inquiryLabel: 'Question',
    noInquiry: 'Tirage ouvert (aucune question précise saisie)',
    refLabel: 'Référence',
    dateLabel: 'Date',
    seedLabel: 'Graine de mélange',
    cardsHeading: 'Lames tirées',
    cardLabel: 'Lame',
    elementLabel: 'Élément',
    corrLabel: 'Correspondance',
    slotNoteLabel: 'Note de position',
    structureHeading: 'Structure et dignités élémentaires',
    compLabel: 'Composition',
    elementsLabel: 'Éléments',
    dignitiesLabel: 'Dignités adjacentes',
    notesHeading: 'Notes préliminaires',
    reqHeading: 'Demande d’interprétation',
    reqIntro: (deckName) =>
      `Veuillez fournir une lecture claire, rigoureuse et nuancée fondée strictement sur les positions, le sens droit/renversé, la tradition « ${deckName} », l’équilibre élémentaire et les dignités adjacentes :`,
    reqBullets: [
      '1. Synthétisez d’abord la dynamique globale et la tension centrale du tirage.',
      '2. Analysez chaque lame dans son contexte et ses interactions avec les lames voisines.',
      '3. Proposez des pistes concrètes et lucides, sans fatalisme ni banalités.',
    ],
  },
  es: {
    title: 'Lectura de Tarot — Contexto estructurado para interpretación',
    metaHeading: 'Datos de la sesión',
    deckLabel: 'Tradición de la baraja',
    spreadLabel: 'Tirada',
    inquiryLabel: 'Consulta',
    noInquiry: 'Lectura abierta (sin pregunta textual específica)',
    refLabel: 'Referencia',
    dateLabel: 'Fecha',
    seedLabel: 'Semilla de mezcla',
    cardsHeading: 'Cartas extraídas',
    cardLabel: 'Carta',
    elementLabel: 'Elemento',
    corrLabel: 'Correspondencia',
    slotNoteLabel: 'Nota de posición',
    structureHeading: 'Estructura y dignidades elementales',
    compLabel: 'Composición',
    elementsLabel: 'Elementos',
    dignitiesLabel: 'Dignidades adyacentes',
    notesHeading: 'Notas preliminares del lector',
    reqHeading: 'Solicitud de interpretación',
    reqIntro: (deckName) =>
      `Ofrece una lectura clara, objetiva y rigurosa basada estrictamente en las posiciones, orientaciones, simbolismo tradicional de «${deckName}», balance elemental y dignidades adyacentes:`,
    reqBullets: [
      '1. Sintetiza primero el patrón general y la tensión principal de la tirada.',
      '2. Analiza cada posición en contexto destacando la interacción entre cartas vecinas.',
      '3. Ofrece conclusiones prácticas y directas, sin fatalismo ni lugares comunes.',
    ],
  },
  de: {
    title: 'Tarot-Legung — Strukturierter Kontext zur Deutung',
    metaHeading: 'Sitzungsdaten',
    deckLabel: 'Deck-Tradition',
    spreadLabel: 'Legesystem',
    inquiryLabel: 'Frage',
    noInquiry: 'Offene Legung (keine spezifische Frage angegeben)',
    refLabel: 'Referenz',
    dateLabel: 'Datum',
    seedLabel: 'Misch-Seed',
    cardsHeading: 'Gezogene Karten',
    cardLabel: 'Karte',
    elementLabel: 'Element',
    corrLabel: 'Zuordnung',
    slotNoteLabel: 'Positionsnotiz',
    structureHeading: 'Struktur & Elementar-Würden',
    compLabel: 'Zusammensetzung',
    elementsLabel: 'Elemente',
    dignitiesLabel: 'Nachbarschafts-Würden',
    notesHeading: 'Vorläufige Notizen',
    reqHeading: 'Deutungsauftrag',
    reqIntro: (deckName) =>
      `Bitte erstelle eine klare, sachliche und ausgewogene Deutung streng auf Basis der Positionen, Ausrichtungen, der Tradition „${deckName}“, der Elementverteilung und der Nachbarschafts-Würden:`,
    reqBullets: [
      '1. Fasse zunächst das Gesamtmuster und die Kernspannung der Legung zusammen.',
      '2. Analysiere jede Position im Kontext sowie die Wechselwirkungen benachbarter Karten.',
      '3. Gib nüchterne, praxisnahe Hinweise ohne Fatalismus oder Floskeln.',
    ],
  },
};

export function buildReadingMarkdown(params: {
  question: string;
  querent?: string;
  spread: SpreadTemplate;
  cards: PlacedCard[];
  interpretation: string;
  traditionId?: TarotTraditionId;
  createdAt?: number;
  language?: AppLanguage;
}): string {
  const {
    question,
    querent,
    spread,
    cards,
    interpretation,
    traditionId = 'rws',
    createdAt = Date.now(),
    language = 'zh',
  } = params;
  const t = UI_TEXT[language];
  const labels = AI_EXPORT_LABELS[language];
  const locale = LANGUAGE_OPTION_MAP[language].htmlLang;
  const dateStr = new Date(createdAt).toLocaleString(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  const tradMeta = TRADITION_MAP[traditionId] ?? TRADITION_MAP.rws;
  const analysis = analyzeSpreadStructure(cards, traditionId, language);
  const slotMap = new Map(spread.slots.map((s) => [s.id, s]));
  const spreadLabel = getLocalizedSpreadName(spread, language);

  const lines: string[] = [
    `# ${question.trim() || spreadLabel}`,
    '',
    `- ${labels.dateLabel}: ${dateStr}`,
    `- ${labels.deckLabel}: ${tradMeta.name[language]} (${tradMeta.year})`,
    `- ${labels.spreadLabel}: ${spreadLabel}`,
  ];
  if (querent?.trim()) lines.push(`- ${labels.refLabel}: ${querent.trim()}`);
  lines.push('', `## ${labels.cardsHeading}`, '');

  cards.forEach((placed, idx) => {
    const card = getTraditionCard(traditionId, placed.cardId);
    if (!card) return;
    const slot = slotMap.get(placed.slotId);
    const posTitle =
      placed.customLabel || getLocalizedSlotLabel(slot, language, `${t.table.slotPrefix} ${idx + 1}`);
    const orient = placed.isReversed ? t.table.reversed : t.table.upright;
    const tag = placed.isClarifier
      ? ` [${t.table.clarifier}]`
      : placed.rotation === 90
      ? ` [${t.table.crossing}]`
      : '';
    const cardTitle = getLocalizedCardName(card, traditionId, language);
    lines.push(`${idx + 1}. **${posTitle}**${tag}: ${cardTitle} · ${orient}`);
    if (placed.note?.trim()) lines.push(`   > ${placed.note.trim()}`);
  });

  if (analysis.totalRevealed > 0) {
    lines.push(
      '',
      `## ${t.table.structureTab}`,
      '',
      `- ${t.table.majorRatio}: ${analysis.majorCount}/${analysis.totalRevealed} · ${t.table.reversedCount}: ${analysis.reversedCount} · ${t.table.courtCount}: ${analysis.courtCount}`,
      `- ${t.elements.fire} ${analysis.elements.fire} · ${t.elements.water} ${analysis.elements.water} · ${t.elements.air} ${analysis.elements.air} · ${t.elements.earth} ${analysis.elements.earth}`
    );
    if (analysis.dignities.length > 0) {
      lines.push(
        `- ${t.table.dignitiesTitle}: ${analysis.dignities
          .map(
            (d) =>
              `${getLocalizedCardName(d.leftCard, traditionId, language)} ↔ ${getLocalizedCardName(
                d.rightCard,
                traditionId,
                language
              )} (${t.dignities[d.relation]})`
          )
          .join('; ')}`
      );
    }
  }

  if (interpretation.trim()) {
    lines.push('', `## ${t.table.notesLabel}`, '', interpretation.trim());
  }

  return lines.join('\n');
}

/** Reliable clipboard copy with non-HTTPS LAN mobile fallback */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to textarea fallback
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.pointerEvents = 'none';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Build a clean, self-contained structured reading prompt ready to paste into
 * any AI assistant across all 6 languages and all 3 historical tarot traditions.
 */
export function buildAiPromptExport(params: {
  question: string;
  querent?: string;
  spread: SpreadTemplate;
  cards: PlacedCard[];
  interpretation: string;
  traditionId?: TarotTraditionId;
  createdAt?: number;
  language?: AppLanguage;
  entropyTag?: string;
}): string {
  const {
    question,
    querent,
    spread,
    cards,
    interpretation,
    traditionId = 'rws',
    createdAt = Date.now(),
    language = 'zh',
    entropyTag,
  } = params;

  const t = UI_TEXT[language];
  const L = AI_EXPORT_LABELS[language];
  const locale = LANGUAGE_OPTION_MAP[language].htmlLang;
  const tradMeta = TRADITION_MAP[traditionId] ?? TRADITION_MAP.rws;
  const deckDisplay = `${tradMeta.name[language]} (${tradMeta.year})`;

  const revealed = cards.filter((c) => c.isRevealed);
  const targetCards = revealed.length > 0 ? revealed : cards;
  const analysis = analyzeSpreadStructure(targetCards, traditionId, language);
  const slotMap = new Map(spread.slots.map((s) => [s.id, s]));

  const dateStr = new Date(createdAt).toLocaleString(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  const spreadLabel = getLocalizedSpreadName(spread, language);
  const spreadDesc = getLocalizedSpreadDesc(spread, language);

  const lines: string[] = [
    `# ${L.title}`,
    '',
    `## ${L.metaHeading}`,
    `- ${L.deckLabel}: ${deckDisplay}`,
    `- ${L.spreadLabel}: ${spreadLabel}${spreadDesc ? ` (${spreadDesc})` : ''}`,
    `- ${L.inquiryLabel}: ${question.trim() || L.noInquiry}`,
  ];
  if (querent?.trim()) lines.push(`- ${L.refLabel}: ${querent.trim()}`);
  lines.push(`- ${L.dateLabel}: ${dateStr}`);
  if (entropyTag) lines.push(`- ${L.seedLabel}: ${entropyTag}`);

  lines.push('', `## ${L.cardsHeading}`);
  targetCards.forEach((placed, idx) => {
    const card = getTraditionCard(traditionId, placed.cardId);
    if (!card) return;
    const slot = slotMap.get(placed.slotId);
    const posName =
      placed.customLabel || getLocalizedSlotLabel(slot, language, `${t.table.slotPrefix} ${idx + 1}`);
    const orient = placed.isReversed ? t.table.reversed : t.table.upright;
    const flags = [
      placed.rotation === 90 ? t.table.crossing : '',
      placed.isClarifier ? t.table.clarifier : '',
    ]
      .filter(Boolean)
      .join(', ');
    const flagStr = flags ? ` [${flags}]` : '';

    const cardTitle = getLocalizedCardName(card, traditionId, language);
    const elLabel = t.elements[card.element];
    const astro = getLocalizedAstrology(card.astrology, language);

    let extraAttr = '';
    if (traditionId === 'rws') {
      const locBookT = getCachedLocaleLiterature(language)?.bookT?.[card.id];
      const bt = resolveBookT(card.id, language === 'zh' ? 'zh' : 'en', language !== 'zh');
      const btTitle = locBookT?.title ?? bt?.title;
      if (btTitle) extraAttr = ` | Book T: ${btTitle}`;
    } else if (traditionId === 'sola-busca' && SOLA_BUSCA_TRUMPS[card.id]) {
      const sb = SOLA_BUSCA_TRUMPS[card.id];
      extraAttr = ` | 1491: ${sb.nameIt}`;
    }

    lines.push(`${idx + 1}. **${posName}**${flagStr}`);
    lines.push(
      `   - ${L.cardLabel}: **${cardTitle}** (${orient}) | ${L.elementLabel}: ${elLabel}${
        traditionId !== 'sola-busca' ? ` | ${L.corrLabel}: ${astro}` : ''
      }${extraAttr}`
    );
    if (placed.note?.trim()) {
      lines.push(`   - ${L.slotNoteLabel}: ${placed.note.trim()}`);
    }
  });

  if (analysis.totalRevealed > 0) {
    lines.push('', `## ${L.structureHeading}`);
    lines.push(
      `- ${L.compLabel}: ${t.table.majorRatio} ${analysis.majorCount}/${analysis.totalRevealed} | ${t.table.reversedCount} ${analysis.reversedCount} | ${t.table.courtCount} ${analysis.courtCount}`
    );
    lines.push(
      `- ${L.elementsLabel}: ${t.elements.fire} ${analysis.elements.fire} | ${t.elements.water} ${analysis.elements.water} | ${t.elements.air} ${analysis.elements.air} | ${t.elements.earth} ${analysis.elements.earth}`
    );
    if (analysis.dignities.length > 0) {
      lines.push(
        `- ${L.dignitiesLabel}: ${analysis.dignities
          .map(
            (d) =>
              `${getLocalizedCardName(d.leftCard, traditionId, language)} ↔ ${getLocalizedCardName(
                d.rightCard,
                traditionId,
                language
              )} (${t.dignities[d.relation]})`
          )
          .join('; ')}`
      );
    }
  }

  if (interpretation.trim()) {
    lines.push('', `## ${L.notesHeading}`, interpretation.trim());
  }

  lines.push('', `## ${L.reqHeading}`, L.reqIntro(deckDisplay), ...L.reqBullets);

  return lines.join('\n');
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export async function exportSpreadAsPng(params: {
  question: string;
  spread: SpreadTemplate;
  cards: PlacedCard[];
  traditionId?: TarotTraditionId;
  deckSkinId: string;
  customDeck?: CustomDeckSkin | null;
  skin: AppSkinId;
  language?: AppLanguage;
}): Promise<void> {
  const {
    question,
    spread,
    cards,
    traditionId = 'rws',
    deckSkinId,
    customDeck,
    skin,
    language = 'zh',
  } = params;
  const t = UI_TEXT[language];
  const locale = LANGUAGE_OPTION_MAP[language].htmlLang;
  const tradMeta = TRADITION_MAP[traditionId] ?? TRADITION_MAP.rws;
  const skinMeta = APP_SKIN_MAP[skin];
  const isDark = skinMeta.isDark;

  const W = 1600;
  const H = 1100;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const bg = skinMeta.swatches[0];
  const ink = isDark ? '#eae5dc' : '#181614';
  const muted = isDark ? '#8a8276' : '#6a6359';
  const line = isDark ? 'rgba(234,229,220,0.14)' : 'rgba(24,22,20,0.12)';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = line;
  ctx.lineWidth = 1;
  ctx.strokeRect(40, 40, W - 80, H - 80);

  const dateStr = new Date().toLocaleDateString(locale);
  const brandWord = getAppName(language).toUpperCase();
  ctx.fillStyle = ink;
  ctx.font = '400 16px "Marcellus", Georgia, serif';
  ctx.fillText(brandWord, 76, 84);
  const brandW = ctx.measureText(brandWord).width;
  ctx.fillStyle = muted;
  ctx.font = '500 15px "DM Sans", "Noto Sans SC", "Noto Sans JP", sans-serif';
  ctx.fillText(
    `  ·  ${tradMeta.name[language]}  ·  ${getLocalizedSpreadName(spread, language)}`,
    76 + brandW + 4,
    84
  );
  ctx.textAlign = 'right';
  ctx.font = '400 14px "JetBrains Mono", monospace';
  ctx.fillText(dateStr, W - 76, 84);
  ctx.textAlign = 'left';

  if (question.trim()) {
    ctx.fillStyle = ink;
    ctx.font = '500 26px "Newsreader", "Noto Serif SC", "Shippori Mincho", Georgia, serif';
    const qText = question.trim().length > 46 ? `${question.trim().slice(0, 46)}…` : question.trim();
    ctx.fillText(qText, 76, 126);
  }

  const stageX = 110;
  const stageY = 172;
  const stageW = W - 220;
  const stageH = H - 292;

  const revealed = cards.filter((c) => c.isRevealed);
  const count = Math.max(revealed.length, 1);
  const sampleFace = revealed[0]
    ? resolveCardFace(
        getTraditionCard(traditionId, revealed[0].cardId)!,
        deckSkinId,
        customDeck
      )
    : null;
  const deckAspect = sampleFace?.aspectRatio ?? 0.6;
  const baseW = count >= 8 ? 108 : count >= 5 ? 140 : count >= 3 ? 174 : 216;
  const cardW = Math.round(baseW * Math.min(1, deckAspect / 0.6));
  const cardH = Math.round(cardW / deckAspect);

  const sorted = [...revealed].sort((a, b) => a.zIndex - b.zIndex);
  const slotMap = new Map(spread.slots.map((s) => [s.id, s]));

  for (const placed of sorted) {
    const card = getTraditionCard(traditionId, placed.cardId);
    if (!card) continue;
    const face = resolveCardFace(card, deckSkinId, customDeck);
    const cx = stageX + (placed.x / 100) * stageW;
    const cy = stageY + (placed.y / 100) * stageH;
    try {
      const img = await loadImage(face.src);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((((placed.rotation || 0) + (placed.isReversed ? 180 : 0)) * Math.PI) / 180);
      ctx.shadowColor = isDark ? 'rgba(0,0,0,0.5)' : 'rgba(20,16,10,0.18)';
      ctx.shadowBlur = 20;
      ctx.shadowOffsetY = 8;
      if (face.filterClass === 'rws-img-centennial') {
        ctx.filter = 'sepia(0.24) saturate(0.76) contrast(0.95) brightness(0.96)';
      } else if (face.filterClass === 'rws-img-etching') {
        ctx.filter = 'grayscale(0.88) sepia(0.22) contrast(1.06) brightness(0.95)';
      }
      ctx.fillStyle = face.paperGround;
      ctx.fillRect(-cardW / 2, -cardH / 2, cardW, cardH);
      const imgRatio = img.naturalWidth > 0 && img.naturalHeight > 0 ? img.naturalWidth / img.naturalHeight : deckAspect;
      let drawW = cardW;
      let drawH = cardH;
      if (imgRatio > cardW / cardH) {
        drawH = cardW / imgRatio;
      } else {
        drawW = cardH * imgRatio;
      }
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.filter = 'none';
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = line;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-cardW / 2, -cardH / 2, cardW, cardH);
      ctx.restore();
    } catch {
      // skip
    }
  }

  const legend = sorted.map((p, i) => {
    const c = getTraditionCard(traditionId, p.cardId);
    const s = slotMap.get(p.slotId);
    const pos = p.customLabel || getLocalizedSlotLabel(s, language, `#${i + 1}`);
    const name = c ? getLocalizedCardName(c, traditionId, language) : '';
    return `${i + 1}. ${pos} ${name}${p.isReversed ? ` (${t.table.reversedShort})` : ''}`;
  });
  ctx.fillStyle = muted;
  ctx.font = '400 13px "DM Sans", "Noto Sans SC", "Noto Sans JP", sans-serif';
  ctx.fillText(legend.slice(0, 5).join('   ·   '), 76, H - 72);
  if (legend.length > 5) ctx.fillText(legend.slice(5, 10).join('   ·   '), 76, H - 50);

  const link = document.createElement('a');
  link.download = `citrinitas-${traditionId}-${spread.id}-${new Date().toISOString().slice(0, 10)}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
