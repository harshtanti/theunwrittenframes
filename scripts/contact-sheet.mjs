// Contact sheets for art-direction review: small thumbs + index, prints index->file map.
// Run: node scripts/contact-sheet.mjs  (outputs public/work-review/sheet-*.webp)
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const files = [];
const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (!p.includes("films")) walk(p); }
    else if (/\.webp$/.test(e.name) && !/hero|manifesto/.test(p)) files.push(p);
  });
walk("public/work");
files.sort();

const TW = 360, TH = 240, COLS = 4, LABEL = 28;
const map = {};
const thumbs = [];
for (let i = 0; i < files.length; i++) {
  const f = files[i];
  map[i] = f.replace("public/work/", "");
  const buf = await sharp(f).rotate().resize({ width: TW, height: TH, fit: "inside", background: "#111" })
    .flatten({ background: "#111" }).webp({ quality: 60 }).toBuffer().catch(() => null);
  if (buf) thumbs.push({ i, buf });
}
const ROWS = Math.ceil(thumbs.length / COLS);
const W = COLS * TW, H = ROWS * (TH + LABEL);
const labelSvg = (i) =>
  Buffer.from(`<svg width="${TW}" height="${LABEL}"><rect width="100%" height="100%" fill="#111"/><text x="8" y="19" font-family="monospace" font-size="15" fill="#e8b04b">#${i}</text></svg>`);

let comps = [];
thumbs.forEach((t, k) => {
  const r = Math.floor(k / COLS), c = k % COLS;
  comps.push({ input: t.buf, left: c * TW, top: r * (TH + LABEL) });
  comps.push({ input: labelSvg(t.i), left: c * TW, top: r * (TH + LABEL) + TH });
});
fs.mkdirSync("public/work-review", { recursive: true });
// split into sheets of 16 for easy viewing
const PER = 16;
for (let s = 0; s * PER < thumbs.length; s++) {
  const slice = thumbs.slice(s * PER, (s + 1) * PER);
  const rows = Math.ceil(slice.length / COLS);
  const sc = [];
  slice.forEach((t, k) => {
    const r = Math.floor(k / COLS), c = k % COLS;
    sc.push({ input: t.buf, left: c * TW, top: r * (TH + LABEL) });
    sc.push({ input: labelSvg(t.i), left: c * TW, top: r * (TH + LABEL) + TH });
  });
  await sharp({ create: { width: W, height: rows * (TH + LABEL), channels: 3, background: "#111" } })
    .composite(sc).webp({ quality: 70 }).toFile(`public/work-review/sheet-${s + 1}.webp`);
}
fs.writeFileSync("public/work-review/map.json", JSON.stringify(map, null, 1));
console.log("sheets:", Math.ceil(thumbs.length / PER), "files:", thumbs.length);
