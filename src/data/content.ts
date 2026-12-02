export const imageUrls = {
  hero: '/images/seline-hero-poster.webp',
  interior: '/images/seline-salon-interior.webp',
  hair: '/images/seline-hair-editorial.webp',
  artist: '/images/artist1.webp',
  detail: '/images/hair-artistry.webp',
}

const serviceImages = {
  styling: '/images/service-hair-styling.webp',
  colour: '/images/service-hair-colour.webp',
  treatment: '/images/service-hair-treatment.webp',
  spa: '/images/service-hair-spa.webp',
  manicure: '/images/service-manicure.webp',
  pedicure: '/images/service-pedicure.webp',
  makeup: '/images/service-makeup-beauty.webp',
  bridal: '/images/service-bridal-styling.webp',
}

export const services = [
  { number: '01', title: 'Hair Styling', copy: 'Precision cuts, considered shapes and movement that feels entirely your own.', image: serviceImages.styling, href: '#contact' },
  { number: '02', title: 'Hair Colour', copy: 'Dimensional colour crafted to glow in every kind of light.', image: serviceImages.colour, href: '#contact' },
  { number: '03', title: 'Hair Treatments', copy: 'Restorative rituals for softness, strength and lasting shine.', image: serviceImages.treatment, href: '#contact' },
  { number: '04', title: 'Hair Spa', copy: 'A quiet reset for the scalp, the senses and the day ahead.', image: serviceImages.spa, href: '#contact' },
  { number: '05', title: 'Nails & Manicure', copy: 'Immaculate finishes with a modern, understated point of view.', image: serviceImages.manicure, href: '#contact' },
  { number: '06', title: 'Pedicure', copy: 'A considered beauty ritual from first touch to final polish.', image: serviceImages.pedicure, href: '#contact' },
  { number: '07', title: 'Makeup & Beauty', copy: 'Soft-focus artistry for evenings, milestones and everything between.', image: serviceImages.makeup, href: '#contact' },
  { number: '08', title: 'Bridal Styling', copy: 'An edit of hair and beauty, composed around your moment.', image: serviceImages.bridal, href: '/bridal-makeup' },
]

export const artists = [
  { name: 'Amara Vale', role: 'Creative Director · Colour', bio: 'A quiet maximalist with a signature for luminous, dimensional colour.', image: '/images/artist2.webp' },
  { name: 'Noor Ellis', role: 'Senior Stylist · Shape', bio: 'Known for architectural cuts that move with the person wearing them.', image: '/images/artist3.webp' },
  { name: 'Elio March', role: 'Beauty Artist · Finish', bio: 'A soft-focus eye and an instinct for the detail that makes a look yours.', image: '/images/artist1.webp' },
]

export const signatures = [
  { title: 'The SELINE Signature', copy: 'A complete hair ritual: consultation, cut, finish and a moment to exhale.', detail: 'From 190' },
  { title: 'The Hair Revival', copy: 'A restorative edit for hair that wants to feel new again.', detail: 'From 145' },
  { title: 'The Bridal Edit', copy: 'A considered rehearsal and wedding-day composition, made around you.', detail: 'By consultation' },
  { title: 'The Complete Beauty Experience', copy: 'Hair, hands and finish—an entire day, artfully composed.', detail: 'From 320' },
]

export const gallery = [
  { title: 'Light / Form', image: '/images/salon-interior-bright.webp', alt: 'Bright contemporary salon interior with styling stations' },
  { title: 'The Finish', image: '/images/hair-finished.webp', alt: 'Finished long hairstyle with polished movement' },
  { title: 'Colour / Detail', image: '/images/service-hair-colour.webp', alt: 'Finished dimensional hair colour with soft waves' },
  { title: 'The Artist', image: '/images/makeup-editorial.webp', alt: 'Fictional salon artist portrait in a bright studio' },
  { title: 'Ritual / Detail', image: '/images/manicure-hands.webp', alt: 'Refined manicure detail in warm light' },
]

export const bridalImages = {
  hero: '/images/bridal-hero.webp',
  experience: '/images/bridal-makeup-natural.webp',
  final: '/images/service-bridal-styling.webp',
  makeupOne: '/images/makeup-brush-closeup.webp',
  makeupTwo: '/images/makeup-application-profile.webp',
  makeupThree: '/images/bridal-application.webp',
  makeupFour: '/images/bridal-preparation.webp',
  hairOne: '/images/bridal-makeup-close.webp',
  hairTwo: '/images/bridal-makeup-profile.webp',
  hairThree: '/images/bridal-makeup-evening.webp',
  hairFour: '/images/bridal-hair-waves.webp',
  galleryOne: '/images/artist-hairstylist.webp',
  galleryTwo: '/images/artist-makeup.webp',
  galleryThree: '/images/bridal-preparation.webp',
  galleryFour: '/images/bridal-makeup-final.webp',
  galleryFive: '/images/seline-artist-portrait.webp',
}

export const bridalMakeup = [
  { title: 'Soft luminous', copy: 'A veil of light, sheer skin and a softly polished gaze.', image: bridalImages.makeupOne, alt: 'Soft luminous finished makeup portrait with a radiant complexion' },
  { title: 'Refined natural glam', copy: 'Defined where it matters, effortless everywhere else.', image: bridalImages.makeupTwo, alt: 'Refined natural makeup portrait with a softly defined eye' },
  { title: 'Classic defined', copy: 'A timeless silhouette composed with a quietly confident finish.', image: bridalImages.makeupThree, alt: 'Defined bridal makeup being applied with a polished red lip' },
  { title: 'Natural bridal preparation', copy: 'Sheer definition and a calm, considered finish as the look comes together.', image: bridalImages.makeupFour, alt: 'Natural bridal makeup application in warm editorial light' },
]

export const bridalHair = [
  { title: 'Elegant updo', image: bridalImages.hairOne, alt: 'Elegant bridal updo viewed from above with sculpted texture' },
  { title: 'Sculpted chignon', image: bridalImages.hairTwo, alt: 'Sculpted bridal chignon viewed from behind' },
  { title: 'Botanical bun', image: bridalImages.hairThree, alt: 'Bridal bun accented with delicate floral hair detail' },
  { title: 'Soft romantic waves', image: bridalImages.hairFour, alt: 'Bride with long soft waves and a polished editorial finish' },
]

export const bridalSteps = [
  { title: 'Initial consultation', copy: "Understanding your preferences, references and expectations for the day." },
  { title: 'Look planning', copy: 'Discussing makeup, hairstyle and the overall bridal aesthetic as one considered edit.' },
  { title: 'Trial appointment', copy: 'Refining the selected look before the event so every detail feels settled.' },
  { title: 'Final preparation', copy: 'Bringing the complete bridal look together for the special day.' },
]

export const bridalGallery = [
  { title: 'The stylist', image: bridalImages.galleryOne, alt: 'Hairstylist working on a long polished hairstyle' },
  { title: 'The artist', image: bridalImages.galleryTwo, alt: 'Makeup artist applying makeup to a client' },
  { title: 'The preparation', image: bridalImages.galleryThree, alt: 'Bridal makeup preparation in warm editorial light' },
  { title: 'The bridal edit', image: bridalImages.galleryFour, alt: 'Bride receiving makeup application in a white dress' },
  { title: 'Light / form', image: bridalImages.galleryFive, alt: 'Fictional salon artist portrait in a bright studio' },
]
