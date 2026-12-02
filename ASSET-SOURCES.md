# SELINE supplied asset selection

The redesign uses only the supplied `IMAGES.zip` photography archive and supplied hero video package. The current `public/images` directory contains 58 local WebP photographs, including legacy files whose filenames do not reliably describe their visible contents. Every file was visually inspected in labeled contact sheets before the final mappings were corrected. No additional web search or AI image generation was used.

The complete filename-by-filename audit is documented in `IMAGE-MAPPING-REPORT.md`.

## Homepage mapping

The homepage hero poster is `seline-hero-poster.webp`, which visibly shows a warm salon interior and sits behind the supplied `/videos/seline-hero.mp4`. The Salon Experience visual is `seline-salon-interior.webp`, another actual dark salon interior. The Introduction uses the sharper `seline-hair-editorial.webp` finished-hairstyle portrait, while Hair Artistry uses the distinct `hair-artistry.webp` finished-hairstyle portrait.

The eight service rows now use photographs whose visible subjects match their headings, with sharper alternatives selected for the larger source dimensions: `service-hair-styling.webp` for Hair Styling, `service-hair-colour.webp` for Hair Colour, `service-hair-treatment.webp` for Hair Treatments, `service-hair-spa.webp` for Hair Spa, `service-manicure.webp` for Nails & Manicure, `service-pedicure.webp` for Pedicure, `service-makeup-beauty.webp` for Makeup & Beauty, and `service-bridal-styling.webp` for Bridal Styling.

The artist section retains the three supplied portraits: `artist2.webp` for Amara Vale / Creative Director · Colour, `artist3.webp` for Noor Ellis / Senior Stylist · Shape, and `artist1.webp` for Elio March / Beauty Artist · Finish. The profiles remain fictional portfolio content. The homepage gallery uses `salon-interior-bright.webp`, `hair-artistry.webp`, `service-hair-colour.webp`, `makeup-editorial.webp`, and `manicure-hands.webp`, all visually consistent with their captions.

## Bridal mapping

The Bridal hero uses the sharper `bridal-hero.webp`, which shows a bride in a finished bridal setting; the experience section uses the sharper `bridal-makeup-natural.webp`, which shows makeup preparation. The four makeup cards use `makeup-brush-closeup.webp`, `makeup-application-profile.webp`, `bridal-application.webp`, and `bridal-preparation.webp`. The last two are intentionally labeled as application/preparation imagery because the archive does not contain four distinct finished bridal makeup portraits without reusing hero or enquiry images.

The four hair cards use actual bridal hairstyle photographs: `bridal-makeup-close.webp` for an elegant updo, `bridal-makeup-profile.webp` for a sculpted chignon, `bridal-makeup-evening.webp` for a botanical bun, and `bridal-hair-waves.webp` for soft romantic waves. The gallery uses `artist-hairstylist.webp`, `artist-makeup.webp`, `bridal-preparation.webp`, `bridal-makeup-final.webp`, and `seline-artist-portrait.webp`. The final enquiry uses `service-bridal-styling.webp`, which visibly shows a bride receiving makeup application.

Misleading legacy filenames such as `salon-interior-dark.webp`, `salon-interior-wide.webp`, `pedicure-feet.webp`, `makeup-artist-portrait.webp`, `bridal-bun.webp`, and `bridal-updo.webp` are not used in roles suggested by their names. They remain documented as rejected or alternate candidates in `IMAGE-MAPPING-REPORT.md`.

## Quality and resolution notes

Large editorial placements now prefer the supplied/local variants with 1,280–1,920px source dimensions where those variants depict the same subject: `seline-hero-poster.webp`, `seline-salon-interior.webp`, `seline-hair-editorial.webp`, `hair-artistry.webp`, `service-hair-styling.webp`, `service-hair-colour.webp`, `service-hair-treatment.webp`, `service-hair-spa.webp`, `service-makeup-beauty.webp`, and `service-bridal-styling.webp`. The remaining 600–612px images are used in smaller service rows, cards, or gallery tiles where their rendered dimensions remain appropriate. The supplied archive contains no sharper distinct versions for three of the bridal hair thumbnails or two of the small bridal makeup preparation images; they are not upscaled.

## Hero video

`public/videos/seline-hero.mp4` is copied from the supplied `Untitled video (1).mp4` package. `ffprobe` confirmed 1920×1080 H.264 video with AAC audio, 30 fps, and a duration of approximately 10.1 seconds. The homepage continues to use it as the primary full-width visual with a local salon-interior poster fallback. Reduced-motion preferences hide the video and retain the poster.
