import fs from 'node:fs/promises';
import path from 'node:path';

const URL = 'https://raw.githubusercontent.com/ekelen/tarot-api/master/static/card_data.json';
const OUT = path.resolve('src/data/waite1910.ts');

function mapId(item) {
  if (item.type === 'major') {
    const num = String(item.value_int).padStart(2, '0');
    return `major-${num}`;
  }
  const suit = item.suit; // wands | cups | swords | pentacles
  const num = String(item.value_int).padStart(2, '0');
  return `${suit}-${num}`;
}

async function main() {
  const res = await fetch(URL, { headers: { 'User-Agent': 'ArcanaBuilder/1.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const map = {};

  for (const card of data.cards) {
    const id = mapId(card);
    map[id] = {
      originalTitle: card.name,
      meaningUp: card.meaning_up.trim(),
      meaningRev: card.meaning_rev.trim(),
      exposition: card.desc.replace(/\s+/g, ' ').trim(),
    };
  }

  const keys = Object.keys(map).sort();
  if (keys.length !== 78) {
    throw new Error(`Expected 78 cards, got ${keys.length}`);
  }

  const ts = `/**
 * Verbatim primary-source text from:
 * Arthur Edward Waite, "The Pictorial Key to the Tarot"
 * (William Rider & Son, Ltd., London, 1910/1911 — Public Domain).
 *
 * Preserved unaltered without AI paraphrasing for practicing tarot readers.
 */
export interface Waite1910Entry {
  originalTitle: string;
  meaningUp: string;
  meaningRev: string;
  exposition: string;
}

export const WAITE_1910: Record<string, Waite1910Entry> = ${JSON.stringify(map, null, 2)};
`;

  await fs.writeFile(OUT, ts, 'utf8');
  console.log(`Generated ${OUT} with ${keys.length} verbatim 1910 A.E. Waite entries.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
