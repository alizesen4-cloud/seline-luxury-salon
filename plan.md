# SELINE — Warm Editorial Redesign Plan

## Scope

Evolve the existing React/Vite/TypeScript SELINE website rather than rebuilding it. Preserve the homepage functionality, the standalone `/bridal-makeup` route, Framer Motion interactions, local asset strategy, accessible booking demonstration, route manifest, and responsive structure while replacing the previous Noir-heavy presentation with the approved warm ivory, espresso, walnut, taupe, champagne-bronze, and soft-charcoal identity.

## Implementation approach

The existing data-driven sections in `src/App.tsx`, `src/pages/BridalMakeup.tsx`, and `src/data/content.ts` remain the content and interaction backbone. The supplied `IMAGES.zip` is inspected visually, then only relevant candidates are renamed, converted to optimized local WebP files, and copied into `public/images`. The supplied `Untitled video (1).mp4` is inspected with `ffprobe` and representative frames, then replaces `public/videos/seline-hero.mp4` while retaining poster-first, muted, autoplay, loop, and `playsInline` behavior.

The main redesign is implemented in the existing global style system: warmer tokens, more prominent ivory editorial fields, dark walnut experience bands, refined serif/sans contrast, larger whitespace, lighter rules, restrained animation, and image-led compositions. Existing homepage sections and Bridal sections retain their semantic IDs, links, lightbox, appointment panel, alt text, lazy loading, and reduced-motion support. No external image hotlinks, new dependencies, AI-generated replacements, or backend booking behavior are introduced.

## Design direction

Three low-probability directions were considered:

1. **Warm Editorial Salon** — 0.08. An ivory-and-walnut magazine spread with cinematic beauty imagery and quiet material contrast.
2. **Material Atelier** — 0.06. A tactile salon identity centered on stone, wood, linen, and structured typography.
3. **Romantic Beauty Journal** — 0.07. A softer editorial system with luminous portraits, delicate rules, and a warmer bridal cadence.

### Chosen movement: Warm Editorial Salon

**Core principles:** daylight and depth; art-directed restraint; material warmth; purposeful image variety.

**Color philosophy:** warm ivory is the visual breathing space; espresso and walnut create intimacy without making every section black; taupe supports reading; champagne bronze marks navigation, rules, and calls to action; soft charcoal keeps contrast gentle.

**Layout paradigm:** a magazine-like scroll alternating full-bleed video, ivory editorial spreads, walnut salon scenes, staggered service rows, portrait-led artists, and a composed gallery. The existing asymmetric structure is retained and made lighter rather than replaced by generic cards.

**Signature elements:** fine bronze hairlines; tracked uppercase editorial labels; large serif headlines with italic emphasis; framed image crops with material captions.

**Interaction philosophy:** interactions should feel like moving through a private salon: calm reveals, responsive image crops, clear links, and no spectacle.

**Animation:** preserve single-entry viewport reveals, subtle hover crops, menu/lightbox transitions, and hero video enhancement. Respect `prefers-reduced-motion` by disabling nonessential transitions and hiding video only as an accessibility fallback.

**Typography system:** elegant serif display headlines paired with a refined modern sans for navigation, body copy, controls, and labels. Use generous leading and clamp-based sizes.

**Brand essence:** SELINE is an established, fashion-led hair and beauty salon for clients who value personal expression and considered craft. Personality: poised, artful, assured.

**Brand voice:** concise, sensory, and quietly confident. Example lines: “Where beauty becomes an expression.” / “Made to be felt.”

**Wordmark & logo:** retain the custom-feeling SELINE wordmark with a small bronze hairline mark.

**Signature brand color:** muted champagne bronze `#B9A486`.

## Project structure

```text
seline/
├── public/images/       # selected supplied photography, optimized WebP assets
├── public/videos/       # supplied 1920×1080 hero MP4
├── public/manus-routes.json
├── src/App.tsx          # homepage sections, navigation, booking modal, lightbox
├── src/pages/BridalMakeup.tsx
├── src/data/content.ts  # service, artist, gallery, bridal mappings
├── src/styles/global.css
├── app.config.ts
└── README.md
```

## Handoff workflow

1. Inspect the supplied project archive, image archive, and hero video.
2. Install dependencies and enable host-managed TypeScript diagnostics.
3. Copy only the selected supplied assets into descriptive local paths.
4. Update data mappings, visual tokens, section styling, README, and redesign checklist.
5. Start the declared preview service, validate HTTP routes and local assets, and inspect desktop/tablet/mobile renders.
6. Run `npm run build`, rebuild `SELINE-LUXURY-REDESIGN.zip` excluding dependencies, Git metadata, caches, and build artifacts, then commit and push to `origin/main`.

## Scope boundary

The appointment panel and mailto enquiry remain demonstration-only. No availability, payment, customer-data storage, or fake booking confirmation is added. The supplied video and supplied photography are the only new visual sources for this redesign.
