# SELINE — The Art of Hair & Beauty

SELINE is a cinematic, responsive luxury salon website built with React, Vite, TypeScript, Framer Motion, and Lucide icons. This is a fictional portfolio demonstration for an exclusive hair and beauty salon.

## Run locally

Open this folder in VS Code, then run:

```bash
npm install
npm run dev
```

The development server listens on port 3000. For a production check, run `npm run build` and then `npm run preview`.

## Routes

- `/` — the warm editorial SELINE salon homepage.
- `/bridal-makeup` — the standalone Bridal Makeup & Styling page with bridal looks, hair artistry, process, gallery, and enquiry CTA.

The route manifest is maintained at `public/manus-routes.json` for direct preview and deployment discovery.

## Design and content

The redesign evolves the existing Noir Couture Editorial structure into the approved Warm Editorial Salon direction. Warm ivory provides the main breathing space, balanced by deep espresso, dark walnut, warm taupe, muted champagne bronze, and soft charcoal. Serif display type is paired with modern sans-serif interface copy. The original navigation, appointment demonstration, gallery lightbox, section IDs, responsive layout, reduced-motion handling, and standalone Bridal route are preserved.

Homepage and Bridal content is data-driven in `src/data/content.ts`. Every photograph currently in `public/images` was visually inspected because several legacy filenames were misleading; mappings were corrected so visible subjects match their headings, service titles, captions, and alt text. The full filename-by-filename retain/reject inventory is documented in `IMAGE-MAPPING-REPORT.md`, with section mapping notes in `ASSET-SOURCES.md`.

Large editorial and service placements use the sharpest suitable local variants available, generally 1,280–1,920px on the longer dimension. Smaller 600–612px supplied photographs remain only in card-sized placements where their rendered dimensions are appropriate. No image was AI-generated or artificially upscaled; the report records the few archive categories without sharper distinct alternatives.

## Hero video

The supplied `Untitled video (1).mp4` is installed as `public/videos/seline-hero.mp4`. It is a 1920×1080, approximately 10-second H.264/AAC video. The homepage uses it as the primary full-width visual with muted autoplay, loop, `playsInline`, and a local photography poster fallback. Reduced-motion preferences hide the video and retain the poster for a calmer experience.

## Demonstration behavior

The appointment panel, gallery lightbox, fictional artist profiles, contact details, pricing, and opening hours are portfolio demonstration content. No customer details are submitted, no calendar or payment integration exists, and no booking confirmation is created. The Bridal enquiry CTA opens a demonstration email link only.

## Deploy

The project is compatible with GitHub and Vercel. Push the project to a repository, import it into Vercel, use `npm run build` as the build command, and use `dist` as the output directory. No environment variables are required.

## Structure

- `src/App.tsx` — homepage sections, route-aware navigation, hero video, booking panel, and gallery lightbox.
- `src/pages/BridalMakeup.tsx` — standalone Bridal Makeup & Styling page.
- `src/data/content.ts` — services, artists, signature experiences, gallery, and Bridal mappings.
- `src/styles/global.css` — warm editorial design system, responsive behavior, and Bridal styles.
- `public/manus-routes.json` — managed route manifest.
- `public/images` and `public/videos` — selected local photography and supplied hero video.

Fictional names, contact details, opening hours, packages, and artist profiles are clearly identified as demonstration content.
