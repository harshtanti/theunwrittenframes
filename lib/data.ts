// ─────────────────────────────────────────────
// REAL MEDIA — optimized from Resource/ (12GB raw → 15MB web-ready)
// Pipeline: node scripts/optimize-media.mjs → public/work/
// - Photos: WebP q78, 1600w covers / 1400w gallery, EXIF auto-rotated
// - Films: JPG poster @5s + 6s 720p muted preview (full cuts live on Vimeo/Mux later)
// To add a couple: drop RAWs in Resource/, add entry in the script, re-run, add data below.
// ─────────────────────────────────────────────

export const NAV_LINKS = [
  { label: "Real Weddings", href: "/real-weddings" },
  { label: "Films", href: "/films" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

export const CONTACT = {
  email: "hello@theunwrittenframes.in",
  phone: "+91 98XXX XXXXX",
  phoneHref: "tel:+9198XXXXXXX",
  instagram: "https://www.instagram.com/theunwrittenframes",
  base: "New Delhi · Worldwide",
};

type Wedding = {
  slug: string;
  couple: string;
  title: string;
  city: string;
  venue: string;
  year: string;
  season: string;
  events: string[];
  deliverables: string[];
  story: string;
  image: string;
  gallery: string[];
};

const gal = (slug: string, n: number) => [
  `/work/${slug}/cover.webp`,
  ...Array.from({ length: n }, (_, i) => `/work/${slug}/g${i + 1}.webp`),
];

const makeWedding = (
  slug: string,
  couple: string,
  title: string,
  city: string,
  venue: string,
  year: string,
  season: string,
  galleryCount: number,
  story: string,
): Wedding => ({
  slug,
  couple,
  title,
  city,
  venue,
  year,
  season,
  events: ["Haldi", "Mehendi", "Sangeet", "Wedding", "Reception"],
  deliverables: ["1,200+ refined photos", "Teaser + feature film", "Handcrafted album", "Private gallery"],
  story,
  image: `/work/${slug}/cover.webp`,
  gallery: gal(slug, galleryCount),
});

export const WEDDINGS: Wedding[] = [
  makeWedding(
    "anjana-bharat",
    "Anjana & Bharat",
    "A Red-Lehenga Classic",
    "Delhi NCR",
    "Venue update pending",
    "2025",
    "Winter",
    7,
    "A bridal story in deep red — mirror portraits, a sparkler entry, and a hall full of family. We stayed close for the emotions and went wide for the scale.",
  ),
  makeWedding(
    "amrita-lalit",
    "Amrita & Lalit",
    "A Sparkler Entry to Remember",
    "Delhi NCR",
    "Venue update pending",
    "2025",
    "Winter",
    7,
    "Cold pyros, a flower-lined aisle and a bride who owned the walk. Documentary through the chaos, editorial the moment it went quiet.",
  ),
  makeWedding(
    "himanshu-krishna",
    "Krishna & Himanshu",
    "A Heritage Prewedding",
    "Delhi NCR",
    "Heritage monument, Delhi",
    "2025",
    "Autumn",
    3,
    "Morning light on old stone — whites, greens and a poem written across the frame. Slow, romantic, and entirely them.",
  ),
  makeWedding(
    "ganesh-minakshi",
    "Ganesh & Minakshi",
    "Forest Vows",
    "Uttarakhand",
    "Venue update pending",
    "2025",
    "Autumn",
    6,
    "White outfits against deep green — stone steps, tall trees and two people completely at ease. Proof that quiet photographs the loudest.",
  ),
  makeWedding(
    "sujata-vipin",
    "Sujata & Vipin",
    "Mountain-Air Romance",
    "Hills of North India",
    "Venue update pending",
    "2025",
    "Spring",
    7,
    "Prayer flags, big sky and a teal dress against the mountains. Wind in the frame, laughter in every second frame.",
  ),
  makeWedding(
    "corbett-prewedding",
    "Wild Hearts",
    "A Jim Corbett Prewedding",
    "Jim Corbett",
    "Forest edge, Corbett",
    "2025",
    "Autumn",
    7,
    "Garden candids and forest greens — an easy, affectionate prewedding. (Couple name needed — rename in lib/data.ts.)",
  ),
];

export const getWedding = (slug: string) => WEDDINGS.find((w) => w.slug === slug);

export const FILMS = [
  {
    title: "Astha & Amit | Teaser",
    tag: "Teaser",
    year: "2025",
    runtime: "Teaser cut",
    poster: "/work/films/astha-amit-teaser-poster.jpg",
    preview: "/work/films/astha-amit-teaser-preview.mp4",
  },
  {
    title: "Krishna & Himanshu | Feature Film",
    tag: "Feature Film",
    year: "2025",
    runtime: "Full cut",
    poster: "/work/films/himanshu-krishna-film-poster.jpg",
    preview: "/work/films/himanshu-krishna-film-preview.mp4",
  },
  {
    title: "Chinhit & Preksha | Wedding Film",
    tag: "Wedding Film",
    year: "2025",
    runtime: "Full cut",
    poster: "/work/films/chinhit-preksha-film-poster.jpg",
    preview: "/work/films/chinhit-preksha-film-preview.mp4",
  },
  {
    title: "Ganesh & Minakshi | Feature Film",
    tag: "Feature Film",
    year: "2025",
    runtime: "Full cut",
    poster: "/work/films/ganesh-minakshi-film-poster.jpg",
    preview: "/work/films/ganesh-minakshi-film-preview.mp4",
  },
  {
    title: "Sujata & Vipin | Reel",
    tag: "Teaser",
    year: "2025",
    runtime: "Reel cut",
    poster: "/work/films/sujata-vipin-reel-poster.jpg",
    preview: "/work/films/sujata-vipin-reel-preview.mp4",
  },
  {
    title: "Mayur & Khusboo | Feature Film",
    tag: "Feature Film",
    year: "2025",
    runtime: "Full cut",
    poster: "/work/films/mayur-khusboo-film-poster.jpg",
    preview: "/work/films/mayur-khusboo-film-preview.mp4",
  },
  {
    title: "Rohit & Anjali | Sangeet Film",
    tag: "Sangeet",
    year: "2025",
    runtime: "Full cut",
    poster: "/work/films/rohit-anjali-film-poster.jpg",
    preview: "/work/films/rohit-anjali-film-preview.mp4",
  },
];

export const FILM_TAGS = ["All", "Feature Film", "Teaser", "Wedding Film", "Sangeet"];

// NOTE: quote text is studio-voice placeholder — replace with real couple reviews.
export const TESTIMONIALS = [
  {
    quote:
      "They were invisible when it mattered and everywhere when it counted. Our album feels like reliving the day.",
    name: "Anjana & Bharat",
    meta: "Delhi NCR, 2025",
  },
  {
    quote:
      "Ninja-like, warm, brutally professional. The teaser made my mother cry in the first ten seconds.",
    name: "Amrita & Lalit",
    meta: "Delhi NCR, 2025",
  },
  {
    quote:
      "On time for every event, calm with 400 guests, and the drone shots are pure cinema.",
    name: "Krishna & Himanshu",
    meta: "Delhi NCR, 2025",
  },
  {
    quote:
      "Worth every rupee. 1,200 photos and not one awkward frame. They directed us without us noticing.",
    name: "Ganesh & Minakshi",
    meta: "Uttarakhand, 2025",
  },
  {
    quote:
      "The same-day edit shut the sangeet down. Guests are still talking about it.",
    name: "Sujata & Vipin",
    meta: "Hills, 2025",
  },
  {
    quote:
      "Two teams quoted cheaper. Nobody quoted this level of care. Book them early.",
    name: "Mayur & Khusboo",
    meta: "2025",
  },
];

export const FAQS = [
  {
    q: "How do we proceed?",
    a: "Share your dates, city and events. We understand your vision, then curate a custom photo + film proposal within 48 hours.",
  },
  {
    q: "What does a package include?",
    a: "All events, candid + editorial photography, teaser + feature film, 500–1,500 refined images per day, private online gallery and handcrafted albums.",
  },
  {
    q: "Do you do both photo and film?",
    a: "Yes — one studio, one creative director, so stills and motion feel like the same story, not two vendors stitched together.",
  },
  {
    q: "Do you travel for destination weddings?",
    a: "Constantly. India-wide plus Thailand, UAE, Bali and Europe. We handle travel logistics end-to-end.",
  },
  {
    q: "How big is the crew?",
    a: "Intimate teams of 3 for small weddings up to 20+ artists with drone pilots for large destination setups.",
  },
  {
    q: "How much advance secures our date?",
    a: "50% advance. Peak-season dates (Nov–Feb) typically book 6–12 months out.",
  },
  {
    q: "When do we receive everything?",
    a: "Teaser in 3–4 weeks; full photos, films and albums in 12–16 weeks.",
  },
  {
    q: "Can we hire another team alongside you?",
    a: "No — we shoot exclusive only, so the aesthetic and candid flow stay consistent on both sides.",
  },
  {
    q: "Do you offer drone + same-day edits?",
    a: "Yes, venue-permission permitting. Same-day edits need a quick logistics check per event.",
  },
  {
    q: "How are packages priced?",
    a: "Custom per events, cities, deliverables and crew size. No bloated bundles — transparent, itemised proposals.",
  },
];

export const STATS = [
  { value: "800+", label: "Weddings documented" },
  { value: "14", label: "Countries travelled" },
  { value: "1.2k", label: "Avg. refined photos / day" },
  { value: "4.9★", label: "Couple rating" },
];

export const SERVICES = [
  { title: "Candid + Editorial Photo", desc: "Invisible documentary coverage plus directed portraits at golden hour." },
  { title: "Cinematic Films", desc: "Teasers, sangeet cuts, feature films — cut like memory, not a montage." },
  { title: "Drone & Same-Day Edits", desc: "Aerial cinema and sangeet-night edits, venue permission permitting." },
  { title: "Albums & Galleries", desc: "Handcrafted lay-flat albums plus a private online gallery for family." },
];

export const AWARDS = [
  { year: "2025", title: "Placeholder Award — Best Wedding Story", org: "Replace with real press" },
  { year: "2024", title: "Placeholder Feature — Top Studio", org: "Replace with real press" },
  { year: "2023", title: "Placeholder Mention — Films", org: "Replace with real press" },
];

export const HERO_IMAGE = "/work/hero.webp";
export const MANIFESTO_IMAGES = ["/work/manifesto-1.webp", "/work/manifesto-2.webp", "/work/manifesto-3.webp"];

// Portrait (tall) frames — every other asset is landscape. Verified from file dimensions.
// Rule: portrait → aspect 3/4 frame, landscape → aspect 3/2 frame. Faces never cropped.
const PORTRAIT = new Set([
  "/work/anjana-bharat/cover.webp",
  "/work/anjana-bharat/g4.webp",
  "/work/anjana-bharat/g5.webp",
  "/work/anjana-bharat/g6.webp",
  "/work/anjana-bharat/g7.webp",
  "/work/corbett-prewedding/cover.webp",
  "/work/corbett-prewedding/g1.webp",
  "/work/corbett-prewedding/g2.webp",
  "/work/corbett-prewedding/g3.webp",
  "/work/corbett-prewedding/g5.webp",
  "/work/corbett-prewedding/g6.webp",
  "/work/corbett-prewedding/g7.webp",
  "/work/ganesh-minakshi/g6.webp",
  "/work/himanshu-krishna/cover.webp",
  "/work/himanshu-krishna/g1.webp",
  "/work/himanshu-krishna/g2.webp",
  "/work/himanshu-krishna/g3.webp",
  "/work/sujata-vipin/cover.webp",
  "/work/manifesto-1.webp",
  "/work/manifesto-2.webp",
  "/work/manifesto-3.webp",
]);

export const isPortrait = (src: string) => PORTRAIT.has(src);

export const VENDOR_LABELS = ["Couple", "Venue", "Photography", "Films", "Decor", "MUA", "Planner"] as const;
