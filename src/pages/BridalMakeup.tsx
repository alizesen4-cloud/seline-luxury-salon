import { useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Instagram } from 'lucide-react'
import { bridalGallery, bridalHair, bridalMakeup, bridalImages, bridalSteps } from '../data/content'

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

const revealProps = (reducedMotion: boolean | null, amount?: number) => ({
  variants: reveal,
  initial: reducedMotion ? false : 'hidden',
  whileInView: reducedMotion ? undefined : 'visible',
  viewport: { once: true, ...(amount === undefined ? {} : { amount }) },
})

function BridalMakeup() {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    document.title = 'SELINE Bridal Makeup & Styling | The Art of Bridal Beauty'
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', 'Thoughtfully composed bridal makeup and hairstyling by SELINE, created around your individuality and the moments that matter most.')
  }, [])

  return (
    <div className="bridal-page" id="top">
      <header className="bridal-header">
        <a className="wordmark" href="/"><span>SELINE</span><i aria-hidden="true" /></a>
        <nav aria-label="Bridal page navigation"><a href="/">Salon home</a><a href="#experience">The experience</a><a href="#looks">The looks</a><a href="#process">The process</a><a className="button button--outline button--small" href="#enquire">Enquire <ArrowUpRight size={14} /></a></nav>
      </header>

      <main>
        <section className="bridal-hero" aria-labelledby="bridal-title">
          <img src={bridalImages.hero} alt="Bride receiving a refined makeup application in warm salon light" />
          <div className="bridal-hero__veil" />
          <div className="bridal-hero__meta"><span>SELINE / Bridal Makeup & Styling</span><span>01 / 07</span></div>
          <div className="bridal-hero__content"><p className="eyebrow eyebrow--light">Bridal makeup & styling</p><h1 id="bridal-title">The Art of<br /><em>Bridal Beauty.</em></h1><p>Thoughtfully composed makeup and hairstyling, created around your individuality and the moments that matter most.</p><a className="button button--ivory" href="#enquire">Enquire about your bridal look <ArrowUpRight size={15} /></a></div>
          <a className="scroll-cue" href="#experience"><span>Enter the edit</span><ArrowDown size={17} /></a>
        </section>

        <section className="bridal-experience section-light" id="experience"><div className="bridal-number">02</div><motion.div className="bridal-experience__copy" {...revealProps(reducedMotion)}><p className="eyebrow">The bridal experience</p><h2>A look that begins<br /><em>with you.</em></h2><p>Every bridal look is composed around the person wearing it. We consider your personality, your outfit and overall aesthetic, your preferred makeup style, your hairstyle preferences, and the setting in which the day will unfold.</p><a className="text-button" href="#process">Discover the process <ArrowUpRight size={15} /></a></motion.div><motion.div className="bridal-experience__image image-frame" {...revealProps(reducedMotion)}><img src={bridalImages.experience} alt="Bridal beauty preparation in a warm editorial setting" loading="lazy" /><span className="image-caption">02 / Around you</span></motion.div></section>

        <section className="bridal-looks section-dark" id="looks"><div className="section-heading section-heading--light"><div><p className="eyebrow eyebrow--light">03 / Bridal makeup</p><h2>Makeup in<br /><em>four moods.</em></h2></div><p>From soft luminosity to a more defined evening finish, each look is a study in balance, texture and the way you want to feel.</p></div><div className="bridal-look-grid">{bridalMakeup.map((look, index) => <motion.article key={look.title} {...revealProps(reducedMotion, 0.2)}><div className="bridal-look-grid__image"><img src={look.image} alt={look.alt} loading="lazy" /><span>0{index + 1}</span></div><p className="eyebrow eyebrow--light">Bridal makeup</p><h3>{look.title}</h3><p>{look.copy}</p></motion.article>)}</div></section>

        <section className="bridal-hair section-cream" id="hair-artistry"><div className="section-heading"><div><p className="eyebrow">04 / Bridal hair artistry</p><h2>Shape, texture,<br /><em>movement.</em></h2></div><p>Bridal hair that holds its poise while still feeling like you—considered from every angle, made for the way you move through the day.</p></div><div className="bridal-hair-grid">{bridalHair.map((look, index) => <article key={look.title} className={`bridal-hair-card bridal-hair-card--${index + 1}`}><img src={look.image} alt={look.alt} loading="lazy" /><div><span>0{index + 1}</span><h3>{look.title}</h3></div></article>)}</div></section>

        <section className="bridal-process section-light" id="process"><div className="bridal-process__heading"><p className="eyebrow">05 / The bridal process</p><h2>A calm, considered<br /><em>way forward.</em></h2></div><div className="bridal-steps">{bridalSteps.map((step, index) => <article key={step.title}><span>0{index + 1}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div></article>)}</div></section>

        <section className="bridal-gallery section-dark" id="gallery"><div className="section-heading section-heading--light"><div><p className="eyebrow eyebrow--light">06 / Bridal gallery</p><h2>The edit,<br /><em>in detail.</em></h2></div><p>A visual study of bridal beauty: skin, shape, finish and the quiet gestures that make a look feel complete.</p></div><div className="bridal-gallery-grid">{bridalGallery.map((item, index) => <figure className={`bridal-gallery-tile bridal-gallery-tile--${index + 1}`} key={item.title}><img src={item.image} alt={item.alt} loading="lazy" /><figcaption>{item.title}</figcaption></figure>)}</div></section>

        <section className="bridal-enquire" id="enquire"><img src={bridalImages.final} alt="Bride receiving a refined makeup application in warm salon light" loading="lazy" /><div className="invitation__veil" /><div className="bridal-enquire__content"><p className="eyebrow eyebrow--light">07 / Final enquiry</p><h2>Your day.<br />Your signature<br /><em>look.</em></h2><p>Begin the conversation about your bridal beauty experience with SELINE.</p><a className="button button--ivory" href="mailto:bridal@seline.example?subject=Bridal%20enquiry">Enquire about bridal services <ArrowUpRight size={15} /></a><small>Demonstration contact · no reservation is created.</small></div></section>
      </main>

      <footer className="footer section-dark bridal-footer"><div className="footer__top"><a className="wordmark wordmark--compact" href="/"><span>SELINE</span><i aria-hidden="true" /></a><p>THE ART OF HAIR<br />& BEAUTY</p><div className="footer__contact"><span>14 Mercer Street</span><span>London, W1D 6AP</span><a href="mailto:bridal@seline.example">bridal@seline.example</a></div><div className="footer__hours"><span>Bridal enquiries / By appointment</span><span>Demonstration information</span></div></div><div className="footer__bottom"><span>© 2026 SELINE / Bridal Makeup & Styling</span><div><a href="/">Salon home</a><a href="#top">Back to top</a><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="SELINE on Instagram"><Instagram size={16} /></a></div></div></footer>
    </div>
  )
}

export default BridalMakeup
