// TUF Screens — draws The Unwritten Frames website as NATIVE Figma frames.
// Run: keep `npm run start` going in theunwrittenframes/ (http://localhost:3000),
// then Plugins > Development > Import plugin from manifest > pick THIS manifest.json > Run.
// Photos load from localhost; if the server is off, branded placeholders draw instead.
// Re-running wipes previous "TUF " frames first. Pumbley manifest untouched.

var BASE = "http://localhost:3000";
var PAPER = "#F7F2E9", PAPER2 = "#EFE7D8", INK = "#1A1512", COAL = "#241D17";
var MUTED = "#6E6259", BRASS = "#B08D57";

function rgb(hex) {
  var n = parseInt(hex.slice(1), 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
}
function solid(hex) { return { type: "SOLID", color: rgb(hex) }; }
function addFrame(parent, name, x, y, w, h, fillHex, radius) {
  var f = figma.createFrame();
  f.name = name; parent.appendChild(f);
  f.x = x; f.y = y; f.resize(w, h);
  f.fills = fillHex ? [solid(fillHex)] : [];
  if (radius) f.cornerRadius = radius;
  return f;
}
function addRect(parent, name, x, y, w, h, fillHex, radius) {
  var r = figma.createRectangle();
  r.name = name; parent.appendChild(r);
  r.x = x; r.y = y; r.resize(w, h);
  r.fills = fillHex ? [solid(fillHex)] : [];
  if (radius) r.cornerRadius = radius;
  return r;
}
var FONTS = {};
async function loadFonts() {
  var styles = ["Regular", "Medium", "Semi Bold", "Bold", "Italic"];
  for (var i = 0; i < styles.length; i++) {
    try { await figma.loadFontAsync({ family: "Inter", style: styles[i] }); FONTS[styles[i]] = true; }
    catch (e) { FONTS[styles[i]] = false; }
  }
}
function addText(parent, name, x, y, str, size, fillHex, style, wrapW) {
  var t = figma.createText();
  t.name = name; parent.appendChild(t);
  var st = FONTS[style] ? style : "Regular";
  t.fontName = { family: "Inter", style: st };
  t.fontSize = size; t.fills = [solid(fillHex)];
  t.x = x; t.y = y; t.characters = str;
  if (wrapW) { t.resize(wrapW, t.height); t.textAutoResize = "HEIGHT"; }
  return t;
}
function eyebrow(parent, name, x, y, str, color) {
  var t = addText(parent, name, x, y, str.toUpperCase(), 11, color || BRASS, "Medium");
  t.letterSpacing = { value: 30, unit: "PERCENT" };
  return t;
}
async function imgFill(url) {
  try {
    var res = await fetch(url);
    if (!res.ok) throw new Error("http " + res.status);
    var buf = new Uint8Array(await res.arrayBuffer());
    var im = figma.createImage(buf);
    return [{ type: "IMAGE", imageHash: im.hash, scaleMode: "FILL" }];
  } catch (e) { return null; }
}
async function addPhoto(parent, name, x, y, w, h, url, label, radius) {
  var r = figma.createRectangle();
  r.name = name; parent.appendChild(r);
  r.x = x; r.y = y; r.resize(w, h);
  if (radius) r.cornerRadius = radius;
  var fills = await imgFill(url);
  if (fills) { r.fills = fills; return r; }
  r.fills = [solid(PAPER2)];
  var t = addText(parent, name + "-label", x + 16, y + h / 2 - 10, label || name, 13, MUTED, "Medium");
  t.textAlignHorizontal = "CENTER"; t.resize(w - 32, t.height);
  return r;
}
function pill(parent, name, x, y, w, h, label, bgHex, fgHex) {
  addRect(parent, name, x, y, w, h, bgHex, h / 2);
  var t = addText(parent, name + "-t", x, y + h / 2 - 8, label, 11, fgHex, "Medium");
  t.textAlignHorizontal = "CENTER"; t.resize(w, t.height);
  return t;
}

// ---------- shared chrome ----------
function navBar(s, W) {
  addRect(s, "nav", 0, 0, W, 72, PAPER, 0);
  var logo = addText(s, "nav-logo", 40, 20, "Unwritten Frames", 22, INK, "Italic");
  logo.fontSize = 22;
  var links = ["Real Weddings", "Films", "Portfolio", "About", "Contact"];
  for (var i = 0; i < links.length; i++)
    addText(s, "nav-l" + i, W - 560 + i * 105, 29, links[i], 11, INK, "Medium");
  pill(s, "nav-cta", W - 190, 18, 150, 38, "CHECK DATES", INK, PAPER);
}
function footer(s, y, W) {
  var f = addFrame(s, "footer", 0, y, W, 480, INK, 0);
  addText(f, "foot-base", 40, 24, "NEW DELHI · WORLDWIDE", 11, "#8A8078", "Medium");
  addText(f, "foot-word", 36, 60, "Unwritten.", 120, PAPER, "Italic");
  var cols = [
    ["STUDIO", "Luxury candid wedding", "photography & films."],
    ["EXPLORE", "Real Weddings · Films", "Portfolio · About"],
    ["CONTACT", "hello@… · +91 98XXX", "@theunwrittenframes"]
  ];
  for (var i = 0; i < 3; i++) {
    addText(f, "fc-h" + i, 44 + i * 300, 250, cols[i][0], 10, "#8A8078", "Medium");
    addText(f, "fc-a" + i, 44 + i * 300, 276, cols[i][1], 14, PAPER, "Regular");
    addText(f, "fc-b" + i, 44 + i * 300, 298, cols[i][2], 14, PAPER, "Regular");
  }
  pill(f, "foot-cta", 950, 250, 220, 48, "CHECK YOUR DATES →", PAPER, INK);
  addText(f, "foot-copy", 40, 430, "© 2026 THE UNWRITTEN FRAMES", 10, "#8A8078", "Regular");
  return 480;
}

// ---------- 01 HOME ----------
async function screenHome(x) {
  var W = 1440, y = 0;
  var s = addFrame(figma.currentPage, "TUF 01 Home", x, 0, W, 6400, PAPER, 0);
  navBar(s, W); y = 72;
  await addPhoto(s, "hero", 0, y, W, 700, BASE + "/work/hero.webp", "hero.webp");
  addText(s, "hero-eyebrow", 80, y + 400, "UNWRITTEN · UNPOSED · UNFORGETTABLE", 11, PAPER, "Medium");
  addText(s, "hero-h1", 76, y + 428, "Stories never", 84, PAPER, "Bold");
  addText(s, "hero-h2", 76, y + 516, "felt.", 84, BRASS, "Italic");
  pill(s, "hero-cta1", 80, y + 628, 220, 48, "EXPLORE PORTFOLIO →", PAPER, INK);
  pill(s, "hero-cta2", 316, y + 628, 170, 48, "WATCH FILMS", null, PAPER);
  y += 700;
  // stats band
  addRect(s, "stats", 0, y, W, 130, PAPER, 0);
  var stats = [["800+", "WEDDINGS"], ["14", "COUNTRIES"], ["1.2k", "PHOTOS / DAY"], ["4.9★", "RATING"]];
  for (var i = 0; i < 4; i++) {
    addText(s, "st-v" + i, 130 + i * 330, y + 28, stats[i][0], 44, INK, "Italic");
    addText(s, "st-l" + i, 132 + i * 330, y + 82, stats[i][1], 10, MUTED, "Medium");
  }
  y += 130;
  // weddings
  var wy = y + 80;
  eyebrow(s, "w-eyebrow", 80, wy, "Selected work"); wy += 30;
  addText(s, "w-h", 76, wy, "Our real weddings", 64, INK, "Bold"); wy += 110;
  var cards = [
    ["Anjana & Bharat", "A Red-Lehenga Classic", "DELHI NCR · 2025", "/work/anjana-bharat/cover.webp", 640, 853],
    ["Amrita & Lalit", "A Sparkler Entry", "DELHI NCR · 2025", "/work/amrita-lalit/cover.webp", 640, 427],
    ["Krishna & Himanshu", "A Heritage Prewedding", "DELHI NCR · 2025", "/work/himanshu-krishna/cover.webp", 640, 800],
    ["Ganesh & Minakshi", "Forest Vows", "UTTARAKHAND · 2025", "/work/ganesh-minakshi/cover.webp", 640, 415]
  ];
  var cx = [80, 720], cy = [wy, wy];
  for (var c = 0; c < 4; c++) {
    var col = c % 2;
    await addPhoto(s, "card-" + c, cx[col], cy[col], 640, cards[c][4], BASE + cards[c][3], cards[c][0], 24);
    // note: heights above mirror orientation (portrait tall / landscape short)
    addText(s, "card-n-" + c, cx[col] + 4, cy[col] + cards[c][4] + 14, cards[c][0], 28, INK, "Italic");
    addText(s, "card-m-" + c, cx[col] + 4, cy[col] + cards[c][4] + 50, cards[c][2], 10, MUTED, "Medium");
    cy[col] += cards[c][4] + 120;
  }
  y = Math.max(cy[0], cy[1]) + 40;
  // manifesto
  addRect(s, "manif", 0, y, W, 980, PAPER2, 0);
  eyebrow(s, "m-eyebrow", 80, y + 80, "Why unwritten"); 
  addText(s, "m-h", 76, y + 110, "Guided by feeling.", 60, INK, "Bold");
  addText(s, "m-h2", 76, y + 178, "Grounded in craft.", 60, BRASS, "Italic");
  addText(s, "m-p", 80, y + 270, "We don't stage your day — we read it. Editorial portraits when you want them, invisible candids the rest of the time.", 17, INK, "Regular", 440);
  pill(s, "m-cta", 80, y + 380, 200, 48, "KNOW ABOUT US", INK, PAPER);
  var mani = ["/work/manifesto-1.webp", "/work/manifesto-2.webp", "/work/manifesto-3.webp"];
  var mhy = [440, 380, 400], my = y + 60;
  for (var m = 0; m < 3; m++) {
    await addPhoto(s, "mani-" + m, 760, my, 600, mhy[m], BASE + mani[m], mani[m], 24);
    my += mhy[m] + 24;
  }
  y += 980;
  // films strip (dark)
  var f = addFrame(s, "films", 0, y, W, 560, COAL, 0);
  addText(f, "f-h", 76, 60, "Films that feel like memory", 56, PAPER, "Bold");
  var posters = [
    ["/work/films/ganesh-minakshi-film-poster.jpg", "GANESH & MINAKSHI"],
    ["/work/films/himanshu-krishna-film-poster.jpg", "KRISHNA & HIMANSHU"],
    ["/work/films/mayur-khusboo-film-poster.jpg", "MAYUR & KHUSBOO"]
  ];
  for (var p = 0; p < 3; p++)
    await addPhoto(f, "film-" + p, 80 + p * 440, 180, 400, 225, BASE + posters[p][0], posters[p][1], 20);
  y += 560;
  // reviews
  eyebrow(s, "r-eyebrow", 80, y + 70, "Kind words"); 
  addText(s, "r-h", 76, y + 100, "Smiles and stories", 56, INK, "Bold");
  var quotes = [
    ["“Invisible when it mattered… our album feels like reliving the day.”", "ANJANA & BHARAT"],
    ["“The teaser made my mother cry in ten seconds.”", "AMRITA & LALIT"],
    ["“Calm with 400 guests. Drone shots are pure cinema.”", "SUJATA & VIPIN"]
  ];
  for (var q = 0; q < 3; q++) {
    addRect(s, "q-" + q, 80 + q * 440, y + 200, 400, 190, "#FFFFFF", 20);
    addText(s, "q-t-" + q, 104 + q * 440, y + 226, quotes[q][0], 17, INK, "Italic", 352);
    addText(s, "q-n-" + q, 104 + q * 440, y + 340, quotes[q][1], 10, MUTED, "Medium");
  }
  y += 460;
  // faq
  addText(s, "faq-h", 76, y + 60, "All your answers here", 56, INK, "Bold");
  var faqs = ["How do we proceed?", "What does a package include?", "Do you travel for destination weddings?", "When do we receive everything?"];
  for (var fq = 0; fq < 4; fq++) {
    addText(s, "faq-q" + fq, 80, y + 160 + fq * 56, faqs[fq], 22, INK, "Italic");
    addText(s, "faq-p" + fq, 1330, y + 160 + fq * 56, "+", 22, INK, "Regular");
  }
  y += 160 + 4 * 56 + 60;
  y += footer(s, y, W);
  s.resize(W, y);
  return s;
}

// ---------- 02 STORY ----------
async function screenStory(x) {
  var W = 1440;
  var s = addFrame(figma.currentPage, "TUF 02 Story - Anjana & Bharat", x, 0, W, 4200, PAPER, 0);
  navBar(s, W);
  addText(s, "s-eyebrow", 0, 150, "DELHI NCR · 2025 · WINTER", 11, BRASS, "Medium").textAlignHorizontal = "CENTER";
  s.children[s.children.length - 1].resize(W, 20);
  addText(s, "s-h", 0, 180, "Anjana & Bharat", 72, INK, "Bold").textAlignHorizontal = "CENTER";
  s.children[s.children.length - 1].resize(W, 90);
  await addPhoto(s, "s-hero", 80, 320, 1280, 800, BASE + "/work/anjana-bharat/cover.webp", "cover (portrait shown whole)", 24);
  addText(s, "s-story", 220, 1180, "A bridal story in deep red — mirror portraits, a sparkler entry, and a hall full of family. We stayed close for the emotions and went wide for the scale.", 28, INK, "Italic", 1000);
  var rows = [["COUPLE", "Anjana & Bharat"], ["VENUE", "Venue update pending"], ["PHOTOGRAPHY", "The Unwritten Frames"], ["FILMS", "The Unwritten Frames"], ["DECOR", "On request"], ["MUA", "On request"]];
  for (var i = 0; i < rows.length; i++) {
    if (i % 2 === 0) addRect(s, "vc-bg" + i, 220, 1330 + i * 52, 1000, 52, PAPER2, 12);
    addText(s, "vc-k" + i, 244, 1347 + i * 52, rows[i][0], 10, MUTED, "Medium");
    addText(s, "vc-v" + i, 900, 1343 + i * 52, rows[i][1], 18, INK, "Italic");
  }
  var gy = 1720;
  var gal = ["g1", "g2", "g3", "g4"];
  var gw = [1280, 1280, 620, 620], gh = [853, 853, 827, 827];
  for (var g = 0; g < 4; g++) {
    var gx = g < 2 ? 80 : 80 + (g - 2) * 660;
    var gyy = g < 2 ? gy + g * 880 : gy + 1760;
    await addPhoto(s, "g-" + g, gx, gyy, gw[g], gh[g], BASE + "/work/anjana-bharat/" + gal[g] + ".webp", gal[g], 24);
  }
  gy += 1760 + 860 + 80;
  addText(s, "more-h", 76, gy, "More stories", 56, INK, "Bold"); gy += 110;
  var more = [["amrita-lalit", "Amrita & Lalit"], ["himanshu-krishna", "Krishna & Himanshu"], ["ganesh-minakshi", "Ganesh & Minakshi"], ["sujata-vipin", "Sujata & Vipin"]];
  for (var mo = 0; mo < 4; mo++) {
    await addPhoto(s, "more-" + mo, 80 + mo * 335, gy, 315, 210, BASE + "/work/" + more[mo][0] + "/cover.webp", more[mo][1], 16);
    addText(s, "more-n-" + mo, 84 + mo * 335, gy + 222, more[mo][1], 20, INK, "Italic");
  }
  gy += 300;
  gy += footer(s, gy, W);
  s.resize(W, gy);
  return s;
}

// ---------- 03 FILMS ----------
async function screenFilms(x) {
  var W = 1440;
  var s = addFrame(figma.currentPage, "TUF 03 Films", x, 0, W, 2400, PAPER, 0);
  navBar(s, W);
  eyebrow(s, "fl-eyebrow", 80, 150, "Motion");
  addText(s, "fl-h", 76, 180, "Wedding films", 72, INK, "Bold");
  var tags = ["ALL", "FEATURE FILM", "TEASER", "WEDDING FILM", "SANGEET"];
  for (var i = 0; i < tags.length; i++) pill(s, "tag" + i, 80 + i * 190, 300, 170, 38, tags[i], i === 0 ? INK : null, i === 0 ? PAPER : INK);
  var films = [
    ["astha-amit-teaser", "Astha & Amit | Teaser", 0], ["himanshu-krishna-film", "Krishna & Himanshu | Feature", 1],
    ["chinhit-preksha-film", "Chinhit & Preksha | Wedding", 2], ["ganesh-minakshi-film", "Ganesh & Minakshi | Feature", 0],
    ["sujata-vipin-reel", "Sujata & Vipin | Reel", 1], ["mayur-khusboo-film", "Mayur & Khusboo | Feature", 2]
  ];
  for (var fi = 0; fi < 6; fi++) {
    var col = fi % 3, row = Math.floor(fi / 3);
    var fx = 80 + col * 440, fy = 380 + row * 330;
    await addPhoto(s, "fl-" + fi, fx, fy, 400, 225, BASE + "/work/films/" + films[fi][0] + "-poster.jpg", films[fi][1], 20);
    addText(s, "fl-n-" + fi, fx + 4, fy + 237, films[fi][1], 18, INK, "Italic");
  }
  var fy2 = 380 + 2 * 330 + 120;
  fy2 += footer(s, fy2, W);
  s.resize(W, fy2);
  return s;
}

// ---------- 04 PORTFOLIO ----------
async function screenPortfolio(x) {
  var W = 1440;
  var s = addFrame(figma.currentPage, "TUF 04 Portfolio", x, 0, W, 2600, PAPER, 0);
  navBar(s, W);
  eyebrow(s, "p-eyebrow", 80, 150, "Portfolio");
  addText(s, "p-h", 76, 180, "Frames we love", 72, INK, "Bold");
  var shots = [
    ["/work/sujata-vipin/cover.webp", 3], ["/work/amrita-lalit/cover.webp", 2], ["/work/himanshu-krishna/cover.webp", 3],
    ["/work/ganesh-minakshi/cover.webp", 2], ["/work/corbett-prewedding/cover.webp", 3], ["/work/anjana-bharat/g4.webp", 3],
    ["/work/sujata-vipin/g4.webp", 2], ["/work/ganesh-minakshi/g1.webp", 2], ["/work/corbett-prewedding/g4.webp", 2]
  ];
  var cols = [80, 560, 1040], cyy = [300, 300, 300];
  for (var i = 0; i < shots.length; i++) {
    var cc = i % 3, hh = shots[i][1] === 3 ? 533 : 280;
    await addPhoto(s, "pf-" + i, cols[cc], cyy[cc], 400, hh, BASE + shots[i][0], "frame", 20);
    cyy[cc] += hh + 24;
  }
  var my = Math.max(cyy[0], cyy[1], cyy[2]) + 80;
  my += footer(s, my, W);
  s.resize(W, my);
  return s;
}

// ---------- 05 CONTACT ----------
async function screenContact(x) {
  var W = 1440;
  var s = addFrame(figma.currentPage, "TUF 05 Contact", x, 0, W, 2100, PAPER, 0);
  navBar(s, W);
  eyebrow(s, "c-eyebrow", 80, 150, "Contact");
  addText(s, "c-h", 76, 180, "Tell us everything.", 72, INK, "Bold");
  var cards = [["EMAIL", "hello@theunwrittenframes.in"], ["PHONE / WHATSAPP", "+91 98XXX XXXXX"], ["INSTAGRAM", "@theunwrittenframes"]];
  for (var i = 0; i < 3; i++) {
    addRect(s, "cc-" + i, 80 + i * 440, 320, 400, 130, PAPER2, 20);
    addText(s, "cc-h-" + i, 108 + i * 440, 348, cards[i][0], 10, MUTED, "Medium");
    addText(s, "cc-v-" + i, 108 + i * 440, 372, cards[i][1], 20, INK, "Italic");
  }
  addText(s, "c-form-h", 76, 520, "Hey there! Let's write your story.", 48, INK, "Bold");
  addText(s, "c-line1", 80, 620, "My name is ________  and I'm planning a ________  in ________.", 24, INK, "Italic", 1200);
  addText(s, "c-line2", 80, 680, "Reach me at ________  and  ________ .", 24, INK, "Italic", 1200);
  pill(s, "c-send", 80, 770, 260, 52, "REQUEST PROPOSAL →", INK, PAPER);
  addText(s, "c-faq", 76, 900, "FAQ — first answers", 40, INK, "Bold");
  var faqs = ["How do we proceed?", "What does a package include?", "50% advance secures your date."];
  for (var q = 0; q < 3; q++) addText(s, "c-faq" + q, 80, 980 + q * 52, faqs[q], 20, INK, "Italic");
  var fy = 980 + 3 * 52 + 80;
  fy += footer(s, fy, W);
  s.resize(W, fy);
  return s;
}

// ---------- 06 MOBILE HOME ----------
async function screenMobile(x) {
  var W = 390;
  var s = addFrame(figma.currentPage, "TUF 06 Home Mobile", x, 0, W, 3400, PAPER, 0);
  addText(s, "m-logo", 20, 18, "Unwritten Frames", 20, INK, "Italic");
  addRect(s, "m-burger", 330, 16, 40, 40, null, 20).strokes = [{ type: "SOLID", color: rgb(INK) }];
  await addPhoto(s, "m-hero", 0, 72, W, 480, BASE + "/work/hero.webp", "hero", 0);
  addText(s, "m-h", 20, 380, "Stories never", 44, PAPER, "Bold");
  addText(s, "m-h2", 20, 428, "felt.", 44, BRASS, "Italic");
  pill(s, "m-cta", 20, 490, 200, 44, "EXPLORE PORTFOLIO →", PAPER, INK);
  addText(s, "m-stats", 20, 600, "800+ weddings · 14 countries · 4.9★", 12, MUTED, "Medium", 350);
  addText(s, "m-wh", 20, 660, "Our real weddings", 36, INK, "Bold");
  var mob = [
    ["/work/anjana-bharat/cover.webp", "Anjana & Bharat", 3], ["/work/amrita-lalit/cover.webp", "Amrita & Lalit", 2],
    ["/work/sujata-vipin/cover.webp", "Sujata & Vipin", 3], ["/work/ganesh-minakshi/cover.webp", "Ganesh & Minakshi", 2]
  ];
  var my = 730;
  for (var i = 0; i < 4; i++) {
    var hh = mob[i][2] === 3 ? 467 : 233;
    await addPhoto(s, "m-card" + i, 20, my, 350, hh, BASE + mob[i][0], mob[i][1], 20);
    addText(s, "m-n" + i, 24, my + hh + 10, mob[i][1], 22, INK, "Italic");
    my += hh + 70;
  }
  addText(s, "m-foot", 20, my + 20, "Unwritten.", 64, INK, "Italic");
  my += 140;
  addRect(s, "m-footbg", 0, my, W, 120, INK, 0);
  s.resize(W, my + 120);
  return s;
}

async function main() {
  await loadFonts();
  var old = figma.currentPage.children.filter(function (n) { return n.name.indexOf("TUF ") === 0; });
  old.forEach(function (n) { n.remove(); });
  var x = 0, gap = 160;
  var makers = [screenHome, screenStory, screenFilms, screenPortfolio, screenContact, screenMobile];
  for (var i = 0; i < makers.length; i++) {
    var s = await makers[i](x);
    x += s.width + gap;
  }
  figma.closePlugin("6 TUF screens drawn — photos live from localhost, placeholders where offline.");
}
main().catch(function (e) { figma.closePlugin("Error: " + e.message); });
