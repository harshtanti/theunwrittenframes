# Import the site into Figma (via html.to.design)

**Manifest:** `figma-import-manifest.json` — 16 screens (14 desktop + 2 mobile).

## Steps

1. **Keep the site running** (already live):
   ```bash
   npm run start   # http://localhost:3000
   ```
2. In Figma desktop → open your new page → **Plugins → Find more → install `html.to.design`**.
3. Open the plugin → paste one URL from the manifest, e.g. `http://localhost:3000/`.
4. Set the viewport size from the manifest (`desktop 1440×900` or `mobile 390×844`).
5. Click **Import** → the screen lands on your page as editable Figma layers.
6. Repeat for each `screens[]` entry (rename frames to match `name`).

## Tips

- Import **Home first** — it carries the shared styles (fonts: Fraunces / Manrope / JetBrains Mono, colors: paper `#F7F2E9`, ink `#1A1512`, brass `#B08D57`).
- Hover-preview videos import as their poster frame — expected, motion doesn't transfer.
- Lenis smooth-scroll and entrance animations don't transfer either; static frames only.
- If a page imports blank, hard-refresh the site tab once and retry (fonts/CDN).
- Alternative: deploy to Vercel and import from the public URL instead of localhost.
