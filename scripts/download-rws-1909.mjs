import fs from 'node:fs/promises';
import path from 'node:path';

const BASE_URL =
  'https://raw.githubusercontent.com/mixvlad/TarotCards/main/tarot/rider-waite/720px';
const OUT_DIR = path.resolve('public/cards/rws-1909');

const MAJOR_FILES = [
  '00_Fool.jpg',
  '01_Magician.jpg',
  '02_High_Priestess.jpg',
  '03_Empress.jpg',
  '04_Emperor.jpg',
  '05_Hierophant.jpg',
  '06_Lovers.jpg',
  '07_Chariot.jpg',
  '08_Strength.jpg',
  '09_Hermit.jpg',
  '10_Wheel_of_Fortune.jpg',
  '11_Justice.jpg',
  '12_Hanged_Man.jpg',
  '13_Death.jpg',
  '14_Temperance.jpg',
  '15_Devil.jpg',
  '16_Tower.jpg',
  '17_Star.jpg',
  '18_Moon.jpg',
  '19_Sun.jpg',
  '20_Judgement.jpg',
  '21_World.jpg',
];

const SUITS = ['Wands', 'Cups', 'Swords', 'Pents'];
const MINOR_FILES = SUITS.flatMap((suit) =>
  Array.from({ length: 14 }, (_, i) => `${suit}${String(i + 1).padStart(2, '0')}.jpg`)
);

const ALL_FILES = [...MAJOR_FILES, ...MINOR_FILES, 'Cover.jpg'];

async function downloadOne(file, attempt = 1) {
  const dest = path.join(OUT_DIR, file);
  try {
    const stat = await fs.stat(dest);
    if (stat.size > 15000) return { file, skipped: true, size: stat.size };
  } catch {
    // not downloaded yet
  }

  const res = await fetch(`${BASE_URL}/${file}`, {
    headers: { 'User-Agent': 'ArcanaTarotAtelier/1.0' },
  });
  if (!res.ok) {
    if (attempt < 3) return downloadOne(file, attempt + 1);
    throw new Error(`Failed ${file}: HTTP ${res.status}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 15000 || buf[0] !== 0xff || buf[1] !== 0xd8) {
    throw new Error(`Invalid JPEG for ${file} (${buf.length} bytes)`);
  }
  await fs.writeFile(dest, buf);
  return { file, skipped: false, size: buf.length };
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const queue = [...ALL_FILES];
  const results = [];
  const concurrency = 8;

  async function worker() {
    while (queue.length > 0) {
      const file = queue.shift();
      if (!file) break;
      const r = await downloadOne(file);
      results.push(r);
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  const totalBytes = results.reduce((acc, r) => acc + r.size, 0);
  console.log(
    `Downloaded ${results.length}/${ALL_FILES.length} cards (${(totalBytes / 1024 / 1024).toFixed(2)} MB)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
