# Guhan S: Portfolio

A single-page portfolio built with **Astro + React + Tailwind v4**, with a 3D hero in **Three.js**, UI motion from **Motion**, and smooth scrolling from **Lenis**. It builds to plain static files, so any static host works.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
npm run preview    # serve the built site
```

Needs Node 22.23+ (see `.nvmrc`).

## Where things live

| Path | What it is |
|---|---|
| `src/pages/index.astro` | Page shell, meta/SEO tags, section order |
| `src/components/Hero.tsx` | Hero + microscope-lens effect |
| `src/components/Stoma3D.tsx` | The 3D stoma (Three.js) |
| `src/components/Work.tsx` | StomatalWorld case study |
| `src/components/Services.tsx` | Services cards |
| `src/components/Experience.tsx` | Timeline + testimonial |
| `src/components/Contact.tsx` | Contact + footer |
| `src/styles/global.css` | Colour tokens (`paper`, `ink`, `leaf`, `signal`) and fonts |

## Before going live: replace the placeholders

Search the code for `TODO`. Currently:

- [x] ~~Screenshot~~ done (`public/work/stomatalworld.jpg`)
- [x] ~~GitHub / LinkedIn URLs~~ done
- [ ] **Email**: switch to `hello@<your-domain>` after buying the domain (`Contact.tsx`)
- [x] ~~Elimai quote~~ approved by the CTO
- [ ] **Domain**: update the fallback in `astro.config.mjs` and the sitemap line in `public/robots.txt`
- [ ] **Social preview image**: add `public/og.png` (1200×630) and an `og:image` tag in `index.astro`
- [ ] **Contact form key** (so messages go straight to your inbox): get a free access key at web3forms.com (enter your email, they send the key), then in Cloudflare → your Worker → Settings → Build → Variables add `PUBLIC_WEB3FORMS_KEY` = the key, and trigger a rebuild. Until then the form falls back to opening the visitor's email app.
- [ ] Optional: headshot

## Deploy (when you're ready): GitHub → Cloudflare Pages

Nothing here has been pushed or deployed.

1. **GitHub**: create an empty repo (e.g. `portfolio`), then:
   ```bash
   git remote add origin git@github.com:<you>/portfolio.git
   git push -u origin main
   ```
2. **Cloudflare**: Workers & Pages → Create application → From Git repository → pick the repo.
   - Project name: `guhan-portfolio` (must match `name` in `wrangler.jsonc`)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy` (serves `dist/` as static assets via `wrangler.jsonc`)
   - Build variables: `NODE_VERSION=24`, and later `SITE_URL=https://<your-domain>`
3. **Domain**: buy it at Cloudflare Registrar (or Porkbun), then in the Pages project → Custom domains → add it. HTTPS is automatic.
4. **Email**: Cloudflare → Email Routing → forward `hello@<your-domain>` to your Gmail.

Every `git push` to `main` redeploys; other branches get preview URLs.

`public/_headers` sets security headers and long-term caching for built assets; Cloudflare reads it automatically.
