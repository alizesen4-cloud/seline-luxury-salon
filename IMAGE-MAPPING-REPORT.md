# SELINE image-to-content audit

## Audit method

Every image currently present in `public/images/` was opened and visually reviewed in labeled contact sheets before the mappings below were assigned. The review covered all 58 local image files, including legacy files whose filenames were misleading. No external images were downloaded and no AI-generated replacements were used.

The approved visual identity, layout, hero video, routes, interactions, and responsive behavior were preserved. This audit changes only image selection, image captions, image alt text, and source quality where the visible subject or rendered sharpness required correction.

## Final visible mappings

| File | What the photograph actually depicts | Website use | Decision |
|---|---|---|---|
| `seline-hero-poster.webp` | Warm, dark salon interior with styling stations and mirrors | Homepage hero video poster | Use |
| `seline-salon-interior.webp` | Dark luxury salon interior with mirrors and styling chairs | Salon Experience visual | Use |
| `seline-hair-editorial.webp` | Woman with a finished long hairstyle in an editorial portrait | Homepage introduction | Use; sharper replacement for `hair-finished.webp` |
| `hair-artistry.webp` | Woman with a finished long hairstyle | Homepage Hair Artistry | Use; sharper replacement for `seline-hair-editorial.webp` |
| `service-hair-styling.webp` | Stylist blow-drying a client's hair | Hair Styling service | Use; sharper replacement for `styling-blowdry.webp` |
| `service-hair-colour.webp` | Finished dimensional hair colour with soft waves | Hair Colour service | Use; sharper replacement for `hair-colour-foil.webp` |
| `service-hair-treatment.webp` | Hair being washed and treated at a basin | Hair Treatments service | Use |
| `service-hair-spa.webp` | Client receiving a hair wash at a salon basin | Hair Spa service | Use; sharper replacement for `hair-wash.webp` |
| `service-manicure.webp` | Close manicure service on a client's hands | Nails & Manicure service | Use |
| `service-pedicure.webp` | Feet receiving a pedicure treatment with flowers | Pedicure service | Use |
| `service-makeup-beauty.webp` | Makeup artist applying lipstick to a client | Makeup & Beauty service | Use |
| `service-bridal-styling.webp` | Bride receiving makeup application in a white dress | Bridal Styling service | Use; sharper replacement for `bridal-preparation.webp` |
| `artist2.webp` | Fictional salon professional portrait in a product/display room | Amara Vale, fictional colour-focused artist | Use |
| `artist3.webp` | Fictional salon professional portrait in a bright salon | Noor Ellis, fictional shape/styling artist | Use |
| `artist1.webp` | Fictional makeup artist portrait holding a brush | Elio March, fictional beauty artist | Use |
| `salon-interior-bright.webp` | Bright salon interior with mirrors and styling stations | Homepage gallery: Light / Form | Use |
| `hair-artistry.webp` | Woman with a finished long hairstyle | Homepage gallery: The Finish | Use |
| `service-hair-colour.webp` | Finished dimensional hair colour with soft waves | Homepage gallery: Colour / Detail | Use |
| `makeup-editorial.webp` | Fictional salon professional portrait in a bright studio | Homepage gallery: The Artist | Use |
| `manicure-hands.webp` | Hands receiving a manicure treatment | Homepage gallery: Ritual / Detail | Use |
| `bridal-hero.webp` | Bride receiving a refined makeup application in warm salon light | Bridal hero | Use; sharper replacement for `bridal-portrait.webp` |
| `bridal-makeup-natural.webp` | Makeup artist applying natural-looking bridal makeup | Bridal Experience | Use; sharper replacement for `bridal-hero.webp` |
| `makeup-brush-closeup.webp` | Completed makeup portrait with a softly defined gaze | Soft luminous Bridal Makeup look | Use |
| `makeup-application-profile.webp` | Completed blonde makeup portrait with a polished eye and lip | Refined natural glam Bridal Makeup look | Use |
| `bridal-application.webp` | Makeup artist applying a defined red lip to a bridal client | Classic defined Bridal Makeup look | Use; accurately labeled as application |
| `bridal-preparation.webp` | Client receiving makeup preparation in a salon | Natural bridal preparation look | Use; accurately labeled as preparation |
| `bridal-makeup-close.webp` | Sculpted bridal updo viewed from above | Elegant updo Bridal Hair look | Use |
| `bridal-makeup-profile.webp` | Detailed bridal chignon/updo viewed from behind | Sculpted chignon Bridal Hair look | Use |
| `bridal-makeup-evening.webp` | Bridal bun with delicate floral hair detail | Botanical bun Bridal Hair look | Use |
| `bridal-hair-waves.webp` | Bride with long polished waves | Soft romantic waves Bridal Hair look | Use |
| `artist-hairstylist.webp` | Hairstylist working on a long hairstyle | Bridal gallery: The stylist | Use |
| `artist-makeup.webp` | Makeup artist applying makeup to a client | Bridal gallery: The artist | Use |
| `bridal-makeup-final.webp` | Black-and-white bride holding a bouquet | Bridal gallery: The bridal edit | Use |
| `seline-artist-portrait.webp` | Fictional salon artist standing in a dark salon | Bridal gallery: Light / form | Use |
| `service-bridal-styling.webp` | Bride receiving makeup application in a white dress | Bridal Styling service | Use; listed above |

## Reviewed but not used in the final mapping

| File | What the photograph actually depicts | Suitable category if needed | Decision |
|---|---|---|---|
| `artist-hairstylist.webp` | Hairstylist working on long hair | Hair styling or Bridal gallery | Used in Bridal gallery; listed above |
| `artist-makeup.webp` | Makeup artist applying makeup | Makeup artistry or Bridal gallery | Used in Bridal gallery; listed above |
| `beauty-portrait.webp` | Pedicure/foot treatment with flowers | Pedicure detail | Reject for portrait and beauty-gallery roles |
| `bridal-bun-detail.webp` | Foot-care/water treatment scene | Pedicure | Reject for Bridal hair |
| `bridal-bun.webp` | Hair colour foil application | Hair Colour | Reject for Bridal bun |
| `bridal-bw-portrait.webp` | Salon interior/styling room | Salon interior | Reject for Bridal portrait |
| `bridal-updo.webp` | Foot-care treatment with flowers | Pedicure | Reject for Bridal updo |
| `hair-basin.webp` | Client receiving a wash at a basin | Hair Spa | Reject for current mapping; valid alternate |
| `hair-colour-detail.webp` | Salon interior with mirrors and styling stations | Salon interior | Reject for Hair Colour; misleading filename |
| `hair-treatment-mask.webp` | Salon interior/wash-basin view | Salon interior | Reject for Hair Treatments; misleading filename |
| `hair-treatment-massage.webp` | Close beauty-treatment application near the eye/face | Beauty treatment | Reject for Hair Treatments |
| `hair-wash-treatment.webp` | Hair care product/treatment being applied | Hair Treatments | Reject for current mapping; valid alternate |
| `makeup-application.webp` | Smiling salon professional portrait | Artist portrait | Reject for Makeup service; misleading filename |
| `makeup-artist-portrait.webp` | Pedicure treatment scene | Pedicure | Reject for artist/makeup roles |
| `manicure-detail.webp` | Makeup application to a client in a white dress | Bridal makeup | Reject for Manicure; misleading filename |
| `manicure-studio.webp` | Black-and-white makeup application | Makeup artistry | Reject for Manicure |
| `nail-process.webp` | Nail filing/acrylic manicure process | Manicure | Reject for current mapping; valid alternate |
| `pedicure-feet.webp` | Bright salon interior with styling stations | Salon interior | Reject for Pedicure; misleading filename |
| `pedicure-lounge.webp` | Hair wash at a salon basin | Hair Spa | Reject for Pedicure; misleading filename |
| `pedicure-treatment.webp` | Dark salon wash basins | Salon interior | Reject for Pedicure; misleading filename |
| `salon-interior-dark.webp` | Makeup artist applying lipstick | Makeup artistry | Reject for salon interior; misleading filename |
| `salon-interior-wide.webp` | Makeup artist holding a palette | Makeup artistry | Reject for salon interior; misleading filename |
| `seline-beauty-detail.webp` | Blow-drying/styling long hair | Hair Styling | Reject for current mapping; valid alternate |
| `service-hair-spa.webp` | Hair washing at a basin | Hair Spa | Reject for current mapping; valid alternate |
| `service-hair-styling.webp` | Stylist blow-drying a client's hair | Hair Styling | Reject for current mapping; valid alternate |
| `service-manicure.webp` | Manicure treatment on hands | Nails & Manicure | Used in service mapping; listed above |
| `service-pedicure.webp` | Pedicure treatment on feet | Pedicure | Used in service mapping; listed above |
| `service-makeup-beauty.webp` | Makeup application | Makeup & Beauty | Used in service mapping; listed above |
| `service-bridal-styling.webp` | Bridal makeup application | Bridal styling/final enquiry | Used in final enquiry; listed above |
| `styling-blowdry.webp` | Blow-dry styling | Hair Styling | Used in service mapping; listed above |

## Remaining limitation

The archive does not contain four distinct, completed bridal makeup portraits that are also separate from the hero, gallery, and enquiry photographs. Two Bridal Makeup cards therefore use clearly relevant application/preparation photography, and their titles and alt text now describe the visible process rather than claiming a finished portrait. No unrelated salon, nail, pedicure, or hairstyle photograph is used in those slots.

All referenced paths exist locally, the homepage continues to use `/videos/seline-hero.mp4`, and no external image hotlinks are present.

## Quality replacement summary

Images replaced primarily for quality were `hair-finished.webp` → `seline-hair-editorial.webp` for the homepage introduction, `seline-hair-editorial.webp` → `hair-artistry.webp` for Hair Artistry, `styling-blowdry.webp` → `service-hair-styling.webp`, `hair-colour-foil.webp` → `service-hair-colour.webp`, `hair-wash.webp` → `service-hair-spa.webp`, `bridal-preparation.webp` → `service-bridal-styling.webp` for the homepage service row, `bridal-portrait.webp` → `bridal-hero.webp` for the Bridal hero, and `bridal-hero.webp` → `bridal-makeup-natural.webp` for Bridal Experience. These replacements retain the visible subject while using the sharper 1,280–1,920px alternatives available in the project collection.

No new images were sourced. Three bridal hair thumbnails and two small Bridal preparation/makeup images remain in the 600–612px range because no sharper distinct supplied alternatives depict the same subjects; they are used only in card-sized placements and were not upscaled.
