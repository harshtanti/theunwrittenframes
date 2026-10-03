// One-shot optimizer: Resource/ (12GB raw) -> public/work/ (web-ready)
// Run: node scripts/optimize-media.mjs
// - Photos: max-width 1600 (cover/hero) or 1400 (gallery), WebP q78, EXIF auto-rotate
// - Video posters: ffmpeg fast-seek frame @5s, 1280w WebP
// - Preview clips: 6s, 720p, muted, H.264 crf28 (cards hover-play)
// Originals are NEVER modified. Resource/ is gitignored.
import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const R = (...p) => path.join(ROOT, "Resource", ...p);
const OUT = (...p) => path.join(ROOT, "public", "work", ...p);

const run = (cmd, args) =>
  new Promise((res, rej) =>
    execFile(cmd, args, { maxBuffer: 64 * 1024 * 1024 }, (e, so, se) =>
      e ? rej(new Error(`${cmd} ${args.join(" ")}\n${se}`)) : res(so),
    ),
  );

const listImgs = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => !f.startsWith("._") && /\.(jpe?g|png|webp)$/i.test(f)).sort()
    : [];

// evenly-spaced picks across a shoot (chronological coverage)
const spaced = (files, n) => {
  if (files.length <= n) return files;
  const out = [];
  for (let i = 0; i < n; i++) out.push(files[Math.round((i * (files.length - 1)) / (n - 1))]);
  return [...new Set(out)];
};

async function photo(src, dest, width, angle) {
  const s = sharp(src);
  if (angle) s.rotate(angle); else s.rotate();
  await s.resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(dest);
  const kb = Math.round(fs.statSync(dest).size / 1024);
  console.log(`  ✓ ${path.basename(dest)} (${kb} KB)`);
}

// output-path -> extra clockwise rotation (camera-rotated shots, found via contact sheet review)
const ROTATE = {
  "amrita-lalit/g1.webp": 270, "amrita-lalit/g2.webp": 270, "amrita-lalit/g3.webp": 270,
  "amrita-lalit/g4.webp": 270, "amrita-lalit/g5.webp": 270, "amrita-lalit/g6.webp": 270,
  "amrita-lalit/g7.webp": 270, "anjana-bharat/g1.webp": 270,
};

// explicit hero (glorious, clean, landscape): sujata prayer-flag kiss
const HERO_SRC = R("the unwritten frames/photos/sujata & vipin/023A6655.jpg.jpeg");

// slug -> { dirs: [resource dirs], cover: exact filename, gallery: N total incl cover, exclude: [] }
const COUPLES = {
  "anjana-bharat": {
    dirs: [R("the unwritten frames/photos/anjana & bharat"), R("the unwritten frames 2/photos/anjana & bharat")],
    cover: "_D9A4173.JPG", gallery: 8, exclude: [],
  },
  "amrita-lalit": {
    dirs: [R("the unwritten frames 2/photos/amrita & lalit")],
    cover: "122A2248.JPG", gallery: 8, exclude: [],
  },
  "himanshu-krishna": {
    dirs: [R("the unwritten frames/photos/himanshu & krishna")],
    cover: "h15.jpg", gallery: 3, exclude: ["h16.jpg", "h18.jpeg"],
    // album-spread/text exports excluded; clean frames only (contact-sheet verified)
    files: ["h13.jpg", "h14.jpg", "h12.jpg"],
  },
  "ganesh-minakshi": {
    dirs: [R("the unwritten frames/photos/ ganesh & minakshi")],
    cover: "023A2027.jpg.jpeg", gallery: 7, exclude: ["3.jpg.jpeg", "4.jpg.jpeg"], // small thumbs
  },
  "sujata-vipin": {
    dirs: [R("the unwritten frames/photos/sujata & vipin")],
    cover: "023A6107.jpg.jpeg", gallery: 8, exclude: [],
  },
  "corbett-prewedding": {
    dirs: [R("the unwritten frames/photos/jim corbett prewedding")],
    cover: "023A3701.jpg.jpg", gallery: 8, exclude: [],
  },
};

const manifest = { couples: {}, films: {}, hero: "", manifesto: [] };

async function buildPhotos() {
  for (const [slug, cfg] of Object.entries(COUPLES)) {
    const dir = OUT(slug);
    fs.mkdirSync(dir, { recursive: true });
    let files = cfg.dirs.flatMap((d) => listImgs(d).map((f) => path.join(d, f)));
    files = [...new Set(files.map((f) => fs.realpathSync(f)))];
    files = files.filter((f) => !cfg.exclude.includes(path.basename(f)));
    console.log(`${slug}: ${files.length} source files`);
    const coverSrc = files.find((f) => path.basename(f) === cfg.cover) ?? files[0];
    const rest = cfg.files
      ? cfg.files.map((n) => files.find((f) => path.basename(f) === n)).filter(Boolean)
      : spaced(files.filter((f) => f !== coverSrc), cfg.gallery - 1);
    await photo(coverSrc, path.join(dir, "cover.webp"), 1600);
    const gallery = [];
    let i = 1;
    for (const f of rest) {
      const name = `g${i++}.webp`;
      const key = `${slug}/${name}`;
      try {
        await photo(f, path.join(dir, name), 1400, ROTATE[key]);
      } catch (e) {
        console.log(`  ✗ skip ${path.basename(f)} (${e.message.split("\n")[0]})`);
        i--;
        continue;
      }
      gallery.push(`/work/${slug}/${name}`);
    }
    manifest.couples[slug] = { cover: `/work/${slug}/cover.webp`, gallery: [`/work/${slug}/cover.webp`, ...gallery] };
  }
  // hero: sujata prayer-flag kiss (landscape, clean, glorious)
  await photo(HERO_SRC, OUT("hero.webp"), 2000);
  manifest.hero = "/work/hero.webp";
  const maniSrc = [
    R("the unwritten frames/photos/anjana & bharat/_D9A4173.JPG"),
    R("the unwritten frames/photos/jim corbett prewedding/023A3701.jpg.jpg"),
    R("the unwritten frames/photos/sujata & vipin/023A6107.jpg.jpeg"),
  ];
  let m = 1;
  for (const s of maniSrc) {
    await photo(s, OUT(`manifesto-${m}.webp`), 1200);
    manifest.manifesto.push(`/work/manifesto-${m}.webp`);
    m++;
  }
}

// id -> { src, tag } — poster @5s, 6s preview
const VIDEOS = {
  "astha-amit-teaser": { src: R("the unwritten frames 2/video/astha amit.mp4"), tag: "Teaser" },
  "himanshu-krishna-film": { src: R("himanshu & krishna-001.mov"), tag: "Feature Film" },
  "chinhit-preksha-film": { src: R("the unwritten frames 2/video/chinhit &  preksha without logo .mp4"), tag: "Wedding Film" },
  "ganesh-minakshi-film": { src: R("the unwritten frames 2/video/GANESH & MINAKSHI 2.mp4"), tag: "Feature Film" },
  "sujata-vipin-reel": { src: R("the unwritten frames 2/video/sujata & vipin  1reel.mp4"), tag: "Teaser" },
  "mayur-khusboo-film": { src: R("the unwritten frames 3/video/Mayur & Khusboo.mp4"), tag: "Feature Film" },
  "rohit-anjali-film": { src: R("the unwritten frames 3/video/Rohit & Anjali .mp4"), tag: "Sangeet" },
};

async function buildVideos() {
  const dir = OUT("films");
  fs.mkdirSync(dir, { recursive: true });
  for (const [id, v] of Object.entries(VIDEOS)) {
    if (!fs.existsSync(v.src)) { console.log(`  ✗ missing: ${id}`); continue; }
    const poster = path.join(dir, `${id}-poster.jpg`);
    const preview = path.join(dir, `${id}-preview.mp4`);
    console.log(`${id} (${(fs.statSync(v.src).size / 1024 / 1024 / 1024).toFixed(2)} GB src)`);
    await run("ffmpeg", ["-y", "-ss", "5", "-i", v.src, "-vframes", "1", "-vf", "scale=1280:-2", poster]);
    await run("ffmpeg", ["-y", "-ss", "5", "-i", v.src, "-t", "6", "-vf", "scale=720:-2",
      "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "28", "-movflags", "+faststart", preview]);
    console.log(`  ✓ poster + preview (${Math.round(fs.statSync(preview).size / 1024)} KB)`);
    manifest.films[id] = { poster: `/work/films/${id}-poster.jpg`, preview: `/work/films/${id}-preview.mp4`, tag: v.tag };
  }
}

const t0 = Date.now();
await buildPhotos();
await buildVideos();
fs.writeFileSync(OUT("manifest.json"), JSON.stringify(manifest, null, 2));
console.log(`\nDONE in ${Math.round((Date.now() - t0) / 1000)}s → public/work/manifest.json`);
