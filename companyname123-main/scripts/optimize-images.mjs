#!/usr/bin/env node
// Optimize images in public/ in place (same filenames, so no code changes needed).
//
//   npm run optimize-images            # optimize everything under public/
//   npm run optimize-images -- public/assets/new-photo.jpeg
//
// - JPEG: re-encoded with mozjpeg q85 (progressive), capped at MAX_WIDTH.
// - WebP: re-encoded at q78 (hero frames q75), capped at MAX_WIDTH.
// - PNG:  capped at MAX_WIDTH and recompressed losslessly.
// A file is only replaced when the result is at least 10% smaller, so running
// this repeatedly is safe and does not keep degrading quality.
// - Hero frames (hero-sequence*/*.webp) also get an AVIF copy (q50), which
//   NetworkHeroCanvas prefers when the browser supports it.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const MAX_WIDTH = 1920;
const MIN_SAVING = 0.1;

const walk = (p) =>
  fs.statSync(p).isDirectory()
    ? fs.readdirSync(p).flatMap((n) => walk(path.join(p, n)))
    : [p];

const targets = (process.argv.slice(2).length ? process.argv.slice(2) : ["public"])
  .flatMap(walk)
  .filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

let before = 0;
let after = 0;

for (const file of targets) {
  const input = fs.readFileSync(file);
  const meta = await sharp(input).metadata();
  let img = sharp(input).rotate();
  if (meta.width && meta.width > MAX_WIDTH) img = img.resize({ width: MAX_WIDTH });

  const ext = path.extname(file).toLowerCase();
  if (ext === ".jpg" || ext === ".jpeg") {
    img = img.jpeg({ quality: 85, mozjpeg: true, progressive: true });
  } else if (ext === ".webp") {
    const q = file.includes("hero-sequence") ? 75 : 78;
    img = img.webp({ quality: q, effort: 6 });
  } else {
    img = img.png({ compressionLevel: 9, adaptiveFiltering: true });
  }

  const output = await img.toBuffer();
  before += input.length;
  if (output.length < input.length * (1 - MIN_SAVING)) {
    fs.writeFileSync(file, output);
    after += output.length;
    console.log(
      `${(input.length / 1024).toFixed(0).padStart(6)} KB -> ${(output.length / 1024).toFixed(0).padStart(6)} KB  ${file}`,
    );
  } else {
    after += input.length;
  }
}

console.log(
  `\n${targets.length} images: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`,
);

// AVIF copies of the hero frames, regenerated when missing or older than the WebP.
let avifCount = 0;
for (const file of targets.filter((f) => /hero-sequence[^/\\]*[/\\].*\.webp$/i.test(f))) {
  const avif = file.replace(/\.webp$/i, ".avif");
  if (fs.existsSync(avif) && fs.statSync(avif).mtimeMs >= fs.statSync(file).mtimeMs) continue;
  await sharp(fs.readFileSync(file)).avif({ quality: 50, effort: 6 }).toFile(avif);
  avifCount += 1;
}
if (avifCount) console.log(`${avifCount} hero frame AVIF copies written`);
