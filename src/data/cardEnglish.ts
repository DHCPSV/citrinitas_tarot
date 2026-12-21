/**
 * Authentic, concise English reference notes rooted in A.E. Waite's 1910 Pictorial Key
 * and Golden Dawn traditional correspondences for full bilingual support.
 */
export interface CardEnglishEntry {
  keywordsUpright: string[];
  keywordsReversed: string[];
  upright: string;
  reversed: string;
  imagery: string;
}

const MAJOR_EN: Record<string, CardEnglishEntry> = {
  'major-00': {
    keywordsUpright: ['Pure potential', 'Openness', 'Leap of faith', 'Unbound'],
    keywordsReversed: ['Recklessness', 'Hesitation', 'Avoidance', 'Unanchored'],
    upright: 'The unconditioned beginning before habit or definition sets in. Trusting direct experience as a new cycle opens.',
    reversed: 'Holding back out of fear of error, or stepping forward without heeding tangible boundaries and consequences.',
    imagery: 'A traveler poised at the precipice gazing skyward, holding a white rose of clear intent while a small white dog alerts at his heel.',
  },
  'major-01': {
    keywordsUpright: ['Focused will', 'Skillful action', 'Integration', 'Initiative'],
    keywordsReversed: ['Scattered energy', 'Self-doubt', 'Artifice', 'Untapped craft'],
    upright: 'Clear agency and disciplined execution. All four elemental tools rest on the table—the means are already at hand.',
    reversed: 'Talent left ungrounded, hesitation before acting, or persuasion severed from genuine substance.',
    imagery: 'Crowned with the lemniscate, pointing skyward and earthward above a table bearing wand, cup, sword, and pentacle.',
  },
  'major-02': {
    keywordsUpright: ['Quiet intuition', 'Stillness', 'Hidden structure', 'Patience'],
    keywordsReversed: ['Surface noise', 'Withheld truth', 'Ignored instinct', 'Withdrawal'],
    upright: 'Receptive knowing that arises when haste ceases. Matters are ripening behind the veil; observe before deciding.',
    reversed: 'Mental static drowning out quiet perception, or concealed facts pressing to come to light.',
    imagery: 'Seated between the black and white pillars B and J, holding the half-veiled TORA scroll before a veil of pomegranates.',
  },
  'major-03': {
    keywordsUpright: ['Abundance', 'Nurturing', 'Craft & beauty', 'Organic growth'],
    keywordsReversed: ['Depletion', 'Creative block', 'Over-sheltering', 'Neglect'],
    upright: 'Fertile vitality, aesthetic discernment, and steady nourishment that allows endeavors and relationships to mature naturally.',
    reversed: 'Exhaustion from tending others first, stalled creative flow, or care tipping into quiet control.',
    imagery: 'Crowned with twelve stars beside a Venusian shield, surrounded by ripening wheat, evergreens, and flowing water.',
  },
  'major-04': {
    keywordsUpright: ['Structure', 'Authority', 'Clear bounds', 'Steadfastness'],
    keywordsReversed: ['Rigidity', 'Control friction', 'Lack of discipline', 'Overreach'],
    upright: 'Establishing order, accountability, and durable architecture. Strategic clarity protects what matters over time.',
    reversed: 'Structure hardening into inflexibility, tension with authority, or difficulty maintaining coherent boundaries.',
    imagery: 'Enthroned on carved ram-headed stone in scarlet robes over armor, holding the ankh scepter and golden orb.',
  },
  'major-05': {
    keywordsUpright: ['Tradition', 'Lineage', 'Formal study', 'Shared ethics'],
    keywordsReversed: ['Dogma', 'Unconventional path', 'Reassessment', 'Autonomy'],
    upright: 'Time-tested institutions, mentorship, and principled commitment within an established body of knowledge.',
    reversed: 'Inherited rules no longer fitting lived reality; questioning convention to follow an independent conscience.',
    imagery: 'Triple-crowned figure seated between gray pillars, offering benediction above crossed keys before two listeners.',
  },
  'major-06': {
    keywordsUpright: ['Alignment', 'Deliberate choice', 'Mutual resonance', 'Integrity'],
    keywordsReversed: ['Divided will', 'Avoided choice', 'Asymmetry', 'Disharmony'],
    upright: 'More than attraction: a conscious ethical choice made in full clarity, aligning heart, values, and commitment.',
    reversed: 'Vacillating between competing paths, compromising core principles, or misaligned expectations in partnership.',
    imagery: 'Under the winged blessing of Raphael, two figures stand before the Trees of Knowledge and Life.',
  },
  'major-07': {
    keywordsUpright: ['Directed drive', 'Mastery of tension', 'Momentum', 'Resolve'],
    keywordsReversed: ['Cross-purposes', 'Loss of focus', 'Overforcing', 'Friction'],
    upright: 'Advancing steadily by harnessing opposing forces through self-command rather than brute speed.',
    reversed: 'Competing impulses pulling off course, impatience, or pushing forward before recalibrating direction.',
    imagery: 'A charioteer beneath a starry canopy guiding contrasting black and white sphinxes without physical reins.',
  },
  'major-08': {
    keywordsUpright: ['Quiet fortitude', 'Composure', 'Compassion', 'Inner steadiness'],
    keywordsReversed: ['Fatigue', 'Self-doubt', 'Suppressed impulse', 'Strain'],
    upright: 'True strength expressed as gentleness, patience, and self-possession—meeting raw instinct without hostility.',
    reversed: 'Depleted stamina from prolonged restraint, questioning one’s steadiness, or harshness toward oneself.',
    imagery: 'A figure in white beneath the infinity emblem softly closing the jaws of a calm lion with bare hands.',
  },
  'major-09': {
    keywordsUpright: ['Solitude', 'Inquiry', 'Discernment', 'Measured pace'],
    keywordsReversed: ['Isolation', 'Avoidance', 'Stubborn closure', 'Restlessness'],
    upright: 'Deliberate withdrawal from noise to examine what is true. The lantern illuminates only the next step.',
    reversed: 'Constructive solitude hardening into loneliness, or resisting quiet reflection when it is most needed.',
    imagery: 'A gray-cloaked elder standing atop a snowy ridge, holding a staff and a lantern containing a six-pointed star.',
  },
  'major-10': {
    keywordsUpright: ['Turning cycle', 'Timing', 'Momentum shift', 'Perspective'],
    keywordsReversed: ['Resistance to change', 'Repeating loop', 'Delay', 'Turbulence'],
    upright: 'A larger shift in circumstance and season. Remaining centered at the hub lets you work cleanly with change.',
    reversed: 'Clinging to an outgoing phase, or repeating familiar patterns while mistaking habit for fate.',
    imagery: 'A wheel inscribed with ROTA/TARO and alchemical emblems, framed by the four fixed winged figures studying in the clouds.',
  },
  'major-11': {
    keywordsUpright: ['Cause & effect', 'Clarity', 'Fair weighing', 'Accountability'],
    keywordsReversed: ['Imbalance', 'Bias', 'Evasion', 'Unresolved terms'],
    upright: 'Impartial assessment and transparent consequence. Set aside sentiment to see exact proportion and decide cleanly.',
    reversed: 'Skewed perspective, avoiding ownership of prior choices, or uneven agreements requiring renegotiation.',
    imagery: 'Seated calmly between pillars, upright double-edged sword in the right hand and balanced golden scales in the left.',
  },
  'major-12': {
    keywordsUpright: ['Reframing', 'Voluntary pause', 'Suspension', 'Insight'],
    keywordsReversed: ['Stagnation', 'Martyrdom', 'Resistance', 'Release nearing'],
    upright: 'A purposeful halt that inverts habitual assumptions. Pushing yields nothing; seeing from the opposite angle unlocks clarity.',
    reversed: 'Pointless self-sacrifice, fruitless stalling, or the end of a long period of suspension.',
    imagery: 'A serene figure suspended by one foot from a living T-cross, haloed in calm illumination.',
  },
  'major-13': {
    keywordsUpright: ['Clean ending', 'Transition', 'Shedding', 'Renewal'],
    keywordsReversed: ['Clinging', 'Delayed closure', 'Slow change', 'Fear of release'],
    upright: 'A natural, irrevocable conclusion to an outgrown form. Clearing space is the prerequisite for the dawn behind the towers.',
    reversed: 'Prolonging a chapter already complete, creating unnecessary friction during an inevitable transition.',
    imagery: 'An armored rider on a pale horse carrying a black banner with a five-petaled white rose as the sun rises between distant towers.',
  },
  'major-14': {
    keywordsUpright: ['Moderation', 'Alchemy', 'Measured rhythm', 'Synthesis'],
    keywordsReversed: ['Excess', 'Impatience', 'Mismatch', 'Disrupted pace'],
    upright: 'Patiently blending contrasting elements into a stable middle way. Healing and craftsmanship unfold by measured cadence.',
    reversed: 'Swinging between extremes, rushing a delicate integration, or straining an unbalanced routine.',
    imagery: 'A winged angel with one foot on earth and one in water pouring liquid diagonally between two golden chalices.',
  },
  'major-15': {
    keywordsUpright: ['Attachment', 'Shadow pattern', 'Compulsion', 'Temptation'],
    keywordsReversed: ['Detachment', 'Seeing through', 'Reclaiming agency', 'Release'],
    upright: 'Unexamined cravings, fears, or dependencies holding sway. Notice how loosely the chains actually rest.',
    reversed: 'Recognizing self-imposed constraints and beginning the sober work of unhooking from unhelpful ties.',
    imagery: 'Two chained figures beneath a dark pedestal whose neck collars hang loose enough to lift off at will.',
  },
  'major-16': {
    keywordsUpright: ['Sudden clarity', 'Collapse of illusion', 'Breakthrough', 'Upheaval'],
    keywordsReversed: ['Delayed reckoning', 'Internal tremor', 'Patching cracks', 'Cushioned shock'],
    upright: 'Lightning strikes only what rested on brittle premises. Though abrupt, the rupture frees vitality trapped inside false walls.',
    reversed: 'Trying to shore up an unsustainable structure; choosing voluntary dismantling softens the inevitable shift.',
    imagery: 'A bolt dislodges the golden crown atop a dark stone tower while sparks fall against an open night sky.',
  },
  'major-17': {
    keywordsUpright: ['Lucid hope', 'Quiet renewal', 'Openness', 'Long horizon'],
    keywordsReversed: ['Weariness', 'Doubt', 'Detached ideals', 'Quiet recovery'],
    upright: 'Calm clarity after upheaval. Nothing flamboyant—just steady trust, uncluttered sincerity, and quiet restoration.',
    reversed: 'Temporary discouragement or distance from one’s deeper compass; return to simple, honest nourishment.',
    imagery: 'A kneeling figure pours water freely onto both pool and earth beneath one large eight-pointed star and seven lesser stars.',
  },
  'major-18': {
    keywordsUpright: ['Subconscious tide', 'Ambiguity', 'Dreamwork', 'Unclear path'],
    keywordsReversed: ['Clearing mist', 'Revealed fact', 'Easing anxiety', 'Discernment'],
    upright: 'Moving through dim light where intuition speaks alongside projection. Walk steadily without mistaking shadows for facts.',
    reversed: 'Fog lifting, hidden variables surfacing, and quiet relief as imagination separates from reality.',
    imagery: 'A full moon over twin towers along a winding path flanked by dog and wolf as a crayfish emerges from still water.',
  },
  'major-19': {
    keywordsUpright: ['Clarity', 'Vitality', 'Candid joy', 'Visible fruit'],
    keywordsReversed: ['Passing cloud', 'Overextension', 'Muted warmth', 'Impatience'],
    upright: 'Uncomplicated warmth, openness, and tangible fulfillment. Misunderstandings dissolve in plain daylight.',
    reversed: 'The light remains intact but temporarily dimmed by fatigue, perfectionism, or reluctance to receive good news.',
    imagery: 'A radiant sun over a wall of sunflowers as a child rides a white horse bearing a crimson banner.',
  },
  'major-20': {
    keywordsUpright: ['Awakening', 'Reckoning', 'Clear calling', 'Absolution'],
    keywordsReversed: ['Self-judgment', 'Hesitation', 'Unanswered call', 'Lingering regret'],
    upright: 'An unmistakable call to evaluate the past with honesty, forgive old limits, and step into a larger chapter.',
    reversed: 'Harsh inner criticism or postponing a decision you already know is overdue.',
    imagery: 'Gabriel sounds a golden trumpet above calm waters as figures rise with open arms toward distant peaks.',
  },
  'major-21': {
    keywordsUpright: ['Completion', 'Integration', 'Wholeness', 'Threshold'],
    keywordsReversed: ['Unfinished edge', 'Final step', 'Reluctant closure', 'Pending wrap-up'],
    upright: 'A full cycle brought to harmonious closure. What was practiced across earlier stages now stands integrated and whole.',
    reversed: 'Nearly complete yet missing one final tying-off; resist leaving the last ten percent unresolved.',
    imagery: 'A dancer framed by a laurel wreath bound in red ribbons, anchored by the four elemental figures in the corners.',
  },
};

const SUIT_EN_ESSENCE: Record<string, { el: string; domain: string; action: string }> = {
  wands: { el: 'Fire', domain: 'will, enterprise, and creative drive', action: 'initiative and momentum' },
  cups: { el: 'Water', domain: 'emotion, relationship, and intuition', action: 'connection and receptivity' },
  swords: { el: 'Air', domain: 'intellect, clarity, and boundary', action: 'analysis and decisive truth' },
  pentacles: { el: 'Earth', domain: 'craft, resources, and tangible grounding', action: 'stewardship and material execution' },
};

const RANK_EN: Record<number, { kwU: string[]; kwR: string[]; u: string; r: string }> = {
  1: {
    kwU: ['Seed', 'Pure impulse', 'Opening'],
    kwR: ['Delayed spark', 'Hesitation', 'Unfocused start'],
    u: 'The unalloyed root of',
    r: 'Initial energy waiting for clearer focus or timing within',
  },
  2: {
    kwU: ['Balance', 'Choice', 'Counterpoint'],
    kwR: ['Tension', 'Indecision', 'Asymmetry'],
    u: 'Weighing two poles, planning, or establishing equilibrium in',
    r: 'Hesitation, stalemates, or uneven footing across',
  },
  3: {
    kwU: ['First fruit', 'Expansion', 'Collaboration'],
    kwR: ['Friction', 'Delay', 'Recalibration'],
    u: 'Initial expression taking tangible form and widening scope within',
    r: 'Early obstacles or misaligned expectations surfacing in',
  },
  4: {
    kwU: ['Stability', 'Structure', 'Pause'],
    kwR: ['Restlessness', 'Over-holding', 'Transition'],
    u: 'Consolidation, clear boundaries, or a deliberate resting point in',
    r: 'Stability tipping into stagnation, or readiness to move past a holding pattern in',
  },
  5: {
    kwU: ['Friction', 'Test', 'Adjustment'],
    kwR: ['Easing strain', 'Avoidance', 'Recovery'],
    u: 'Productive disruption, competing forces, or hard-won lessons testing',
    r: 'Tension beginning to settle—or resistance to facing necessary adjustments in',
  },
  6: {
    kwU: ['Harmony', 'Flow', 'Reciprocity'],
    kwR: ['Imbalance', 'Lingering weight', 'Reassessment'],
    u: 'Restored cadence, forward passage, and earned reciprocity in',
    r: 'Uneven exchange or unfinished baggage slowing recovery in',
  },
  7: {
    kwU: ['Assessment', 'Strategy', 'Persistence'],
    kwR: ['Second-guessing', 'Defensiveness', 'Rethinking'],
    u: 'Holding one’s ground, testing assumptions, and exercising discernment in',
    r: 'Over-guarding, impatience, or realizing a different tactic is required for',
  },
  8: {
    kwU: ['Focus', 'Velocity', 'Craft'],
    kwR: ['Constraint', 'Drift', 'Haste'],
    u: 'Concentrated discipline, decisive movement, or deliberate mastery within',
    r: 'Scattered focus, self-imposed constraint, or rushing past detail in',
  },
  9: {
    kwU: ['Maturation', 'Resilience', 'Threshold'],
    kwR: ['Strain', 'Guardedness', 'Overload'],
    u: 'Near-completion, seasoned endurance, and personal sovereignty in',
    r: 'Fatigue near the finish line or protective habits outliving their use in',
  },
  10: {
    kwU: ['Culmination', 'Full weight', 'Cycle end'],
    kwR: ['Release', 'Delegation', 'Turning point'],
    u: 'The complete expression—and full responsibility—of a finished cycle in',
    r: 'Putting down excess weight or transitioning beyond a completed chapter in',
  },
  11: {
    kwU: ['Curiosity', 'Apprentice', 'Fresh signal'],
    kwR: ['Restless mind', 'Unready', 'Distraction'],
    u: 'An attentive beginner’s stance, new message, or sincere study in',
    r: 'Inconsistent follow-through or untested impulses around',
  },
  12: {
    kwU: ['Pursuit', 'Movement', 'Commitment'],
    kwR: ['Impulsiveness', 'Stall', 'Tunnel vision'],
    u: 'Active motion and dedicated pursuit carrying forward',
    r: 'Uneven pacing—either pushing too abruptly or stalling mid-course in',
  },
  13: {
    kwU: ['Composed mastery', 'Inner authority', 'Depth'],
    kwR: ['Inward strain', 'Over-protection', 'Depletion'],
    u: 'Seasoned, receptive command and dignified self-possession in',
    r: 'Energy turned inward defensively or temporarily stretched thin in',
  },
  14: {
    kwU: ['Sovereign command', 'Judgment', 'Stewardship'],
    kwR: ['Rigidity', 'Over-control', 'Detachment'],
    u: 'Mature outward leadership, clear accountability, and steady governance of',
    r: 'Authority leaning toward stiffness, micromanagement, or detachment in',
  },
};

export function getCardEnglish(cardId: string, suit: string, number: number): CardEnglishEntry {
  if (MAJOR_EN[cardId]) return MAJOR_EN[cardId];
  const s = SUIT_EN_ESSENCE[suit] ?? SUIT_EN_ESSENCE.wands;
  const r = RANK_EN[number] ?? RANK_EN[1];
  return {
    keywordsUpright: r.kwU,
    keywordsReversed: r.kwR,
    upright: `${r.u} ${s.domain}, shaping ${s.action}.`,
    reversed: `${r.r} ${s.domain}.`,
    imagery: `1909 Pamela Colman Smith Minor Arcana plate (${s.el} suit, rank ${number}) depicting lived human gesture rather than abstract pips.`,
  };
}
