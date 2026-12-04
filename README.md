# Easy Does IT website

Astro static site for Easy Does IT (part of Easy Does Co.): in-home and phone & internet computer help for residents of The Villages, Florida.

Plain Astro components and native CSS. No React, no Tailwind. One small TypeScript file for the menu, booking pop-up and scroll reveals.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
npm run preview    # serve the built site
```

Requires Node 20 or newer.

## Put it on GitHub

```bash
cd easy-does-it-site
git init
git add .
git commit -m "Easy Does IT homepage"
git branch -M main
git remote add origin git@github.com:YOUR-GITHUB-USER/easy-does-it-site.git
git push -u origin main
```

## Deploy on DigitalOcean App Platform

**Option A: in the dashboard**

1. Apps → Create App → GitHub → choose `easy-does-it-site`, branch `main`, autodeploy on.
2. DigitalOcean detects a static site. Set:
   - Build command: `npm ci && npm run build`
   - Output directory: `dist`
   - Environment variable (build time): `SITE_URL=https://easydoesitfast.com`
   - Custom error page: `404.html`
3. Add your domain under Settings → Domains.

**Option B: from the spec file**

Edit `.do/app.yaml` (your GitHub user and domain), then:

```bash
doctl apps create --spec .do/app.yaml
```

## Where to change things

| What | File |
| --- | --- |
| Phone, email, hours, owner name, prices, service lists | `src/data/site.ts` |
| FAQ questions and answers (also feeds the FAQ structured data) | `src/data/faqs.ts` |
| Testimonials (section stays hidden until you add one) | `src/data/testimonials.ts` |
| Business and FAQ structured data (schema.org) | `src/data/schema.ts` |
| Colours, fonts, sizes | `src/styles/tokens.css` |
| Booking form | `src/components/BookingDialog.astro` (look for `BOOKING FORM`) |
| Analytics (GA4, Google Ads) | `src/layouts/BaseLayout.astro` (look for `Analytics`) |
| Logo | `src/components/Logo.astro` |
| Images | `src/assets/images/` (Astro converts them to AVIF/WebP at build) |

**Phone number:** set `phone` and `phoneE164` in `src/data/site.ts`. Every Call button, the footer and the structured data switch on automatically.

## Before launch

- [ ] Replace the logo text with outlined paths (Illustrator: Type → Create Outlines), see `Logo.astro`.
- [ ] Phone number, owner name and booking form.
- [ ] Privacy and Terms pages (`/privacy`, `/terms` are linked in the footer).
- [ ] Analytics and Google Ads conversion tag; fire a conversion on form submit and on `tel:` clicks.
- [ ] Final artwork for the front-door scene, then real testimonials.
- [ ] Google Business Profile, then add its URL to `sameAs` in `src/data/site.ts`.
- [ ] Check with Lighthouse and an accessibility checker (axe), and on a real phone.

## Accessibility notes

- Body text is at least 18 px, nothing smaller than 16 px; buttons are 52 px tall.
- Every control is a real link or button with a visible yellow and navy focus ring.
- The FAQ uses `<details>`, so it works without JavaScript and every answer is in the HTML.
- The booking pop-up is a native `<dialog>` (keyboard trapping and Esc to close built in).
- Scroll reveals switch off when the visitor's device asks for reduced motion.
