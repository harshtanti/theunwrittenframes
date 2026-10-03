# Drive asset drop — swap guide

When your friend's Drive link arrives, download everything into THIS folder
(`public/drive/`). Keep names simple and lowercase:

```
public/drive/
  hero.jpg            → homepage Hero background
  manifesto-1.jpg · manifesto-2.jpg · manifesto-3.jpg
  <wedding-slug>-cover.jpg + <wedding-slug>-1.jpg · -2.jpg · -3.jpg
  film-<n>.jpg        → film thumbnails
  team-1.jpg · team-2.jpg · team-3.jpg
  og.jpg              → social share image (1200×630)
```

Then in `lib/data.ts` replace the Unsplash URL with the local path,
e.g. `image: "/drive/aisha-aranjodh-jaipur-cover.jpg"`.
Galleries are `gallery: [...]` per wedding — same swap.

Swap table (placeholder → drive file):

| Code location | Placeholder now | Drive file |
|---|---|---|
| `HERO_IMAGE` | Unsplash couple | `hero.jpg` |
| `MANIFESTO_IMAGES[0..2]` | 3 Unsplash | `manifesto-1..3.jpg` |
| `WEDDINGS[].image` | Unsplash cover | `<slug>-cover.jpg` |
| `WEDDINGS[].gallery` | 4 Unsplash each | `<slug>-1..3.jpg` + cover |
| `FILMS[].image` | Unsplash stills | `film-1..6.jpg` |
| `TESTIMONIALS` | studio-voice quotes | real couple quotes |
| `AWARDS` | placeholder rows | real press |
| `CONTACT` | hello@… / +91 98XXX | real email/phone |
| `Footer` | same contact | auto-updates via CONTACT |

No component changes needed — everything reads from `lib/data.ts` + `CONTACT`.
After swapping, run `npm run build` and confirm no remote Unsplash URLs remain:
`rg "images.unsplash.com" lib app components` should print nothing.
