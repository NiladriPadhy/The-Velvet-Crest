#!/usr/bin/env node
/**
 * The Velvet Crest — local image downloader.
 *
 * Downloads real, relevant, royalty-free hospitality photography into
 * `public/images/**` so the site references same-origin assets (no hotlinking,
 * no placeholders). Server-side fetch avoids browser ORB/CORS issues.
 *
 * Behaviour: skip-existing (re-runs only fetch missing files), throttled,
 * retry-on-failure, continue-on-error with a final summary. Replace any image
 * later by dropping a new file at the same path.
 *
 * Source: Unsplash direct image delivery (https://images.unsplash.com), used
 * via the documented direct-URL pattern. Swap the `id` values below to curate.
 *
 * Usage:  node scripts/fetch-images.mjs
 */

import { mkdir, access, writeFile, stat } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'images');

const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/124.0 Safari/537.36';

/** Build an Unsplash direct URL for a given photo id and dimensions. */
const u = (id, w = 1600, h = 1100) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

/**
 * Image manifest: target file -> source. Curated hospitality imagery.
 * dir/name define the local path under public/images/.
 */
const MANIFEST = [
  // Hero (cinematic, full-bleed)
  { dir: 'hero', name: 'hero-primary.jpg', id: '1566073771259-6a8506099945', w: 2000, h: 1200 },
  { dir: 'hero', name: 'hero-suite.jpg', id: '1582719478250-c89cae4dc85b', w: 2000, h: 1200 },

  // Rooms (one primary per room type)
  { dir: 'rooms', name: 'non-ac.jpg', id: '1631049307264-da0ec9d70304', w: 1400, h: 1000 },
  { dir: 'rooms', name: 'deluxe-ac.jpg', id: '1611892440504-42a792e24d32', w: 1400, h: 1000 },
  { dir: 'rooms', name: 'suite-ac.jpg', id: '1590490360182-c33d57733427', w: 1400, h: 1000 },

  // Branches (exteriors / buildings)
  { dir: 'branches', name: 'city-centre.jpg', id: '1564501049412-61c2a3083791', w: 1400, h: 1000 },
  { dir: 'branches', name: 'lakeside.jpg', id: '1542314831-068cd1dbfeeb', w: 1400, h: 1000 },
  { dir: 'branches', name: 'airport.jpg', id: '1551882547-ff40c63fe5fa', w: 1400, h: 1000 },

  // About
  { dir: 'about', name: 'about-lobby.jpg', id: '1520250497591-112f2f40a3f4', w: 1600, h: 1100 },
  { dir: 'about', name: 'about-detail.jpg', id: '1455587734955-081b22074882', w: 1200, h: 1500 },

  // Gallery (mixed: room / lobby / exterior / reception / corridor / experience)
  { dir: 'gallery', name: 'gallery-01.jpg', id: '1618773928121-c32242e63f39', w: 1200, h: 900 },
  { dir: 'gallery', name: 'gallery-02.jpg', id: '1445019980597-93fa8acb246c', w: 1200, h: 900 },
  { dir: 'gallery', name: 'gallery-03.jpg', id: '1578683010236-d716f9a3f461', w: 1200, h: 1500 },
  { dir: 'gallery', name: 'gallery-04.jpg', id: '1582719508461-905c673771fd', w: 1200, h: 900 },
  { dir: 'gallery', name: 'gallery-05.jpg', id: '1631049035182-249067d7618e', w: 1200, h: 900 },
  { dir: 'gallery', name: 'gallery-06.jpg', id: '1566665797739-1674de7a421a', w: 1200, h: 1500 },
  { dir: 'gallery', name: 'gallery-07.jpg', id: '1611892440504-42a792e24d32', w: 1200, h: 900 },
  { dir: 'gallery', name: 'gallery-08.jpg', id: '1584132967334-10e028bd69f7', w: 1200, h: 900 },
  { dir: 'gallery', name: 'gallery-09.jpg', id: '1559599189-fe84dea4eb79', w: 1200, h: 900 },

  // Brand (Open Graph share image)
  { dir: 'brand', name: 'og-default.jpg', id: '1566073771259-6a8506099945', w: 1200, h: 630 },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function exists(p) {
  try {
    await access(p, constants.F_OK);
    const s = await stat(p);
    return s.size > 1024; // treat tiny/empty files as missing
  } catch {
    return false;
  }
}

async function download(entry, attempt = 1) {
  const dir = path.join(OUT, entry.dir);
  const dest = path.join(dir, entry.name);
  await mkdir(dir, { recursive: true });

  if (await exists(dest)) {
    return { ...entry, status: 'skip' };
  }

  try {
    const res = await fetch(u(entry.id, entry.w, entry.h), {
      headers: { 'User-Agent': UA, Accept: 'image/avif,image/webp,image/*,*/*' },
    });
    if (res.status === 429 && attempt <= 3) {
      await sleep(4000 * attempt);
      return download(entry, attempt + 1);
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.byteLength < 1024) throw new Error('suspiciously small file');
    await writeFile(dest, buf);
    return { ...entry, status: 'ok', bytes: buf.byteLength };
  } catch (err) {
    if (attempt <= 3) {
      await sleep(1500 * attempt);
      return download(entry, attempt + 1);
    }
    return { ...entry, status: 'fail', error: String(err) };
  }
}

async function main() {
  console.log(`Downloading ${MANIFEST.length} images into ${path.relative(ROOT, OUT)}/ …\n`);
  const results = [];
  for (const entry of MANIFEST) {
    const r = await download(entry);
    const tag = r.status === 'ok' ? '✓' : r.status === 'skip' ? '•' : '✗';
    console.log(`  ${tag} ${entry.dir}/${entry.name}${r.error ? ` — ${r.error}` : ''}`);
    results.push(r);
    if (r.status === 'ok') await sleep(800); // throttle to avoid 429s
  }

  const ok = results.filter((r) => r.status === 'ok').length;
  const skip = results.filter((r) => r.status === 'skip').length;
  const fail = results.filter((r) => r.status === 'fail');
  console.log(`\nDone. ${ok} downloaded, ${skip} skipped, ${fail.length} failed.`);
  if (fail.length) {
    console.log('Failed:', fail.map((f) => `${f.dir}/${f.name}`).join(', '));
    process.exitCode = 0; // continue-on-error: do not fail the build prep
  }
}

main();
