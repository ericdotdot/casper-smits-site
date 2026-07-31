# Casper Smits — Business Engineer

A single-page personal site. Next.js (App Router) + TypeScript + Tailwind CSS v4.
All content lives in one file: `data/profile.ts`.

---

## Run it locally

```bash
npm install
npm run dev          # http://localhost:3000
```

```bash
npm run build        # production build
npm start            # serve the production build
npm run lint         # ESLint
npx tsc --noEmit     # type check
```

Node 20 or newer.

---

## Where things are

```
app/
  layout.tsx           fonts, metadata, Person structured data
  page.tsx             section order for the single page
  globals.css          design tokens, base styles, motion
  privacy/page.tsx     privacy note (linked from the footer)
  sitemap.ts           /sitemap.xml
  robots.ts            /robots.txt
  icon.tsx             favicon, generated at build time
  opengraph-image.tsx  1200x630 share card, generated at build time
components/            one component per section, plus small shared pieces
data/
  profile.ts           <- ALL CONTENT. This is the file to edit.
  profile.sample.ts    invented content, used once to preview the design.
                       Imported by nothing. Not for publication.
  images.ts            static image imports
public/images/         photographs
```

Nothing is written twice. Change a name, a heading or a list item in
`data/profile.ts` and every place it appears updates.

---

## Deploying to Vercel

The repository root is the app root, so nothing needs configuring.

### Through the dashboard

1. In Vercel, **Add New -> Project** and pick this repository.
2. Framework preset: **Next.js** (detected automatically). Leave the build
   command, output directory, install command and root directory as detected.
3. **Deploy.** No environment variables are needed — the site has no backend.

### From the terminal

```bash
npm i -g vercel
vercel            # preview deployment
vercel --prod     # production
```

### After the first deploy

1. Add the domain under **Project -> Settings -> Domains**.
2. Set the real address in `data/profile.ts` -> `site.url`. It drives the
   canonical URL, the Open Graph tags, `sitemap.xml` and `robots.txt`, so
   leaving the placeholder domain there will produce wrong metadata.
3. Redeploy.

---

## Accessibility and performance notes

- Semantic landmarks, one `h1`, ordered heading levels, a skip link.
- Visible focus ring on every interactive element; hit areas of at least 44px.
- Every animation is switched off under `prefers-reduced-motion`, and the page
  is fully readable with JavaScript disabled.
- No colour-only signals: the interests cross-references are written out in
  text, and placeholders are marked for screen readers as well as visually.
- Fonts are self-hosted by `next/font` — no request goes to Google.
- Photographs are served through `next/image` (AVIF/WebP, sized per breakpoint,
  blur placeholder) so there is no layout shift.
- No analytics, no cookies, no third-party scripts.

---

## The other documents

| File | What it is for |
| --- | --- |
| `CONTENT-GUIDE.md` | How to edit the site, section by section |
| `MISSING-INFORMATION.md` | The checklist of facts Casper still has to supply |
| `IMAGE-BRIEF.md` | Photograph credits, what to shoot, and prompts if images are generated |
