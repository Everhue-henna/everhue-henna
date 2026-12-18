// Compress photos for the web.
//   Input : raw-images/<folder>/*   (your original phone photos from Google Drive)
//   Output: src/assets/gallery/<folder>/*.webp  (small, fast, auto-rotated)
// Usage : npm run images
import { readdir, mkdir, rm } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const SRC = 'raw-images';
const OUT = 'src/assets/gallery';
const MAX = 1400;          // longest side in px
const QUALITY = 78;
const EXT = /\.(jpe?g|png|webp|heic|heif|avif|tiff?)$/i;

const folders = (await readdir(SRC, { withFileTypes: true })).filter((d) => d.isDirectory() && d.name !== 'side');

// Side pictures: raw-images/side/<section>-left.png -> src/assets/side/<section>-left.webp
try {
  const sideFiles = (await readdir(join(SRC, 'side'))).filter((f) => EXT.test(f));
  await mkdir('src/assets/side', { recursive: true });
  for (const f of sideFiles) {
    await sharp(join(SRC, 'side', f)).rotate()
      .resize({ width: 600, height: 900, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 85, alphaQuality: 90 })
      .toFile(join('src/assets/side', parse(f).name.toLowerCase() + '.webp'));
  }
  if (sideFiles.length) console.log(`✔ side       ${sideFiles.length} picture(s)`);
} catch {}

let total = 0;

for (const dir of folders) {
  const inDir = join(SRC, dir.name);
  const outDir = join(OUT, dir.name);
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  const files = (await readdir(inDir))
    .filter((f) => EXT.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  let n = 0;
  for (const f of files) {
    n++;
    const name = String(n).padStart(2, '0') + '-' + parse(f).name.replace(/[^a-z0-9]+/gi, '-').toLowerCase().slice(0, 30);
    try {
      await sharp(join(inDir, f))
        .rotate()
        .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toFile(join(outDir, name + '.webp'));
    } catch (e) {
      console.warn(`  ! skipped ${f}: ${e.message}`);
      n--;
    }
  }
  total += n;
  console.log(`✔ ${dir.name.padEnd(10)} ${n} image(s)`);
}
console.log(`\nDone — ${total} images optimised into ${OUT}/`);
