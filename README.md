# Zelig_Design

Zelig v2 interactive prototype, deployed as a mobile web demo.

**Live demo:** https://yh5050.github.io/Zelig_Design/

Open it on iPhone Safari. For a full-screen experience, choose Share → Add to Home Screen.

## What's here

- `public/prototype.html` — the final prototype from the Claude Design canvas ("Zelig v2"), translated to English: all interface text, sample conversations, profiles, the request parser (English cities, days and phrases) and English speech recognition. All animations and interactions are inside this file.
- `index.html`, `src/` — a thin mobile wrapper. It fits the 393 × 852 prototype to the screen, respects iOS safe areas, follows Safari's collapsing toolbars, and blocks page bounce and pinch zoom. On desktop it shows the prototype as a phone; on phones there is no frame or caption.
- `.github/workflows/deploy.yml` — builds with Vite and deploys to GitHub Pages on every push to `main`.

## Develop

```bash
npm install
npm run dev      # local preview
npm run build    # production build into dist/
```

To update the prototype, export the canvas artboard as HTML again and replace `public/prototype.html`.
