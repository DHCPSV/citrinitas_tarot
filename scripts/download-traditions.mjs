import fs from 'node:fs';
import path from 'node:path';

const UA = 'ArcanaTarotApp/1.0 (https://github.com/arcana-tarot; public-domain-tarot-collection)';
const PUBLIC_CARDS = path.resolve('public/cards');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const SUITS_MARSEILLE = [
  { id: 'wands', prefix: 'B' },
  { id: 'cups', prefix: 'C' },
  { id: 'swords', prefix: 'E' },
  { id: 'pentacles', prefix: 'D' },
];

const SUITS_BESANCON = [
  { id: 'wands', code: 'B' },
  { id: 'cups', code: 'C' },
  { id: 'swords', code: 'S' },
  { id: 'pentacles', code: 'P' },
];

function pad2(n) {
  return String(n).padStart(2, '0');
}

function buildManifest() {
  const jobs = [];

  // 1. Jean Dodal (1701, Public Domain) — 78 cards
  for (let i = 0; i <= 21; i++) {
    jobs.push({
      deck: 'marseille-dodal',
      id: `major-${pad2(i)}`,
      file: `File:Jean Dodal M${pad2(i)}.jpg`,
      ext: 'jpg',
      width: 560,
    });
  }
  for (const s of SUITS_MARSEILLE) {
    for (let n = 1; n <= 14; n++) {
      jobs.push({
        deck: 'marseille-dodal',
        id: `${s.id}-${pad2(n)}`,
        file: `File:Jean Dodal ${s.prefix}${pad2(n)}.jpg`,
        ext: 'jpg',
        width: 560,
      });
    }
  }

  // 2. Replaced Ben-Dov CBD (CC BY-NC-SA 3.0) with Public Domain BnF Gallica Nicolas Conver 1760 (btv1b10539497f).
  //    See public/cards/marseille-conver/ (78 full cards + thumbs, all Public Domain).

  // 3. Tarot de Besançon (Arnoult, 18th c., Public Domain) — 78 cards
  jobs.push({
    deck: 'marseille-besancon',
    id: 'major-00',
    file: 'File:TT Tarot.png',
    ext: 'jpg',
    width: 560,
  });
  for (let i = 1; i <= 21; i++) {
    jobs.push({
      deck: 'marseille-besancon',
      id: `major-${pad2(i)}`,
      file: `File:T${i} Tarot.png`,
      ext: 'jpg',
      width: 560,
    });
  }
  const besRank = (n) => (n <= 10 ? String(n) : n === 11 ? 'J' : n === 12 ? 'H' : n === 13 ? 'Q' : 'K');
  for (const s of SUITS_BESANCON) {
    for (let n = 1; n <= 14; n++) {
      jobs.push({
        deck: 'marseille-besancon',
        id: `${s.id}-${pad2(n)}`,
        file: `File:${besRank(n)}${s.code} Tarot.png`,
        ext: 'jpg',
        width: 560,
      });
    }
  }

  // 4. Sola Busca Tarot (1491, Pinacoteca di Brera, Public Domain) — 78 cards
  // Verified boundary mapping: 00..21 Trumps, 22..35 Cups, 36..49 Pentacles, 50..63 Wands, 64..77 Swords
  for (let i = 0; i <= 21; i++) {
    jobs.push({
      deck: 'sola-busca',
      id: `major-${pad2(i)}`,
      file: `File:Sola Busca tarot card ${pad2(i)}.jpg`,
      ext: 'jpg',
      width: 0, // original is 474x877 crisp scan
    });
  }
  const sbSuits = [
    { id: 'cups', offset: 22 },
    { id: 'pentacles', offset: 36 },
    { id: 'wands', offset: 50 },
    { id: 'swords', offset: 64 },
  ];
  for (const s of sbSuits) {
    for (let n = 1; n <= 14; n++) {
      jobs.push({
        deck: 'sola-busca',
        id: `${s.id}-${pad2(n)}`,
        file: `File:Sola Busca tarot card ${pad2(s.offset + n - 1)}.jpg`,
        ext: 'jpg',
        width: 0,
      });
    }
  }

  return jobs;
}

async function resolveUrls(jobs) {
  const urlMap = new Map();
  // Group by width so API iiurlwidth works cleanly in 45-item batches
  for (const width of [0, 560]) {
    const subset = jobs.filter((j) => j.width === width);
    for (let i = 0; i < subset.length; i += 45) {
      const chunk = subset.slice(i, i + 45);
      const params = new URLSearchParams({
        action: 'query',
        titles: chunk.map((c) => c.file).join('|'),
        prop: 'imageinfo',
        iiprop: 'url',
        format: 'json',
      });
      if (width > 0) params.set('iiurlwidth', String(width));

      let attempt = 0;
      while (attempt < 4) {
        attempt++;
        await sleep(500);
        const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
          headers: { 'User-Agent': UA },
        });
        if (res.status === 429) {
          await sleep(2500 * attempt);
          continue;
        }
        const data = await res.json();
        const pages = Object.values(data.query?.pages || {});
        for (const p of pages) {
          const info = p.imageinfo?.[0];
          if (info) {
            urlMap.set(p.title, width > 0 ? info.thumburl || info.url : info.url);
          }
        }
        break;
      }
    }
  }
  return urlMap;
}

async function downloadWithRetry(url, dest) {
  let lastErr = new Error('Download failed');
  for (let attempt = 1; attempt <= 6; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (res.status === 429 || res.status >= 500) {
        lastErr = new Error(`HTTP ${res.status}`);
        await sleep(3000 * attempt);
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 1500) throw new Error(`Too small (${buf.length} bytes)`);
      fs.writeFileSync(dest, buf);
      return buf.length;
    } catch (err) {
      lastErr = err;
      if (attempt === 6) throw lastErr;
      await sleep(2200 * attempt);
    }
  }
  throw lastErr;
}

async function main() {
  const jobs = buildManifest();
  for (const deck of ['marseille-dodal', 'marseille-besancon', 'sola-busca']) {
    fs.mkdirSync(path.join(PUBLIC_CARDS, deck), { recursive: true });
  }

  const pending = jobs.filter(
    (j) => !fs.existsSync(path.join(PUBLIC_CARDS, j.deck, `${j.id}.${j.ext}`))
  );
  console.log(`Total manifest: ${jobs.length} | Need download: ${pending.length}`);
  if (pending.length === 0) return;

  console.log('Resolving Wikimedia Commons URLs...');
  const urlMap = await resolveUrls(pending);
  console.log(`Resolved ${urlMap.size} / ${pending.length} URLs.`);

  let done = 0;
  let totalBytes = 0;
  const failures = [];

  // Polite concurrency of 3 with brief pacing to avoid Wikimedia 429 rate-limits
  let cursor = 0;
  async function worker() {
    while (cursor < pending.length) {
      const idx = cursor++;
      const job = pending[idx];
      const url = urlMap.get(job.file);
      const dest = path.join(PUBLIC_CARDS, job.deck, `${job.id}.${job.ext}`);
      if (!url) {
        failures.push(`${job.deck}/${job.id} (missing URL for ${job.file})`);
        continue;
      }
      try {
        const bytes = await downloadWithRetry(url, dest);
        totalBytes += bytes;
        done++;
        if (done % 25 === 0 || done === pending.length) {
          console.log(`Progress: ${done}/${pending.length} (${(totalBytes / 1048576).toFixed(1)} MB)`);
        }
        await sleep(800);
      } catch (err) {
        failures.push(`${job.deck}/${job.id}: ${err.message}`);
      }
    }
  }

  await Promise.all([worker()]);
  console.log(`Finished: ${done}/${pending.length} downloaded (${(totalBytes / 1048576).toFixed(2)} MB).`);
  if (failures.length > 0) {
    console.error('Failures:', failures);
    process.exitCode = 1;
  }
}

main();
