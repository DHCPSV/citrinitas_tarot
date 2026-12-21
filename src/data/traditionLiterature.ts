import type { AppLanguage, ElementType, SuitType, TarotTraditionId } from '../types/tarot';
import { resolveBookT } from './bookT';
import type { LocaleLiteratureBundle } from './locales/types';
import { resolveWaite1910 } from './primarySources';
import { SOLA_BUSCA_TRUMPS } from './tarotSystems';

const LOCALE_CACHE: Partial<Record<AppLanguage, LocaleLiteratureBundle>> = {};

export function getCachedLocaleLiterature(lang: AppLanguage): LocaleLiteratureBundle | null {
  return LOCALE_CACHE[lang] ?? null;
}

/**
 * Lazy-loads the scholarly primary-source translation bundle for ja / fr / es / de
 * so the main JS bundle stays lean while every UI language renders pure native books
 * with a working 1-click toggle back to each work's original language (English / Français).
 */
export async function loadLocaleLiterature(
  lang: AppLanguage
): Promise<LocaleLiteratureBundle | null> {
  if (lang === 'zh' || lang === 'en') return null;
  if (LOCALE_CACHE[lang]) return LOCALE_CACHE[lang] ?? null;

  let bundle: LocaleLiteratureBundle | null = null;
  if (lang === 'ja') {
    const mod = await import('./locales/literature.ja');
    bundle = mod.LITERATURE_JA;
  } else if (lang === 'fr') {
    const mod = await import('./locales/literature.fr');
    bundle = mod.LITERATURE_FR;
  } else if (lang === 'es') {
    const mod = await import('./locales/literature.es');
    bundle = mod.LITERATURE_ES;
  } else if (lang === 'de') {
    const mod = await import('./locales/literature.de');
    bundle = mod.LITERATURE_DE;
  }

  if (bundle) LOCALE_CACHE[lang] = bundle;
  return bundle;
}

export interface UnifiedPrimaryLiterature {
  /** Authoritative work heading in current UI language (or original when toggled) */
  workHeading: string;
  /** Subtitle / Septenary / Esoteric Title (Book T for RWS, Papus Septenary for Marseille, 1491 Plate Identity for Sola Busca) */
  subAttributionLabel: string;
  subAttributionValue: string;
  /** Optional Kabbalah / Tree of Life correspondence (RWS Book T) */
  sephirah?: string;
  /** Original language code of this reference book */
  originalLang: AppLanguage;
  originalLangNativeLabel: string;
  /** Whether toggle to original language should be shown (true whenever uiLang !== originalLang) */
  canToggleOriginal: boolean;
  isShowingOriginal: boolean;
  meaningUp: string;
  meaningRev: string;
  exposition: string;
  citation: string;
}

/* ==========================================================================
   TAROT DE MARSEILLE — Papus (Gérard Encausse), "Le Tarot des Bohémiens"
   (Paris, 1889; Public Domain) & Classical French Woodblock Pip System
   ========================================================================== */
interface MarseilleMajorSource {
  titleFr: string;
  septenaryZh: string;
  septenaryEn: string;
  septenaryFr: string;
  upFr: string;
  revFr: string;
  expFr: string;
  upZh: string;
  revZh: string;
  expZh: string;
  upEn: string;
  revEn: string;
  expEn: string;
}

const PAPUS_MAJORS: Record<string, MarseilleMajorSource> = {
  'major-00': {
    titleFr: 'Le Mat',
    septenaryZh: '无序号 · 绝对与自由流通之灵',
    septenaryEn: 'Unnumbered · Synthesizing Absolute',
    septenaryFr: 'Sans nombre · L’Absolu et le mouvement libre',
    upFr: 'Impulsion libre, départ sans attache, spontanéité, quête d’expérience, énergie non canalisée.',
    revFr: 'Folie, irréflexion, extravagance, fuite devant les responsabilités, dispersion.',
    expFr: 'Dans le Tarot de Marseille, Le Mat ne porte aucun chiffre : il circule librement à travers tout l’ensemble des arcanes. Pèlerin au bâton et au baluchon, talonné par un animal qui le presse d’avancer, il représente chez Papus la force vitale encore libre de toute forme fixe.',
    upZh: '自由冲动、无羁启程、自发直觉、探求经验、尚未被形质约束的生命原力。',
    revZh: '盲目轻率、铺张失度、逃避责任、精气涣散、无所依归。',
    expZh: '在古典马赛塔罗中，「愚者（Le Mat）」不列序号，可自由穿行于全部大牌之间。木刻画面绘行者肩荷行囊、手执长杖，脚下走兽拉扯催促；帕普斯（1889）将其定位为超越三重七元序列之外的流转原力，象征尚未定型之前的绝对潜能与盲动之间的临界态。',
    upEn: 'Unbound impulse, spontaneous departure, pursuit of direct experience, vital energy free of fixed form.',
    revEn: 'Folly, thoughtlessness, extravagance, evasion of responsibility, scattered momentum.',
    expEn: 'In the Tarot de Marseille, Le Mat carries no numeral and moves freely across the entire sequence. Carrying staff and bundle while an animal urges him onward, he represents in Papus (1889) the vital force outside the three septenaries—unfixed potential poised between liberation and blind folly.',
  },
  'major-01': {
    titleFr: 'I · Le Bateleur',
    septenaryZh: '第一七元（神界 / 原理）· 意志起点',
    septenaryEn: '1st Septenary (Theogony) · Active Principle',
    septenaryFr: '1er Septénaire (Théogonie) · Principe actif',
    upFr: 'Volonté créatrice, habileté, initiative, maîtrise naissante, commencement d’une entreprise.',
    revFr: 'Ruse, charlatanisme, dispersion, hésitation, talent mal employé.',
    expFr: 'Le Bateleur se tient devant sa table garnie d’outils (coupes, couteau, deniers, baguette), coiffé du chapeau en forme de lemniscate. Papus y voit l’Unité agissante et la volonté humaine mettant en œuvre les éléments matériels.',
    upZh: '创造意志、技艺机敏、主动开创、初展身手、开启新局。',
    revZh: '狡黠虚浮、能量涣散、迟疑不决、才能误用。',
    expZh: '魔术师（Le Bateleur，原意「杂耍艺匠」）立于陈列四组器物的长案之前，宽檐帽形如无穷符号（∞）。帕普斯（1889）视其为第一七元之首——代表单一主动原理与人类意志如何调动既有材料开启实作。',
    upEn: 'Creative will, skill, initiative, emerging mastery, beginning of an active enterprise.',
    revEn: 'Artifice, charlatanism, scattered energy, hesitation, misapplied skill.',
    expEn: 'Standing before a three-legged table holding the implements of the four suits beneath a lemniscate-shaped hat, Le Bateleur represents in Papus (1889) the Active Principle of Unity: human will shaping raw materials into concrete action.',
  },
  'major-02': {
    titleFr: 'II · La Papesse',
    septenaryZh: '第一七元 · 隐秘与受纳原理',
    septenaryEn: '1st Septenary · Passive & Receptive Principle',
    septenaryFr: '1er Septénaire · Principe passif et sanctuaire',
    upFr: 'Science secrète, intuition, gestation silencieuse, patience, connaissance intérieure, discrétion.',
    revFr: 'Dissimulation, savoir superficiel, froideur, secret pesant, inertie.',
    expFr: 'Assise devant un voile tendu, tenant un livre ouvert sur ses genoux, La Papesse (remplacée par Junon dans le Tarot de Besançon) incarne chez Papus le Sanctuaire, la loi intérieure et la maturation cachée avant l’action.',
    upZh: '隐微学识、直觉洞察、缄默孕育、耐心守密、内在法度。',
    revZh: '刻意隐瞒、浮表之知、冷漠疏离、迟滞不前。',
    expZh: '女教宗（La Papesse，贝桑松版作天后朱诺）端坐帷幕之前，膝上摊开典籍。帕普斯（1889）称之为「圣所」与阴性受纳原理，象征外显行动之前的深层积累、静观与隐秘知识。',
    upEn: 'Hidden science, intuition, silent gestation, patience, interior knowledge, discretion.',
    revEn: 'Concealment, superficial knowledge, emotional coldness, heavy secrecy, inertia.',
    expEn: 'Seated before a veil with an open book upon her lap (replaced by Juno in the Besançon variant), La Papesse embodies in Papus (1889) the Sanctuary—the receptive principle of hidden study and patient gestation.',
  },
  'major-03': {
    titleFr: 'III · L’Impératrice',
    septenaryZh: '第一七元 · 丰产与显现原理',
    septenaryEn: '1st Septenary · Generation & Expression',
    septenaryFr: '1er Septénaire · Fécondité et expression',
    upFr: 'Fécondité, création vive, intelligence pratique, abondance, rayonnement, action féconde.',
    revFr: 'Stérilité passagère, dissipation, vanité, surcharge, projet inachevé.',
    expFr: 'Couronnée et tenant le sceptre ainsi que l’écu à l’aigle, L’Impératrice unit l’actif et le passif pour engendrer la forme vivante. Papus l’associe à la génération universelle et à l’intelligence qui produit.',
    upZh: '丰产创造、生机盎然、务实才智、表达通畅、成果显现。',
    revZh: '暂时的匮乏阻滞、铺张虚荣、精力分散、半途而废。',
    expZh: '女皇手持权杖与鹰徽盾牌，端坐王座。在帕普斯的法式三元结构中，数字三调和了魔术师（一）与女教宗（二），象征生命孕育、创造力具象化与丰沛产出。',
    upEn: 'Fecundity, vivid creation, practical intelligence, abundance, productive expression.',
    revEn: 'Temporary block, dissipation, vanity, overextension, unfinished project.',
    expEn: 'Crowned with scepter and eagle shield, L’Impératrice reconciles Active (I) and Receptive (II) into living generation. Papus (1889) associates her with universal fruitfulness and productive intelligence.',
  },
  'major-04': {
    titleFr: 'IIII · L’Empereur',
    septenaryZh: '第一七元 · 稳固与实现原理',
    septenaryEn: '1st Septenary · Realization & Authority',
    septenaryFr: '1er Septénaire · Réalisation et autorité',
    upFr: 'Stabilité, autorité légitime, réalisation concrète, structure durable, protection, raison ferme.',
    revFr: 'Rigidité, abus de pouvoir, obstination, manque de maîtrise ou d’assise.',
    expFr: 'De profil, jambes croisées formant le chiffre 4, L’Empereur appuie son sceptre sur le monde matériel. Papus y reconnaît le Quaternaire réalisé : l’ordre, la loi civile et la solidité des fondations.',
    upZh: '稳固根基、正当权威、务实落成、秩序结构、庇护与理性。',
    revZh: '僵化专断、滥用权柄、固执己见、缺乏掌控与根基。',
    expZh: '马赛木刻中的皇帝呈侧身坐姿，双腿交叉构成数字 4 之形，脚旁立有鹰盾。帕普斯（1889）视四为物质界「实现」之数，主世俗权柄、稳固框架与执行定力。',
    upEn: 'Stability, legitimate authority, concrete realization, durable structure, protection, firm reason.',
    revEn: 'Rigidity, abuse of authority, obstinacy, lack of structure or grounding.',
    expEn: 'Shown in profile with crossed legs forming the numeral four beside his eagle shield, L’Empereur signifies in Papus (1889) the realized Quaternary: civil order, durable structure, and steadfast execution.',
  },
  'major-05': {
    titleFr: 'V · Le Pape',
    septenaryZh: '第一七元 · 传统、教诲与桥梁',
    septenaryEn: '1st Septenary · Doctrine & Spiritual Mediation',
    septenaryFr: '1er Septénaire · Tradition et médiation',
    upFr: 'Enseignement, conseil sage, alliance morale, tradition vivante, médiation, bienveillance.',
    revFr: 'Dogmatisme, conseil erroné, intolérance, conformisme stérile.',
    expFr: 'Bénissant deux disciples tonsurés de la main droite et tenant la croix triple, Le Pape (Jupiter dans le Besançon) figure chez Papus le lien entre la loi supérieure et la vie sociale.',
    upZh: '正统教诲、明智忠告、道义盟约、活态传统、调解与慈惠。',
    revZh: '教条僵化、误导建议、偏狭不宽容、盲目守旧。',
    expZh: '教宗（贝桑松版作主神朱庇特）右手施祝福礼，左手执三重十字权杖，面前跪立两名学徒。帕普斯（1889）视其为连接高层原则与人间法度的桥梁、师承与伦理规范。',
    upEn: 'Instruction, wise counsel, moral alliance, living tradition, mediation, benevolence.',
    revEn: 'Dogmatism, misguided advice, intolerance, rigid conformity.',
    expEn: 'Blessing two kneeling figures while holding the triple cross (depicted as Jupiter in Besançon), Le Pape represents in Papus (1889) the bridge between higher principle and social ethics—mentorship and formal lineage.',
  },
  'major-06': {
    titleFr: 'VI · L’Amoureux',
    septenaryZh: '第一七元 · 试炼、抉择与平衡',
    septenaryEn: '1st Septenary · Trial, Free Will & Choice',
    septenaryFr: '1er Septénaire · Épreuve et libre arbitre',
    upFr: 'Choix décisif, libre arbitre, affinité du cœur, union consentie, harmonie après l’épreuve.',
    revFr: 'Hésitation prolongée, tentation, tiraillement, choix imprudent, discorde.',
    expFr: 'À la différence du Rider-Waite, le Marseille montre un jeune homme placé entre deux femmes sous la flèche d’un ange solaire : c’est par excellence l’arcane du carrefour moral et de l’engagement conscient.',
    upZh: '关键抉择、自由意志、心意契合、审慎盟约、历经权衡后的和谐。',
    revZh: '久拖难决、受诱动摇、内心拉扯、轻率选择与分歧。',
    expZh: '与韦特版亚当夏娃构图迥异，古典马赛牌绘一名青年立于两位女性之间，上方太阳天使张弓欲射：此牌在帕普斯（1889）体系中首要象征人生十字路口的道德试炼与清醒抉择。',
    upEn: 'Decisive choice, free will, heartfelt affinity, conscious union, harmony earned through trial.',
    revEn: 'Prolonged hesitation, temptation, divided loyalties, rash choice, discord.',
    expEn: 'Unlike RWS’s Edenic couple, classical Marseille depicts a youth standing between two women beneath a solar archer: in Papus (1889), this is preeminently the arcanum of moral crossroads and free will.',
  },
  'major-07': {
    titleFr: 'VII · Le Chariot',
    septenaryZh: '第一七元终章 · 凯旋与驾驭',
    septenaryEn: 'End of 1st Septenary · Triumph & Command',
    septenaryFr: 'Clôture du 1er Septénaire · Triomphe',
    upFr: 'Triomphe, avancée résolue, maîtrise des forces contraires, voyage, conquête, progrès rapide.',
    revFr: 'Précipitation, perte de contrôle, orgueil, conflit de direction, blocage.',
    expFr: 'Le prince couronné avance sur un char tiré par deux chevaux aux directions divergentes, sans rênes visibles : chez Papus, le Septénaire s’achève par la victoire de l’esprit maîtrisant les courants opposés.',
    upZh: '凯旋推进、坚定前行、驾驭对立之力、远行突破、迅速进展。',
    revZh: '急躁失控、骄矜自大、方向抵牾、行进受阻。',
    expZh: '戴冠王子立于华盖战车之上，前方两匹骏马朝向各异却无显明缰绳。在帕普斯（1889）架构中，第七牌完成第一七元，象征心智驾驭相反冲动、赢得外显凯旋。',
    upEn: 'Triumph, resolute advance, mastery of opposing drives, journey, swift progress.',
    revEn: 'Rashness, loss of control, hubris, conflicting directions, stalled momentum.',
    expEn: 'A crowned prince rides a canopied chariot drawn by two horses straining in opposite directions without reins: in Papus (1889), card VII completes the First Septenary as victory through self-command.',
  },
  'major-08': {
    titleFr: 'VIII · La Justice',
    septenaryZh: '第二七元（人界 / 道德）· 均衡与法度',
    septenaryEn: '2nd Septenary (Androgony) · Equilibrium & Law',
    septenaryFr: '2e Septénaire (Androgonie) · Équilibre',
    upFr: 'Équilibre, droiture, jugement équitable, loi de cause à effet, contrat clair, rigueur.',
    revFr: 'Partialité, complication juridique, jugement excessif, déséquilibre, déni des faits.',
    expFr: 'Dans l’ordre historique de Marseille, La Justice occupe toujours le rang VIII (et non XI). Assise de face avec l’épée droite et la balance, elle ouvre chez Papus le second septénaire consacré à la loi morale.',
    upZh: '均衡公允、正直明断、因果法则、清晰契约、严谨自持。',
    revZh: '偏颇不公、律法纠葛、严苛失度、失衡或回避事实。',
    expZh: '马赛传统中，正义恒居第八位（而非韦特版的第十一位）。正面端坐的人物右手竖剑、左手持天平，开启帕普斯（1889）第二七元（道德与理性界），主客观裁断与因果平衡。',
    upEn: 'Equilibrium, rectitude, fair judgment, cause and effect, clear contract, rigor.',
    revEn: 'Bias, legal entanglement, excessive severity, imbalance, evasion of accountability.',
    expEn: 'In authentic Marseille order, Justice holds position VIII (not XI). Seated facing forward with upright sword and scales, she opens Papus’s Second Septenary of moral law and equilibrium.',
  },
  'major-09': {
    titleFr: 'VIIII · L’Hermite',
    septenaryZh: '第二七元 · 审慎与内在明灯',
    septenaryEn: '2nd Septenary · Prudence & Inner Inquiry',
    septenaryFr: '2e Septénaire · Prudence et lumière intérieure',
    upFr: 'Prudence, recul lucide, sagesse mûrie par le temps, recherche solitaire, discrétion.',
    revFr: 'Isolement excessif, méfiance stérile, lenteur paralysante, refus d’aide.',
    expFr: 'Enveloppé de son manteau, le vieillard éclaire son pas d’une lanterne à demi voilée tout en s’appuyant sur un bâton. Papus y lit la circonspection qui protège la lumière intérieure.',
    upZh: '审慎周密、清醒退省、岁月沉淀的智慧、独处钻研、守拙节制。',
    revZh: '过度孤立、多疑封闭、迟滞畏缩、拒绝外界援助。',
    expZh: '身披斗篷的长者以提灯照亮身前一步，手拄长杖缓行。帕普斯（1889）将其归为审慎与内敛智慧之牌，强调借由时间与静思甄别真相，而非急于外求。',
    upEn: 'Prudence, lucid withdrawal, time-tested wisdom, solitary inquiry, quiet discernment.',
    revEn: 'Excessive isolation, sterile distrust, paralyzing caution, refusal of counsel.',
    expEn: 'Cloaked and leaning on his staff while shielding a lantern that illuminates the ground directly ahead, L’Hermite signifies in Papus (1889) measured prudence and wisdom ripened through solitude.',
  },
  'major-10': {
    titleFr: 'X · La Roue de Fortune',
    septenaryZh: '第二七元 · 周期流转与命运枢纽',
    septenaryEn: '2nd Septenary · Cyclical Turning Point',
    septenaryFr: '2e Septénaire · Cycle et destinée',
    upFr: 'Tournant favorable, cycle en mouvement, opportunité imprévue, élévation, renouvellement.',
    revFr: 'Revers passager, résistance au changement, répétition de schémas, instabilité.',
    expFr: 'Trois créatures montent, règnent au sommet et redescendent autour d’une roue à six rayons posée sur un trépied. Papus y reconnaît la loi des cycles humains et la nécessité de rester centré dans le mouvement.',
    upZh: '时运流转、有利转折、周期更新、意外契机、顺势而升。',
    revZh: '暂时回落、抗拒变化、惯性循环、局势动荡。',
    expZh: '木刻中三只寓言兽沿六辐巨轮一升、一踞顶、一降落。帕普斯（1889）阐释数字十为周期完结与新轮回之枢机，昭示盛衰交替的必然律则与顺应时势之智。',
    upEn: 'Favorable turning point, active cycle, unexpected opportunity, elevation, renewal.',
    revEn: 'Passing setback, resistance to change, repeating loops, instability.',
    expEn: 'Three emblematic figures ascend, crown, and descend a six-spoked wheel: in Papus (1889), card X marks the law of cyclical necessity—reminding the reader to stay poised at the hub amidst shifting fortunes.',
  },
  'major-11': {
    titleFr: 'XI · La Force',
    septenaryZh: '第二七元 · 柔韧定力与克制',
    septenaryEn: '2nd Septenary · Moral Fortitude & Composure',
    septenaryFr: '2e Septénaire · Force morale et maîtrise',
    upFr: 'Force calme, courage maîtrisé, persévérance, domination douce des passions, énergie vitale.',
    revFr: 'Faiblesse passagère, emportement, fatigue morale, abus de force ou doute de soi.',
    expFr: 'Au rang XI dans le Tarot de Marseille, la femme au chapeau lemniscate ouvre sans violence la gueule du lion. Pour Papus, c’est la puissance de l’âme maîtrisant l’instinct par la sérénité plutôt que par la brutalité.',
    upZh: '沉静刚毅、以柔克刚、持久耐力、驯服本能冲动、充沛生命力。',
    revZh: '精力倦怠、情绪失控、外强中干、怀疑自身定力。',
    expZh: '在马赛传统中，力量恒居第十一位。头戴无穷形宽檐帽的女子以徒手从容制伏雄狮。帕普斯（1889）指出十一为「高阶之一」，象征灵性定力以清明而非蛮力驾驭本能激情。',
    upEn: 'Calm strength, composed courage, endurance, gentle command over raw instinct, vitality.',
    revEn: 'Temporary depletion, loss of temper, harshness, self-doubt.',
    expEn: 'Positioned at XI in authentic Marseille order, a woman beneath a lemniscate hat opens a lion’s jaws without violence: Papus (1889) reads this as moral fortitude governing instinct through serene mastery.',
  },
  'major-12': {
    titleFr: 'XII · Le Pendu',
    septenaryZh: '第二七元 · 悬置、牺牲与视角逆转',
    septenaryEn: '2nd Septenary · Suspension & Reversed Perspective',
    septenaryFr: '2e Septénaire · Sacrifice consenti et renversement',
    upFr: 'Suspension féconde, changement de point de vue, lâcher-prise, épreuve formatrice, dévouement.',
    revFr: 'Blocage stérile, entêtement, sacrifice inutile, refus de voir autrement.',
    expFr: 'Suspendu par un pied à une poutre portée par deux troncs élagués, mains liées dans le dos mais visage serein, Le Pendu incarne chez Papus l’épreuve qui renverse le regard ordinaire pour libérer une compréhension neuve.',
    upZh: '有意识的悬停、视角反转、舍弃执念、淬炼试炼、静候转机。',
    revZh: '无效僵持、固执消耗、盲目牺牲、抗拒换位审视。',
    expZh: '男子单足倒悬于两株修剪枝干撑起的横木，双臂反背却神色安然。帕普斯（1889）将其解作自愿承受的停顿与颠倒观照——暂歇外在施为，方能破除旧有视角束缚。',
    upEn: 'Fruitful suspension, shift in perspective, letting go, formative pause, voluntary devotion.',
    revEn: 'Sterile deadlock, stubbornness, needless sacrifice, refusal to see differently.',
    expEn: 'Suspended by one foot from a beam resting on two lopped trees with calm countenance, Le Pendu embodies in Papus (1889) the transformative pause that overturns habitual perception.',
  },
  'major-13': {
    titleFr: 'XIII · L’Arcane Sans Nom',
    septenaryZh: '第二七元 · 彻底蜕变与清场更新',
    septenaryEn: '2nd Septenary · Radical Transformation & Renewal',
    septenaryFr: '2e Septénaire · Transformation radicale',
    upFr: 'Transformation profonde, fin d’un cycle révolu, dépouillement nécessaire, renouveau fertile.',
    revFr: 'Inertie, peur du changement, attachement au passé, mue retardée.',
    expFr: 'Dans le Marseille classique, l’arcane XIII ne porte pas de nom inscrit en cartouche : le squelette fauche les têtes couronnées comme les mains sur un sol vivant d’où poussent des herbes. Papus y voit la loi de renouvellement perpétuel.',
    upZh: '彻底蜕变、旧局终结、断舍清场、为新生腾出土壤。',
    revZh: '惰性拖延、畏惧改变、执恋旧态、转型受阻。',
    expZh: '古典马赛牌的第十三张特意不题牌名（通称「无名牌」）：骷髅挥镰收割大地上的王冠与手足，而黑土间新草已生。帕普斯（1889）阐明其非单纯毁灭，而是剥离陈旧外壳的必然更新法则。',
    upEn: 'Deep transformation, closure of an outworn cycle, necessary clearing, fertile renewal.',
    revEn: 'Inertia, fear of change, clinging to the past, delayed transition.',
    expEn: 'Traditionally left unnamed in Marseille woodblocks, Arcanum XIII depicts a skeleton reaping crowns and limbs over dark soil sprouting new shoots. Papus (1889) reads it as perpetual transformation rather than mere destruction.',
  },
  'major-14': {
    titleFr: 'XIIII · Tempérance',
    septenaryZh: '第二七元终章 · 调和与流通',
    septenaryEn: 'End of 2nd Septenary · Circulation & Synthesis',
    septenaryFr: 'Clôture du 2e Septénaire · Harmonie',
    upFr: 'Modération, échange fluide, guérison, conciliation des contraires, patience juste.',
    revFr: 'Excès, impatience, désaccord, manque de mesure, circulation entravée.',
    expFr: 'Un ange ailé transvase sans perte un fluide entre deux vases bleu et rouge. Chez Papus, l’arcane XIIII clôt le deuxième septénaire par l’harmonie vivante entre l’esprit et la matière.',
    upZh: '适度调和、顺畅流通、疗愈修复、融会两端、从容节制。',
    revZh: '失衡过度、急躁失耐、沟通不谐、流动受阻。',
    expZh: '有翼天使在红蓝两只器皿间倾注生命之流，滴水不漏。在帕普斯（1889）体系中，第十四牌为第二七元画上句点，象征对立特质之间的有机融合与节律平衡。',
    upEn: 'Moderation, fluid exchange, healing, reconciliation of opposites, measured patience.',
    revEn: 'Excess, impatience, discord, imbalance, blocked circulation.',
    expEn: 'A winged angel pours a living stream smoothly between two vessels without spilling a drop. In Papus (1889), card XIIII closes the Second Septenary in balanced synthesis.',
  },
  'major-15': {
    titleFr: 'XV · Le Diable',
    septenaryZh: '第三七元（自然 / 物质界）· 欲望与羁绊',
    septenaryEn: '3rd Septenary (Cosmogony) · Instinct & Bondage',
    septenaryFr: '3e Septénaire (Cosmogonie) · Passion et lien',
    upFr: 'Force magnétique, désir intense, attachement matériel, ambition puissante, vitalité brute.',
    revFr: 'Aliénation, dépendance, aveuglement, manipulation, lutte pour briser une chaîne.',
    expFr: 'Sur un socle, un génie cornu et ailé tient deux petits diablotins reliés par une corde lâche. Papus l’identifie à la force astrale aveugle : redoutable si elle asservit, féconde si la conscience la domine.',
    upZh: '强烈渴望、磁力吸引、世俗执念、庞大野心、原始生命张力。',
    revZh: '受制沉溺、盲目依附、操纵控制，或正欲挣脱枷锁。',
    expZh: '长角有翼的精怪立于底座，两只小魔被宽松绳索系于身前。帕普斯（1889）以此开启第三七元（自然与物质界），指涉盲目星光力与欲望——若沦其奴役则成困局，若觉察驾驭则化作强力。',
    upEn: 'Magnetic force, intense desire, material attachment, potent ambition, raw vitality.',
    revEn: 'Bondage, dependency, blindness, manipulation, or struggle to break free.',
    expEn: 'Standing atop a pedestal with two smaller figures loosely tethered below, Le Diable opens Papus’s Third Septenary as the blind astral force—enslaving when unconscious, potent when mastered.',
  },
  'major-16': {
    titleFr: 'XVI · La Maison Dieu',
    septenaryZh: '第三七元 · 剧变与虚饰崩解',
    septenaryEn: '3rd Septenary · Sudden Rupture & Awakening',
    septenaryFr: '3e Septénaire · Effondrement et libération',
    upFr: 'Rupture soudaine, chute d’une illusion, choc libérateur, remise à plat radicale.',
    revFr: 'Crise contenue mais pesante, peur de l’effondrement, retard d’une rupture inévitable.',
    expFr: 'Dans le Marseille, le nom traditionnel est « La Maison Dieu » : une flamme céleste découronne la tour tandis que tombent des boules colorées et deux personnages. Papus y voit la chute de l’orgueil et l’irruption brutale du réel.',
    upZh: '骤然剧变、虚幻高墙崩塌、震荡觉醒、彻底推倒重来。',
    revZh: '暗涌危机、竭力维系旧壳、推迟不可避免的裂变。',
    expZh: '马赛传统题作「上帝之屋（La Maison Dieu）」：天火击落塔顶皇冠，彩色光球与两名人物随之坠落。帕普斯（1889）释为骄傲构筑的假象骤然瓦解，真相以不可抗拒之势破壁而入。',
    upEn: 'Sudden rupture, collapse of illusion, liberating shock, sweeping reset.',
    revEn: 'Contained tension, dread of collapse, delaying an inevitable break.',
    expEn: 'Traditionally titled La Maison Dieu ("House of God"), a celestial flame strikes off the tower’s crown amidst falling spheres. Papus (1889) interprets it as the sudden shattering of false pride by reality.',
  },
  'major-17': {
    titleFr: 'XVII · L’Étoile',
    septenaryZh: '第三七元 · 希望与澄明流溢',
    septenaryEn: '3rd Septenary · Hope & Clear Grace',
    septenaryFr: '3e Septénaire · Espérance et grâce',
    upFr: 'Espérance, clarté sereine, inspiration pure, confiance, apaisement, perspectives lumineuses.',
    revFr: 'Découragement passager, doute, manque de foi en l’avenir, sensibilité blessée.',
    expFr: 'Agenouillée au bord de l’eau sous huit étoiles (dont une grande centrale), une jeune femme verse deux cruches vers la terre et le fleuve. Papus y lit l’immortalité de l’espérance après la foudre.',
    upZh: '清澈希望、宁静明朗、纯粹灵感、重拾信赖、远景光明。',
    revZh: '一时气馁、信心动摇、对前路生疑、敏感疲惫。',
    expZh: '八颗星辰（中央一颗巨星）照耀下，女子跪于水岸将双壶清流倾注河水与大地。帕普斯（1889）视其为高塔震荡之后涌现的纯净盼望与星辰指引。',
    upEn: 'Hope, serene clarity, pure inspiration, renewed trust, bright outlook.',
    revEn: 'Passing discouragement, doubt, dimmed faith, bruised sensitivity.',
    expEn: 'Kneeling beside water beneath eight stars while pouring two pitchers into earth and stream, L’Étoile signifies in Papus (1889) enduring hope and quiet grace following upheaval.',
  },
  'major-18': {
    titleFr: 'XVIII · La Lune',
    septenaryZh: '第三七元 · 潜意识、梦境与迷雾',
    septenaryEn: '3rd Septenary · Imagination & Unseen Depths',
    septenaryFr: '3e Septénaire · Imagination et profondeurs',
    upFr: 'Imagination féconde, profondeur psychique, pressentiment, zone d’ombre à traverser avec lucidité.',
    revFr: 'Illusion, confusion, rumeur, inquiétude nocturne, méprise qui se dissipe lentement.',
    expFr: 'Sous une lune de profil d’où montent ou descendent des gouttes colorées, deux chiens hurlent devant deux tours tandis qu’une écrevisse repose au fond du bassin. Papus y discerne le monde crépusculaire des reflets.',
    upZh: '丰沛想象、潜意识深流、幽微预感、穿越迷雾所需的清明觉察。',
    revZh: '幻象错觉、思绪混乱、暗流流言、夜间焦虑与迟缓澄清。',
    expZh: '侧面月亮映照彩露，双塔下两犬仰吠，深池底部蛰伏着一只螯虾。帕普斯（1889）将其指向想象界与幽微暗影——一切光亮皆为反射，须分辨直觉真义与心魔幻影。',
    upEn: 'Fertile imagination, psychic depth, subtle presentiment, navigating shadow with lucidity.',
    revEn: 'Illusion, confusion, rumor, nocturnal anxiety, slow clearing of fog.',
    expEn: 'Beneath a profiled moon with colored drops, two dogs howl before twin towers while a crayfish rests in the pool. Papus (1889) reads it as the twilight realm of reflections and unconscious depths.',
  },
  'major-19': {
    titleFr: 'XVIIII · Le Soleil',
    septenaryZh: '第三七元 · 光明、真知与和睦',
    septenaryEn: '3rd Septenary · Illumination & Concord',
    septenaryFr: '3e Septénaire · Lumière et concorde',
    upFr: 'Clarté totale, joie partagée, réussite franche, fraternité, vérité au grand jour, vitalité.',
    revFr: 'Succès différé, vanité, éclat superficiel, malentendu mineur.',
    expFr: 'Le Marseille représente deux enfants fraternels devant un muret sous un grand soleil rayonnant : chez Papus, c’est la lumière directe de l’esprit, la concorde et la réussite sans ombre.',
    upZh: '完全明朗、共享喜悦、坦荡成功、情谊和睦、真相大白、生机勃发。',
    revZh: '成果稍迟、虚荣浮华、表层光鲜、轻微误解。',
    expZh: '古典马赛太阳牌绘两名孩童在矮墙前相互扶持，头顶烈日普照彩露。帕普斯（1889）将其释为直照之光、澄澈真理与毫无阴霾的世俗欢愉及协作和睦。',
    upEn: 'Full clarity, shared joy, candid success, fraternity, truth in daylight, vitality.',
    revEn: 'Delayed success, vanity, surface brilliance, minor misunderstanding.',
    expEn: 'Classical Marseille depicts two children supporting one another before a low wall under a radiant sun: in Papus (1889), this signifies direct illumination, concord, and unclouded success.',
  },
  'major-20': {
    titleFr: 'XX · Le Jugement',
    septenaryZh: '第三七元 · 觉醒、召唤与重生',
    septenaryEn: '3rd Septenary · Awakening & Renewal',
    septenaryFr: '3e Septénaire · Éveil et renouveau',
    upFr: 'Éveil décisif, appel intérieur, bilan clair, renaissance, libération d’un état ancien.',
    revFr: 'Hésitation devant l’appel, jugement trop sévère envers soi, retard de décision.',
    expFr: 'Un ange sonne de la trompette dans les nuées tandis que trois personnages s’élèvent d’un tombeau ouvert. Papus y voit le passage d’un plan de conscience à un autre et la réponse à une vocation.',
    upZh: '决定性觉醒、内在召唤、清晰结算、焕然新生、脱离旧态。',
    revZh: '面对召唤犹豫不前、过度苛责、决断拖延。',
    expZh: '云端天使吹响号角，下方三人自敞开的石棺仰首起身。帕普斯（1889）视其为意识跃迁与重要阶段的清算重生，主回应更高呼召、做出明确转折。',
    upEn: 'Decisive awakening, inner calling, clear reckoning, renewal, release from an old state.',
    revEn: 'Hesitation before the call, harsh self-judgment, delayed decision.',
    expEn: 'An angel sounds a trumpet from the clouds as three figures rise from an open tomb. Papus (1889) interprets card XX as spiritual awakening, decisive reckoning, and renewal.',
  },
  'major-21': {
    titleFr: 'XXI · Le Monde',
    septenaryZh: '第三七元终章 · 圆满与宇宙合抱',
    septenaryEn: 'Crown of 3rd Septenary · Completion & Synthesis',
    septenaryFr: 'Couronne du 3e Septénaire · Accomplissement',
    upFr: 'Accomplissement complet, synthèse réussie, ouverture sur le monde, plénitude, reconnaissance.',
    revFr: 'Achèvement incomplet, peur de clore un chapitre, dispersion au seuil du but.',
    expFr: 'Au centre d’une mandorle de lauriers entourée des quatre Vivants (Ange, Aigle, Lion, Taureau), une figure dansante incarne chez Papus la synthèse parfaite du macrocosme et du microcosme.',
    upZh: '彻底圆满、系统大成、走向开阔天地、丰盈完整、实至名归。',
    revZh: '临门尚欠一篑、畏惧收官、在终点前精力分散。',
    expZh: '月桂花环四周环绕四圣兽（天使、鹰、狮、牛），中央舞者手持双棒。在帕普斯（1889）全书结构中，第二十一牌乃三大七元之总冠，象征宏观宇宙与个体生命的完美合一与圆满收官。',
    upEn: 'Complete accomplishment, harmonious synthesis, opening to the wider world, fulfillment.',
    revEn: 'Incomplete closure, reluctance to finish a chapter, dispersion at the threshold.',
    expEn: 'Within a laurel wreath flanked by the four Living Creatures (Angel, Eagle, Lion, Bull), the central figure crowns Papus’s entire system (1889) as perfected synthesis and fulfillment.',
  },
};

const MARSEILLE_PIP_NUM: Record<
  number,
  { fr: string; zh: string; en: string; revFr: string; revZh: string; revEn: string }
> = {
  1: {
    fr: 'Origine, germe pur, puissance concentrée prête à s’exprimer.',
    zh: '本源起点、纯粹潜能、高度凝聚而待发之势。',
    en: 'Pure origin, concentrated seed-force poised to manifest.',
    revFr: 'Élan bloqué, départ différé ou force mal ancrée.',
    revZh: '势头受滞、起步推迟或根基未稳。',
    revEn: 'Blocked impulse, delayed start, or ungrounded potential.',
  },
  2: {
    fr: 'Dualité, gestation, polarisation, face-à-face ou choix latent.',
    zh: '二元对映、内在孕育、蓄势待衡或潜在抉择。',
    en: 'Duality, gestation, polarity, mirror tension, or latent choice.',
    revFr: 'Tension stérile, hésitation, rupture d’équilibre.',
    revZh: '拉锯僵持、犹豫不决或平衡受损。',
    revEn: 'Sterile tension, hesitation, or disturbed equilibrium.',
  },
  3: {
    fr: 'Éclosion, première réalisation visible, dynamique créatrice.',
    zh: '初见萌发、三元成形、创造力向外展开。',
    en: 'First visible expression, creative synthesis, active emergence.',
    revFr: 'Dispersion, résultat prématuré ou croissance contrariée.',
    revZh: '分散消耗、过早定论或推进受挫。',
    revEn: 'Dispersion, premature result, or hindered growth.',
  },
  4: {
    fr: 'Stabilité, cadre solide, consolidation matérielle et repos acquis.',
    zh: '稳固框架、夯实沉淀、结构成形与阶段安稳。',
    en: 'Stability, solid framework, consolidation, and established order.',
    revFr: 'Rigidité, enfermement, crainte de bouger ou structure figée.',
    revZh: '僵化保守、画地为牢或结构板结。',
    revEn: 'Rigidity, confinement, stasis, or overly defensive structure.',
  },
  5: {
    fr: 'Passage de seuil, crise dynamique, ouverture qui rompt la routine.',
    zh: '破局临界、动态张力、打破僵稳的试炼与扩展。',
    en: 'Dynamic threshold, testing friction, expansion breaking routine.',
    revFr: 'Friction prolongée, désordre ou résistance à l’adaptation.',
    revZh: '摩擦拉长、失序消耗或抗拒调整。',
    revEn: 'Prolonged friction, disorder, or resistance to adaptation.',
  },
  6: {
    fr: 'Harmonie, beauté, résonance partagée, plaisir et fluidité.',
    zh: '和谐共振、顺畅流通、愉悦平衡与互惠照应。',
    en: 'Harmony, reciprocity, aesthetic poise, and smooth flow.',
    revFr: 'Asymétrie, complaisance, équilibre fragile ou attente déçue.',
    revZh: '失衡不均、流于迁就或和谐脆弱。',
    revEn: 'Asymmetry, complacency, fragile balance, or unmet expectation.',
  },
  7: {
    fr: 'Action affirmée dans le monde, affirmation singulière, percée.',
    zh: '鲜明主张、向外突破、独立行动力与意志彰显。',
    en: 'Asserted action in the world, singular drive, decisive breakthrough.',
    revFr: 'Dispersion de l’effort, doute tactique ou entêtement isolé.',
    revZh: '用力分散、策略疑虑或孤行受阻。',
    revEn: 'Scattered effort, tactical doubt, or isolated stubbornness.',
  },
  8: {
    fr: 'Maîtrise structurée, perfection formelle, rigueur et précision.',
    zh: '精微掌控、秩序圆融、反复打磨后的严谨纯熟。',
    en: 'Structured mastery, formal precision, disciplined clarity.',
    revFr: 'Saturation, perfectionnisme paralysant ou contrainte excessive.',
    revZh: '过载紧绷、苛求完美反致停滞或束缚过重。',
    revEn: 'Over-control, paralyzing perfectionism, or tight constraint.',
  },
  9: {
    fr: 'Maturation solitaire, accomplissement intérieur, veille d’un passage.',
    zh: '内在熟稔、阶段大成、独立自足与新循环前夜。',
    en: 'Solitary maturation, inner fulfillment, eve of transition.',
    revFr: 'Lassitude, repli défensif ou refus de clore le cycle.',
    revZh: '疲惫退缩、防备闭锁或迟迟不愿收尾。',
    revEn: 'Fatigue, defensive withdrawal, or reluctance to conclude.',
  },
  10: {
    fr: 'Plénitude extrême d’un cycle et bascule vers un ordre nouveau.',
    zh: '一轮彻底满盈与饱和，站在向新阶层跃迁的转折点。',
    en: 'Fullness and saturation of a cycle tipping into a new order.',
    revFr: 'Surcharge, inertie de fin de cycle ou transition difficile.',
    revZh: '过载沉重、尾声停滞或换轨艰难。',
    revEn: 'Overload, end-of-cycle inertia, or strained transition.',
  },
  11: {
    fr: 'Valet — Apprentissage, énergie débutante, curiosité et messager.',
    zh: '侍从（Valet）— 初学探索、生发潜能、好奇心与讯息起点。',
    en: 'Valet (Page) — Apprenticeship, nascent energy, curiosity, and tidings.',
    revFr: 'Immaturité, hésitation, dispersion ou message confus.',
    revZh: '青涩不定、犹豫分散或信息未明。',
    revEn: 'Immaturity, hesitation, scattered focus, or unclear tidings.',
  },
  12: {
    fr: 'Cavalier — Mouvement actif, quête résolue, projection vers l’extérieur.',
    zh: '骑士（Cavalier）— 主动推进、奔赴探索、能量向外投射。',
    en: 'Cavalier (Knight) — Active quest, forward momentum, outward drive.',
    revFr: 'Précipitation, instabilité ou élan qui s’essouffle.',
    revZh: '冒进失控、反复动摇或后劲不足。',
    revEn: 'Impulsiveness, restlessness, or stalled momentum.',
  },
  13: {
    fr: 'Reine — Maîtrise intérieure, gestation féconde, autorité réceptive.',
    zh: '皇后（Reine）— 内在涵养、深沉掌控、滋养与受纳权威。',
    en: 'Reine (Queen) — Interior mastery, fertile composure, receptive authority.',
    revFr: 'Repli possessif, fermeture émotionnelle ou autorité sourde.',
    revZh: '过度控制、内闭防备或隐性执念。',
    revEn: 'Possessive withdrawal, emotional closure, or rigid interiority.',
  },
  14: {
    fr: 'Roi — Souveraineté accomplie, direction claire, rayonnement sur le réel.',
    zh: '国王（Roi）— 成熟统御、清晰决断、对现实局面的稳健掌控。',
    en: 'Roi (King) — Accomplished sovereignty, clear governance, mature command.',
    revFr: 'Rigidité, autoritarisme ou détachement excessif.',
    revZh: '固执专断、过度强硬或疏离失察。',
    revEn: 'Rigidity, overbearing control, or aloof detachment.',
  },
};

const MARSEILLE_SUIT_DOMAIN: Record<
  Exclude<SuitType, 'major'>,
  { fr: string; zh: string; en: string }
> = {
  wands: {
    fr: 'Bâtons (Feu) — volonté créatrice, désir, énergie vitale et entreprise',
    zh: '权杖（Bâtons · 火）— 创造意志、行动力、生命热忱与事业开创',
    en: 'Bâtons (Fire) — creative will, vital drive, passion, and enterprise',
  },
  cups: {
    fr: 'Coupes (Eau) — vie affective, relation, réceptivité et élan du cœur',
    zh: '圣杯（Coupes · 水）— 情感流转、人际联结、共鸣受纳与内心滋养',
    en: 'Coupes (Water) — emotional life, relationship, receptivity, and heart',
  },
  swords: {
    fr: 'Épées (Air) — intellect, parole, discernement, vérité et tranchement',
    zh: '宝剑（Épées · 风）— 理性思辨、言语边界、真相明辨与果断抉择',
    en: 'Épées (Air) — intellect, speech, discernment, truth, and decisive clarity',
  },
  pentacles: {
    fr: 'Deniers (Terre) — matière, corps, ressources concrètes et métier',
    zh: '钱币（Deniers · 土）— 现实物质、身体根基、资源耕耘与实用技艺',
    en: 'Deniers (Earth) — material craft, body, tangible resources, and stewardship',
  },
};

/* ==========================================================================
   SOLA BUSCA TAROT (Ferrara, c. 1491 — Pinacoteca di Brera / British Museum 1907)
   ========================================================================== */
const SOLA_BUSCA_TRUMP_THEMES: Record<
  string,
  { upEn: string; revEn: string; expEn: string; upZh: string; revZh: string; expZh: string }
> = {
  'major-00': {
    upEn: 'Unconditioned freedom, playful detachment from convention, listening to nature and raw instinct.',
    revEn: 'Aimlessness, heedless wandering, ignoring visible warnings.',
    expEn: 'Inscribed "MATO", the 1491 Fool plays a bagpipe-like instrument beneath a bird in flight—an emblem of the wandering spirit unanchored by civic rank before the Roman sequence begins.',
    upZh: '不受成规束缚的自由、以赤子之心聆听自然与本能、轻盈启程。',
    revZh: '漫无目的、轻率游荡、无视眼前现实警讯。',
    expZh: '1491 年铭刻作“MATO（愚者）”，绘行者立于旷野、振翼飞鸟相伴——在二十一位古罗马英雄主牌展开之前，象征尚未受世俗爵位拘束的自由之灵。',
  },
  'major-01': {
    upEn: 'Strategic craft, eloquence, poised authority at the outset of a great undertaking.',
    revEn: 'Cunning without substance, tactical hesitation, divided aim.',
    expEn: 'Inscribed "PANFILIO" (Marcus Baebius Tamphilus, Roman consul), opening the numbered trumps as a poised statesman holding the instruments of disciplined command.',
    upZh: '审慎谋略、善用器物与言辞、宏大事业起步时的从容掌控。',
    revZh: '徒具机巧而乏实干、战术迟疑、目标涣散。',
    expZh: '铭刻“PANFILIO”（古罗马执政官坦菲卢斯），开启 1491 编号主牌之首，象征有章法、有器量的开局者与统筹之力。',
  },
  'major-02': {
    upEn: 'Civic stewardship, quiet vigilance, keeping counsel before acting.',
    revEn: 'Delayed decision, guardedness turning to rigidity.',
    expEn: 'Inscribed "POSTVMIO" (Aulus Postumius), depicting Roman military-civic resolve paired with watchful restraint.',
    upZh: '恪尽职守、沉静守望、谋定而后动的内敛担当。',
    revZh: '决断迟缓、过度设防以致僵滞。',
    expZh: '铭刻“POSTVMIO”（罗马执政官波斯图米乌斯），呈现文艺复兴铜版画中沉毅守礼的治世者姿态。',
  },
  'major-03': {
    upEn: 'Resourcefulness, resilience under pressure, measured ambition.',
    revEn: 'Restlessness, overreaching before foundations settle.',
    expEn: 'Inscribed "LENPIO" (Gnaeus Cornelius Lentulus), representing active initiative within the classical Roman political cycle of the 1491 Ferrara deck.',
    upZh: '机敏应变、逆压自持、稳健进取的务实志向。',
    revZh: '焦躁冒进、根基未固而急于扩张。',
    expZh: '铭刻“LENPIO”（古罗马元老伦图卢斯系），属 1491 费拉拉古罗马英雄主牌序列中的实干进取原型。',
  },
  'major-04': {
    upEn: 'Enduring command, reforming outdated systems, hardened resolve.',
    revEn: 'Ruthlessness, power struggle, stubborn refusal to yield.',
    expEn: 'Inscribed "MARIO" (Gaius Marius, seven-time Roman consul), embodying veteran martial authority and institutional reform forged through long campaigns.',
    upZh: '久经沙场的统御力、革新陈旧秩序、百折不挠的决断。',
    revZh: '铁腕过甚、权力倾轧、固执不肯退让。',
    expZh: '铭刻“MARIO”（七任罗马执政官盖乌斯·马略），以军制改革家之姿象征硬朗权威与实战历练。',
  },
  'major-05': {
    upEn: 'Principled alliance, dignity in leadership, upholding collective honor.',
    revEn: 'Pride, political friction, inflexibility.',
    expEn: 'Inscribed "CATVLO" (Quintus Lutatius Catulus), Roman consul and orator celebrated for civic virtue and measured statesmanship.',
    upZh: '以德服众、守正结盟、维护公共体面与长远格局。',
    revZh: '矜持好胜、派系摩擦、变通不足。',
    expZh: '铭刻“CATVLO”（罗马执政官兼演说家卡图卢斯），代表古典共和精神中的稳健治理与清望。',
  },
  'major-06': {
    upEn: 'Bold navigation, seizing maritime or unconventional advantage, independence.',
    revEn: 'Volatile alliances, defiance without a long-term harbor.',
    expEn: 'Inscribed "SESTO" (Sextus Pompeius), evoking agile defiance and command over shifting seas and uncertain fortunes.',
    upZh: '果敢破浪、善借非常局势突围、独立不羁的决断力。',
    revZh: '盟约多变、锐意反抗却欠缺长远落脚点。',
    expZh: '铭刻“SESTO”（塞克斯图斯·庞培），以纵横地中海的独立将领形象喻指动荡局势中的机动与突围。',
  },
  'major-07': {
    upEn: 'Diplomacy across borders, survival through shrewd alliance, alchemical bull-strength.',
    revEn: 'Caught between greater powers, compromised autonomy.',
    expEn: 'Inscribed "DEO TAVRO" (King Deiotarus of Galatia), blending Roman client-king diplomacy with Renaissance alchemical bull iconography.',
    upZh: '纵横捭阖的斡旋手腕、善审时势保全根基、厚重如牛的忍耐力。',
    revZh: '夹缝受制于大国博弈、自主空间被压缩。',
    expZh: '铭刻“DEO TAVRO”（加拉太国王德奥塔鲁斯，名含“圣牛”），兼具古典外交周旋与文艺复兴炼金术的公牛徽象。',
  },
  'major-08': {
    upEn: 'Intense dramatic power, burning away decadent forms, confronting ego and spectacle.',
    revEn: 'Tyranny, self-indulgence, destructive vanity, recklessness.',
    expEn: 'Inscribed "NERONE" (Emperor Nero), depicted amidst flames and imperial regalia—a stark Renaissance warning on unchecked passion, spectacle, and the trial of fire.',
    upZh: '炽烈戏剧张力、破除浮华旧态、直面自我膨胀与烈火淬炼。',
    revZh: '专横肆意、沉溺浮华、毁灭性虚荣与轻率失度。',
    expZh: '铭刻“NERONE”（罗马皇帝尼禄），借烈焰与帝王冠冕警示失控权欲与炼金之火的严酷考验。',
  },
  'major-09': {
    upEn: 'Sharp observation, patient tracking, piercing vision from above.',
    revEn: 'Predatory impatience, narrow fixation, aloofness.',
    expEn: 'Inscribed "FALCO", combining Roman nomenclature with the falcon emblem of keen sight, precision, and disciplined timing.',
    upZh: '鹰隼般的敏锐洞察、耐心锁定要害、高屋建瓴的精准时机。',
    revZh: '急切冒进、执着一隅、冷峻疏离。',
    expZh: '铭刻“FALCO”（意含「隼」），融合古罗马人名与猛禽徽象，象征高瞻远瞩与精准捕捉时机。',
  },
  'major-10': {
    upEn: 'Unexpected ascent, triumph earned from humble beginnings, turning fortune.',
    revEn: 'Sudden reversal of luck, overconfidence after rapid rise.',
    expEn: 'Inscribed "VENTVRIO" (Publius Ventidius Bassus, captive turned triumphant Roman general), mirroring the classical Wheel of Fortune motif of dramatic reversal and rise.',
    upZh: '寒微崛起、时来运转、逆袭成事、把握关键上升周期。',
    revZh: '运势骤转、骤起后失于戒慎。',
    expZh: '铭刻“VENTVRIO”（由战俘跃升为凯旋将军的文提狄乌斯），与命运之轮的盛衰流转高度呼应。',
  },
  'major-11': {
    upEn: 'Articulate reason, moral persuasion, defending lawful equilibrium through speech.',
    revEn: 'Empty rhetoric, hesitation when decisive action is needed.',
    expEn: 'Inscribed "TVLIO" (Marcus Tullius Cicero / Tullus), representing reasoned eloquence, civic justice, and the disciplined power of the word.',
    upZh: '雄辩理性、以言明法、凭公理与说服力维系平衡。',
    revZh: '空言饰辞、当断不断。',
    expZh: '铭刻“TVLIO”（多指西塞罗），象征以理性言辞、法度与思辨守护秩序之力。',
  },
  'major-12': {
    upEn: 'Trial by ember, enduring hardship in exile or suspension, quiet purification.',
    revEn: 'Bitterness, unresolved defeat, lingering resentment.',
    expEn: 'Inscribed "CARBONE" (Gnaeus Papirius Carbo, lit. "charcoal/ember"), linking Roman civil strife with the alchemical nigredo—blackening and trial before renewal.',
    upZh: '余烬试炼、逆境隐忍、在低谷与悬置中经受净化淬炼。',
    revZh: '心怀怨怼、困于旧败、久未释怀。',
    expZh: '铭刻“CARBONE”（卡博，拉丁语兼含「炭火」义），暗合炼金术「黑化（Nigredo）」之淬炼阶段。',
  },
  'major-13': {
    upEn: 'Uncompromising integrity, clean severance from corruption, stoic dignity.',
    revEn: 'Unbending severity, martyrdom complex, refusal to adapt.',
    expEn: 'Inscribed "CATONE" (Cato the Younger), the archetypal Stoic who chose complete severance over submission—echoing the purifying finality of Arcanum XIII.',
    upZh: '宁折不弯的操守、与腐朽彻底决裂、斯多葛式的清醒风骨。',
    revZh: '过刚易折、自苦执拗、拒绝灵活转圜。',
    expZh: '铭刻“CATONE”（小加图），以古典斯多葛廉洁风骨与断然决绝呼应第十三牌的净化终结之义。',
  },
  'major-14': {
    upEn: 'Measured negotiation, bridging rival factions, pragmatic reconciliation.',
    revEn: 'Double-dealing, uneasy compromise, broken trust.',
    expEn: 'Inscribed "BOCHO" (King Bocchus I of Mauretania), reflecting shrewd mediation between competing powers and careful tempering of interests.',
    upZh: '审慎斡旋、调和各方势力的务实平衡、相机而动。',
    revZh: '首鼠两端、权宜妥协引发信任裂痕。',
    expZh: '铭刻“BOCHO”（毛里塔尼亚国王波库斯一世），展现利益博弈中的审慎权衡与外交斡旋。',
  },
  'major-15': {
    upEn: 'Formidable resolve, confronting entrenched power, fierce endurance.',
    revEn: 'Rigid pride, entangling vendettas, blindness to changing tides.',
    expEn: 'Inscribed "METELO" (Metellus Scipio), a towering warrior figure signifying unyielding force and the heavy burden of old loyalties.',
    upZh: '刚猛毅力、直面盘根错节的阻力、坚韧不屈。',
    revZh: '傲慢执拗、深陷旧怨、无视大势已移。',
    expZh: '铭刻“METELO”（梅特卢斯·西庇阿），刻画铁血武人与旧日盟约之重负。',
  },
  'major-16': {
    upEn: 'Enduring peace after conflict, consecrated truce, alchemical oil of healing.',
    revEn: 'Fragile truce, premature relaxation before storm passes.',
    expEn: 'Inscribed "OLIVO" (The Olive), departing from Roman generals to present a pure Renaissance emblem of peace, anointing, and restoration.',
    upZh: '战后息争、祝圣和解、如橄榄油般的滋养与修复契机。',
    revZh: '休战尚脆、风暴未息而过早松懈。',
    expZh: '铭刻“OLIVO（橄榄）”，在诸位罗马将领之中独树一帜，呈现文艺复兴和平、膏油与疗愈徽象。',
  },
  'major-17': {
    upEn: 'Aspiration, quiet honor, steady devotion toward a distant ideal.',
    revEn: 'Unfulfilled ambition, fading confidence.',
    expEn: 'Inscribed "IPEO" (Hypsaeus), depicting dignified perseverance and measured faith under changing skies.',
    upZh: '怀抱高志、沉静守节、朝向远大理想的持久笃行。',
    revZh: '抱负未展、信心渐淡。',
    expZh: '铭刻“IPEO”，呈示古罗马人物在风云流转中持守信愿与体面的姿态。',
  },
  'major-18': {
    upEn: 'Hidden intrigue, veiled motives, discerning truth behind political shadows.',
    revEn: 'Exposed conspiracy, self-deception, entanglement in rumor.',
    expEn: 'Inscribed "LENTVLO" (Publius Cornelius Lentulus Sura), invoking clandestine politics, nocturnal shadows, and the test of discernment.',
    upZh: '潜藏机谋、洞悉表象之后的隐秘动机、在暗影中保持警醒。',
    revZh: '密谋败露、自欺欺人、卷入是非流言。',
    expZh: '铭刻“LENTVLO”（喀提林阴谋参与者伦图卢斯），象征暗流涌动的政治迷雾与识人辨伪的考验。',
  },
  'major-19': {
    upEn: 'Clear duty, stepping into open daylight, testing loyalty in action.',
    revEn: 'Misjudged trust, walking into an avoidable ambush.',
    expEn: 'Inscribed "SABINO" (Quintus Titurius Sabinus), portraying candid soldiership and the imperative to verify counsel before marching into the open.',
    upZh: '坦荡履职、走入明朗局面、在实干中检验信赖与同盟。',
    revZh: '轻信误判、疏于核查而陷被动。',
    expZh: '铭刻“SABINO”（凯撒部将萨宾努斯），提醒在明朗行军之际亦须审慎查验情报与同盟。',
  },
  'major-20': {
    upEn: 'Monumental ambition, building great works, confronting the limits of human reach.',
    revEn: 'Overreaching hubris, confusion of tongues, grand design faltering.',
    expEn: 'Inscribed "NENBROTO" (Nimrod, legendary builder of Babel), a colossal figure straddling ambition, architectural grandeur, and divine reckoning.',
    upZh: '宏伟抱负、兴建大业、直面人类雄心与天命边界的宏大召唤。',
    revZh: '野心僭越、沟通紊乱、宏大工程因自大受阻。',
    expZh: '铭刻“NENBROTO（宁录，巴别塔建造者）”，以巨人之姿象征宏伟建构与超越界限的终极考验。',
  },
  'major-21': {
    upEn: 'Sovereign completion, cosmic dominion, wisdom humbled and restored to full majesty.',
    revEn: 'Attachment to empire, stagnation at the peak, forgetting humility.',
    expEn: 'Inscribed "NABVCHODENASOR" (King Nebuchadnezzar II of Babylon), crowning the 1491 Sola Busca trumps as supreme worldly sovereignty tested and perfected.',
    upZh: '大业圆满、王者统御、历经谦卑试炼后复归宏阔完整之境。',
    revZh: '执恋既有疆域、登顶后停滞、失却敬畏与清醒。',
    expZh: '铭刻“NABVCHODENASOR（巴比伦王尼布甲尼撒二世）”，作为 1491 索拉·布斯卡二十二主牌之终章，象征世俗权势历经试炼后的圆满统御。',
  },
};

/** Famous 1491 Sola Busca Minor cards that directly inspired Pamela Colman Smith's 1909 RWS illustrations */
const SOLA_BUSCA_RWS_LINEAGE: Record<string, { zh: string; en: string }> = {
  'swords-03': {
    zh: '【历史源流】1491 年本牌绘三剑穿心之象，1907 年帕梅拉·科尔曼·史密斯于大英博物馆研读后，直接承袭为 1909 韦特「宝剑三」经典构图。',
    en: '[1907 RWS Lineage] This 1491 plate’s pierced-heart motif was studied by Pamela Colman Smith at the British Museum in 1907 and directly adapted into the iconic 1909 RWS Three of Swords.',
  },
  'swords-10': {
    zh: '【历史源流】本牌倒伏受创的人物构图，被公认为 1909 韦特「宝剑十」的重要视觉先声。',
    en: '[1907 RWS Lineage] The prostrate fallen warrior on this 1491 plate is widely recognized as a direct visual precursor to the 1909 RWS Ten of Swords.',
  },
  'pentacles-05': {
    zh: '【历史源流】本牌描绘寒境中的孤苦行者，1907 年启发了韦特版「星币五」的雪夜流离意象。',
    en: '[1907 RWS Lineage] This 1491 scene of stark destitution directly inspired the wintry mendicants of the 1909 RWS Five of Pentacles.',
  },
  'pentacles-07': {
    zh: '【历史源流】本牌立于星币丛前的劳作观察者，直接孕育了 1909 韦特「星币七」的审视构图。',
    en: '[1907 RWS Lineage] This 1491 figure contemplating discs among foliage directly inspired the reflective composition of the 1909 RWS Seven of Pentacles.',
  },
  'wands-02': {
    zh: '【历史源流】本牌伫立高处执杖远眺的人物构图，启发了 1909 韦特「权杖二」的城楼远望意象。',
    en: '[1907 RWS Lineage] The poised figure standing beside twin staves inspired the overlooking posture of the 1909 RWS Two of Wands.',
  },
  'wands-08': {
    zh: '【历史源流】本牌构图与 1909 韦特「权杖八」的迅疾动态意象一脉相承。',
    en: '[1907 RWS Lineage] The dynamic diagonal staves here echo directly into the swift movement of the 1909 RWS Eight of Wands.',
  },
  'cups-07': {
    zh: '【历史源流】本牌奇诡幻景之杯，是 1909 韦特「圣杯七」云端幻象圣杯的文艺复兴先祖。',
    en: '[1907 RWS Lineage] This 1491 visionary vessel composition foreshadowed the cloud-borne chalices of the 1909 RWS Seven of Cups.',
  },
  'wands-13': {
    zh: '【历史源流】本牌端坐执杖、气场炽烈的宫廷女王，启发了 1909 韦特「权杖皇后」的造型神韵。',
    en: '[1907 RWS Lineage] This ardent enthroned figure influenced Pamela Colman Smith’s 1909 RWS Queen of Wands.',
  },
};

export function resolveTraditionLiterature(params: {
  traditionId: TarotTraditionId;
  cardId: string;
  suit: SuitType;
  number: number;
  element: ElementType;
  uiLang: AppLanguage;
  showOriginal: boolean;
  neutralUp: string;
  neutralRev: string;
  neutralUpOrig?: string;
  neutralRevOrig?: string;
  localeBundle?: LocaleLiteratureBundle | null;
}): UnifiedPrimaryLiterature {
  const {
    traditionId,
    cardId,
    suit,
    number,
    uiLang,
    showOriginal,
    neutralUp,
    neutralRev,
    neutralUpOrig,
    neutralRevOrig,
    localeBundle = getCachedLocaleLiterature(uiLang),
  } = params;

  // 1. RIDER-WAITE-SMITH (1909) — A. E. Waite (1910) + Golden Dawn Book T (1888)
  if (traditionId === 'rws') {
    const waiteOrig = resolveWaite1910(cardId, 'en', true);
    const btOrig = resolveBookT(cardId, 'en', true);
    const locWaite = localeBundle?.waite1910?.[cardId];
    const locBookT = localeBundle?.bookT?.[cardId];
    const hasTranslation = uiLang === 'zh' || Boolean(locWaite);
    const showingOrig = uiLang === 'en' || showOriginal || !hasTranslation;

    const workHeadingByLang: Record<AppLanguage, string> = {
      zh: '韦特《塔罗图解之钥》（1910）',
      en: 'A. E. Waite, The Pictorial Key to the Tarot (1910)',
      ja: 'A. E. ウェイト『タロット図解』（1910）',
      fr: 'A. E. Waite, La Clé picturale du Tarot (1910)',
      es: 'A. E. Waite, La Clave Pictórica del Tarot (1910)',
      de: 'A. E. Waite, Der Bilderschlüssel zum Tarot (1910)',
    };

    const citationByLang: Record<AppLanguage, string> = {
      zh: 'Arthur Edward Waite《塔罗图解之钥》（William Rider & Son，伦敦，1910 公版）· 金色黎明《Book T》（1888）',
      en: 'Arthur Edward Waite, The Pictorial Key to the Tarot (William Rider & Son, London, 1910, Public Domain) · Golden Dawn Book T (1888)',
      ja: 'A. E. Waite『The Pictorial Key to the Tarot』（ロンドン 1910年・パブリックドメイン）· 黄金の夜明け団『Book T』（1888年）',
      fr: 'Arthur Edward Waite, The Pictorial Key to the Tarot (Londres, 1910, Domaine public) · Golden Dawn Book T (1888)',
      es: 'Arthur Edward Waite, The Pictorial Key to the Tarot (Londres, 1910, Dominio público) · Golden Dawn Book T (1888)',
      de: 'Arthur Edward Waite, The Pictorial Key to the Tarot (London, 1910, Gemeinfrei) · Golden Dawn Book T (1888)',
    };

    if (!showingOrig && uiLang === 'zh') {
      const waiteZh = resolveWaite1910(cardId, 'zh', false);
      const btZh = resolveBookT(cardId, 'zh', false);
      return {
        workHeading: workHeadingByLang.zh,
        subAttributionLabel: 'Book T',
        subAttributionValue: btZh ? `「${btZh.title}」` : '',
        sephirah: btZh?.sephirah,
        originalLang: 'en',
        originalLangNativeLabel: 'English',
        canToggleOriginal: true,
        isShowingOriginal: false,
        meaningUp: waiteZh?.entry.meaningUp ?? neutralUp,
        meaningRev: waiteZh?.entry.meaningRev ?? neutralRev,
        exposition: waiteZh?.entry.exposition ?? '',
        citation: citationByLang.zh,
      };
    }

    if (!showingOrig && locWaite) {
      return {
        workHeading: workHeadingByLang[uiLang],
        subAttributionLabel: 'Book T',
        subAttributionValue: locBookT
          ? uiLang === 'ja'
            ? `「${locBookT.title}」`
            : `« ${locBookT.title} »`
          : btOrig
          ? `“${btOrig.title}”`
          : '',
        sephirah: locBookT?.sephirah ?? btOrig?.sephirah,
        originalLang: 'en',
        originalLangNativeLabel: 'English',
        canToggleOriginal: true,
        isShowingOriginal: false,
        meaningUp: locWaite.meaningUp,
        meaningRev: locWaite.meaningRev,
        exposition: locWaite.exposition,
        citation: citationByLang[uiLang],
      };
    }

    return {
      workHeading: showOriginal && uiLang !== 'en' ? workHeadingByLang.en : workHeadingByLang[uiLang],
      subAttributionLabel: 'Book T',
      subAttributionValue: btOrig ? `“${btOrig.title}”` : '',
      sephirah: btOrig?.sephirah,
      originalLang: 'en',
      originalLangNativeLabel: 'English',
      canToggleOriginal: uiLang !== 'en' && hasTranslation,
      isShowingOriginal: true,
      meaningUp: waiteOrig?.entry.meaningUp ?? neutralUp,
      meaningRev: waiteOrig?.entry.meaningRev ?? neutralRev,
      exposition: waiteOrig?.entry.exposition ?? '',
      citation: citationByLang[uiLang],
    };
  }

  // 2. TAROT DE MARSEILLE — Papus (1889, Le Tarot des Bohémiens, Original Language: Français!)
  if (traditionId === 'marseille') {
    const locMars = localeBundle?.marseille;
    const hasTranslation = uiLang === 'zh' || uiLang === 'en' || Boolean(locMars);
    const showingOrig = uiLang === 'fr' || showOriginal || !hasTranslation;

    const workHeadingByLang: Record<AppLanguage, string> = {
      zh: '帕普斯《吉普赛塔罗》（1889）',
      en: 'Papus, The Tarot of the Bohemians (1889)',
      ja: 'パピュス『ボヘミアンのタロット』（1889）',
      fr: 'Papus, Le Tarot des Bohémiens (Paris, 1889)',
      es: 'Papus, El Tarot de los Bohemios (1889)',
      de: 'Papus, Der Tarot der Zigeuner (1889)',
    };
    const citationByLang: Record<AppLanguage, string> = {
      zh: 'Papus（Gérard Encausse）《Le Tarot des Bohémiens》（巴黎，1889 公版）· 马赛古典木刻体系',
      en: 'Papus (Gérard Encausse), Le Tarot des Bohémiens (Paris, 1889; trans. A. P. Morton 1892, Public Domain)',
      ja: 'Papus『Le Tarot des Bohémiens』（パリ 1889年・パブリックドメイン）· マルセイユ古典数札体系',
      fr: 'Papus (Gérard Encausse), Le Tarot des Bohémiens (Paris, 1889, Domaine public) · Système classique de Marseille',
      es: 'Papus (Gérard Encausse), Le Tarot des Bohémiens (París, 1889, Dominio público) · Sistema clásico de Marsella',
      de: 'Papus (Gérard Encausse), Le Tarot des Bohémiens (Paris, 1889, Gemeinfrei) · Klassisches Marseille-System',
    };

    const maj = PAPUS_MAJORS[cardId];
    if (maj) {
      const locMaj = locMars?.majors?.[cardId];
      if (!showingOrig && locMaj && locMars) {
        return {
          workHeading: workHeadingByLang[uiLang],
          subAttributionLabel: locMars.subLabelMajor,
          subAttributionValue: locMaj.septenary,
          originalLang: 'fr',
          originalLangNativeLabel: 'Français',
          canToggleOriginal: true,
          isShowingOriginal: false,
          meaningUp: locMaj.up,
          meaningRev: locMaj.rev,
          exposition: locMaj.exp,
          citation: citationByLang[uiLang],
        };
      }

      const papusLabelByLang: Record<AppLanguage, string> = {
        zh: '帕普斯七元序',
        en: 'Papus 1889',
        ja: 'パピュス七元序 (1889)',
        fr: 'Papus 1889',
        es: 'Papus 1889',
        de: 'Papus 1889',
      };
      return {
        workHeading: showingOrig ? workHeadingByLang.fr : workHeadingByLang[uiLang],
        subAttributionLabel: showingOrig ? 'Papus 1889' : papusLabelByLang[uiLang],
        subAttributionValue: showingOrig
          ? `${maj.titleFr} · ${maj.septenaryFr}`
          : uiLang === 'zh'
          ? maj.septenaryZh
          : maj.septenaryEn,
        originalLang: 'fr',
        originalLangNativeLabel: 'Français',
        canToggleOriginal: uiLang !== 'fr' && hasTranslation,
        isShowingOriginal: showingOrig,
        meaningUp: showingOrig ? maj.upFr : uiLang === 'zh' ? maj.upZh : maj.upEn,
        meaningRev: showingOrig ? maj.revFr : uiLang === 'zh' ? maj.revZh : maj.revEn,
        exposition: showingOrig ? maj.expFr : uiLang === 'zh' ? maj.expZh : maj.expEn,
        citation: citationByLang[uiLang],
      };
    }

    // Marseille Minor Arcana (Classical French Pip Numerology: Suit Domain × Number 1–14)
    const suitKey = suit === 'major' ? 'wands' : suit;
    const suitDom = MARSEILLE_SUIT_DOMAIN[suitKey];
    const pip = MARSEILLE_PIP_NUM[number] ?? MARSEILLE_PIP_NUM[1];

    if (!showingOrig && locMars) {
      const locSuit = locMars.suits[suitKey];
      const locPip = locMars.pips[number] ?? locMars.pips[1];
      if (locSuit && locPip) {
        return {
          workHeading: workHeadingByLang[uiLang],
          subAttributionLabel: locMars.subLabelMinor,
          subAttributionValue: locSuit,
          originalLang: 'fr',
          originalLangNativeLabel: 'Français',
          canToggleOriginal: true,
          isShowingOriginal: false,
          meaningUp: locPip.up,
          meaningRev: locPip.rev,
          exposition: `${locMars.minorExpPrefix}${locSuit}${locMars.minorExpMid}${locPip.up}${locMars.minorExpSuffix}`,
          citation: citationByLang[uiLang],
        };
      }
    }

    const expFr = `Dans la tradition de Marseille, les arcanes mineurs numérotés ne sont pas des scènes figuratives mais des compositions géométriques pures. On lit cette carte par le croisement de son enseigne (${suitDom.fr}) et de la valeur symbolique de son degré (${pip.fr}).`;
    const expZh = `古典马赛塔罗的小阿卡纳为纯粹几何木刻结构，不设人物故事画，实占中以「花色元素领域」与「数字/宫廷阶位」交汇判读：${suitDom.zh}；结合本阶位核心象义（${pip.zh}），直指该元素在当下阶段的具体呈现。`;
    const expEn = `In the classical Tarot de Marseille, numbered minors are pure geometric woodblock compositions rather than scenic vignettes. Traditional practice reads the intersection of Suit domain (${suitDom.en}) and Numerical/Court degree (${pip.en}).`;

    const pipLabelByLang: Record<AppLanguage, string> = {
      zh: '马赛数理结构',
      en: 'Marseille Pip System',
      ja: 'マルセイユ数秘構造',
      fr: 'Enseigne × Degré',
      es: 'Estructura de Marsella',
      de: 'Marseille-Zahlensystem',
    };
    return {
      workHeading: showingOrig ? workHeadingByLang.fr : workHeadingByLang[uiLang],
      subAttributionLabel: showingOrig ? 'Enseigne × Degré' : pipLabelByLang[uiLang],
      subAttributionValue: showingOrig ? suitDom.fr : uiLang === 'zh' ? suitDom.zh : suitDom.en,
      originalLang: 'fr',
      originalLangNativeLabel: 'Français',
      canToggleOriginal: uiLang !== 'fr' && hasTranslation,
      isShowingOriginal: showingOrig,
      meaningUp: showingOrig ? pip.fr : uiLang === 'zh' ? pip.zh : pip.en,
      meaningRev: showingOrig ? pip.revFr : uiLang === 'zh' ? pip.revZh : pip.revEn,
      exposition: showingOrig ? expFr : uiLang === 'zh' ? expZh : expEn,
      citation: citationByLang[uiLang],
    };
  }

  // 3. SOLA BUSCA TAROT (Ferrara, c. 1491 — Brera / British Museum 1907 Catalogue, Original Language: English)
  const locSola = localeBundle?.solaBusca;
  const locWaiteMinor = localeBundle?.waite1910?.[cardId];
  const hasTranslation = uiLang === 'zh' || Boolean(locSola);
  const showingOrig = uiLang === 'en' || showOriginal || !hasTranslation;

  const workHeadingByLang: Record<AppLanguage, string> = {
    zh: '1491 布雷拉馆藏 / 1907 大英编目',
    en: 'Pinacoteca di Brera (1491) & British Museum Catalogue (1907)',
    ja: 'ブレラ美術館（1491）・大英博物館目録（1907）',
    fr: 'Pinacothèque de Brera (1491) & British Museum (1907)',
    es: 'Pinacoteca de Brera (1491) y Museo Británico (1907)',
    de: 'Pinacoteca di Brera (1491) & British Museum (1907)',
  };
  const citationByLang: Record<AppLanguage, string> = {
    zh: 'Arthur M. Hind《大英博物馆早期意大利版画编目》（伦敦，1907 公版）· 米兰布雷拉美术馆 1491 馆藏',
    en: 'Arthur M. Hind, Catalogue of Early Italian Engravings in the British Museum (London, 1907, Public Domain) · Pinacoteca di Brera 1491',
    ja: 'A. M. Hind『Catalogue of Early Italian Engravings』（大英博物館 1907年・パブリックドメイン）· ブレラ美術館 1491年資料',
    fr: 'Arthur M. Hind, Catalogue of Early Italian Engravings, British Museum (1907, Domaine public) · Pinacothèque de Brera 1491',
    es: 'Arthur M. Hind, Catalogue of Early Italian Engravings, British Museum (1907, Dominio público) · Pinacoteca de Brera 1491',
    de: 'Arthur M. Hind, Catalogue of Early Italian Engravings, British Museum (1907, Gemeinfrei) · Pinacoteca di Brera 1491',
  };

  const sbTrump = SOLA_BUSCA_TRUMPS[cardId];
  const sbTheme = SOLA_BUSCA_TRUMP_THEMES[cardId];
  if (sbTrump && sbTheme) {
    const inscriptionLabelByLang: Record<AppLanguage, string> = {
      zh: '1491 铭刻',
      en: '1491 Inscription',
      ja: '1491年 銘文',
      fr: 'Inscription 1491',
      es: 'Inscripción 1491',
      de: 'Inschrift 1491',
    };
    const locTrump = locSola?.trumps?.[cardId];
    if (!showingOrig && locTrump) {
      return {
        workHeading: workHeadingByLang[uiLang],
        subAttributionLabel: inscriptionLabelByLang[uiLang],
        subAttributionValue: `${sbTrump.roman} · ${sbTrump.nameIt}`,
        originalLang: 'en',
        originalLangNativeLabel: 'English',
        canToggleOriginal: true,
        isShowingOriginal: false,
        meaningUp: locTrump.up,
        meaningRev: locTrump.rev,
        exposition: locTrump.exp,
        citation: citationByLang[uiLang],
      };
    }

    return {
      workHeading: showOriginal && uiLang !== 'en' ? workHeadingByLang.en : workHeadingByLang[uiLang],
      subAttributionLabel: showingOrig ? inscriptionLabelByLang.en : inscriptionLabelByLang[uiLang],
      subAttributionValue: showingOrig
        ? `${sbTrump.roman} · ${sbTrump.nameIt} (${sbTrump.historicalFigure})`
        : `${sbTrump.roman} · ${sbTrump.nameIt}`,
      originalLang: 'en',
      originalLangNativeLabel: 'English',
      canToggleOriginal: uiLang !== 'en' && hasTranslation,
      isShowingOriginal: showingOrig,
      meaningUp: showingOrig ? sbTheme.upEn : sbTheme.upZh,
      meaningRev: showingOrig ? sbTheme.revEn : sbTheme.revZh,
      exposition: showingOrig ? sbTheme.expEn : sbTheme.expZh,
      citation: citationByLang[uiLang],
    };
  }

  // Sola Busca 1491 Scenic Minor Arcana
  const ferraraMinorLabelByLang: Record<AppLanguage, string> = {
    zh: '费拉拉 · 1491',
    en: 'Ferrara · 1491',
    ja: 'フェラーラ · 1491',
    fr: 'Ferrare · 1491',
    es: 'Ferrara · 1491',
    de: 'Ferrara · 1491',
  };
  const lineage = SOLA_BUSCA_RWS_LINEAGE[cardId];
  if (!showingOrig && locSola) {
    const locLineage = locSola.lineage[cardId];
    return {
      workHeading: workHeadingByLang[uiLang],
      subAttributionLabel: ferraraMinorLabelByLang[uiLang],
      subAttributionValue: locSola.minorSubLabel,
      originalLang: 'en',
      originalLangNativeLabel: 'English',
      canToggleOriginal: true,
      isShowingOriginal: false,
      meaningUp: locWaiteMinor?.meaningUp ?? neutralUp,
      meaningRev: locWaiteMinor?.meaningRev ?? neutralRev,
      exposition: `${locSola.minorBaseExp}${locLineage ? `\n\n${locLineage}` : ''}`,
      citation: citationByLang[uiLang],
    };
  }

  const minorExpZh = `1491 年费拉拉索拉·布斯卡是历史上首副为全部 56 张小阿卡纳绘制独立人物与情景叙事的塔罗牌。本牌以文艺复兴铜版敷彩展现该花色与阶位的具体人间境遇与炼金象征。${lineage ? `\n\n${lineage.zh}` : ''}`;
  const minorExpEn = `Created in Ferrara c. 1491, the Sola Busca is the earliest surviving deck to illustrate all 56 Minor Arcana with full narrative scenes rather than bare geometric pips, weaving Renaissance civic life with hermetic iconography.${lineage ? `\n\n${lineage.en}` : ''}`;

  return {
    workHeading: showOriginal && uiLang !== 'en' ? workHeadingByLang.en : workHeadingByLang[uiLang],
    subAttributionLabel: showingOrig ? ferraraMinorLabelByLang.en : ferraraMinorLabelByLang[uiLang],
    subAttributionValue: showingOrig
      ? 'Earliest Scenic Minor Arcana Tradition'
      : '文艺复兴首批全场景小阿卡纳',
    originalLang: 'en',
    originalLangNativeLabel: 'English',
    canToggleOriginal: uiLang !== 'en' && hasTranslation,
    isShowingOriginal: showingOrig,
    meaningUp: showingOrig ? (neutralUpOrig ?? neutralUp) : neutralUp,
    meaningRev: showingOrig ? (neutralRevOrig ?? neutralRev) : neutralRev,
    exposition: showingOrig ? minorExpEn : minorExpZh,
    citation: citationByLang[uiLang],
  };
}
