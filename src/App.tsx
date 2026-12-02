import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Instagram, Menu, X } from 'lucide-react'
import { artists, gallery, imageUrls, services, signatures } from './data/content'
import BridalMakeup from './pages/BridalMakeup'

type ImageItem = { title: string; image: string; alt: string }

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

function Wordmark({ compact = false }: { compact?: boolean }) {
  return <a className={`wordmark ${compact ? 'wordmark--compact' : ''}`} href="#top" aria-label="SELINE home"><span>SELINE</span><i aria-hidden="true" /></a>
}

function App() {
  if (window.location.pathname === '/bridal-makeup') return <BridalMakeup />

  const [menuOpen, setMenuOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [lightbox, setLightbox] = useState<ImageItem | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const reducedMotion = useReducedMotion()
  const lastFocusedElement = useRef<HTMLElement | null>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const bookingCloseRef = useRef<HTMLButtonElement>(null)
  const lightboxCloseRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen || bookingOpen || lightbox ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen, bookingOpen, lightbox])

  const rememberFocus = (element?: HTMLElement | null) => {
    lastFocusedElement.current = element ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null)
  }
  const openBooking = () => { rememberFocus(); setMenuOpen(false); setBookingOpen(true) }
  const openLightbox = (item: ImageItem, trigger: HTMLElement) => { rememberFocus(trigger); setLightbox(item) }
  const closeOverlays = () => { setBookingOpen(false); setLightbox(null) }

  useEffect(() => {
    if (!bookingOpen && !lightbox) {
      if (lastFocusedElement.current?.isConnected) lastFocusedElement.current.focus()
      lastFocusedElement.current = null
      return
    }

    const focusTarget = bookingOpen ? bookingCloseRef : lightboxCloseRef
    const frame = window.requestAnimationFrame(() => focusTarget.current?.focus())
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeOverlays()
        return
      }
      if (event.key !== 'Tab') return

      const dialog = overlayRef.current?.querySelector<HTMLElement>('[role="dialog"]')
      if (!dialog) return
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      if (!focusable.length) {
        event.preventDefault()
        dialog.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [bookingOpen, lightbox])

  return (
    <div className="site-shell" id="top">
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <Wordmark />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {['Home', 'The Salon', 'Services', 'Our Artists', 'Gallery', 'Contact'].map((item) => <a key={item} href={item === 'Home' ? '#top' : `#${item.toLowerCase().replace(' ', '-')}`}>{item}</a>)}
          <a href="/bridal-makeup">Bridal</a>
        </nav>
        <div className="header-actions">
          <button className="button button--outline button--small desktop-book" onClick={openBooking}>Book appointment <ArrowUpRight size={14} /></button>
          <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </header>

      <AnimatePresence initial={false}>
        {menuOpen && <motion.div className="mobile-menu" initial={reducedMotion ? false : { opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0, transition: { duration: reducedMotion ? 0 : 0.25 } }} exit={reducedMotion ? undefined : { opacity: 0, y: -20 }}><div className="mobile-menu__inner"><p className="eyebrow">SELINE / Navigation</p>{['Home', 'The Salon', 'Services', 'Our Artists', 'Gallery', 'Contact'].map((item, index) => <a key={item} href={item === 'Home' ? '#top' : `#${item.toLowerCase().replace(' ', '-')}`} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{item}<ArrowUpRight size={16} /></a>)}<a href="/bridal-makeup" onClick={() => setMenuOpen(false)}><span>07</span>Bridal<ArrowUpRight size={16} /></a><button className="button button--bronze" onClick={openBooking}>Book an appointment <ArrowUpRight size={15} /></button></div></motion.div>}
      </AnimatePresence>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <img className="hero__poster" src={imageUrls.hero} alt="Warm cinematic SELINE salon interior" />
          <video className="hero__video" autoPlay muted loop playsInline poster={imageUrls.hero} aria-label="Cinematic SELINE salon atmosphere video"><source src="/videos/seline-hero.mp4" type="video/mp4" /></video>
          <div className="hero__veil" />
          <div className="hero__meta"><span>Private salon / London</span><span>Est. 2026</span></div>
          <div className="hero__content"><p className="eyebrow eyebrow--light">The art of hair & beauty</p><h1 id="hero-title">Beauty<br /><em>is an art.</em></h1><p className="hero__copy">Discover a world of exceptional hair, beauty and personal expression.</p><div className="hero__actions"><button className="button button--ivory" onClick={() => document.querySelector('#the-salon')?.scrollIntoView({ behavior: 'smooth' })}>Explore SELINE <ArrowDown size={15} /></button><button className="text-button text-button--light" onClick={openBooking}>Book an appointment <ArrowUpRight size={15} /></button></div></div>
          <a className="scroll-cue" href="#the-salon"><span>Scroll to enter</span><ArrowDown size={17} /></a>
        </section>

        <section className="intro section-light" id="the-salon">
          <div className="intro__label"><span className="eyebrow">01 / The salon</span><span className="rule" /></div>
          <motion.div className="intro__content" {...revealProps(reducedMotion, 0.35)}><p className="eyebrow">A private world of beauty</p><h2>Where beauty becomes <em>an expression.</em></h2><p className="intro__copy">SELINE is a place for considered transformation. A salon shaped by light, material and the belief that your beauty should feel like your own—only more so.</p><a className="text-button" href="#experience">Discover the experience <ArrowUpRight size={15} /></a></motion.div>
          <motion.div className="intro__image image-frame" {...revealProps(reducedMotion, 0.35)}><img src={imageUrls.hair} alt="Editorial portrait of glossy brunette hair" loading="lazy" /><span className="image-caption">01 / The finish</span></motion.div>
          <div className="intro__aside"><span>Hair / Beauty / Ritual</span><span>51°30′ N</span></div>
        </section>

        <section className="experience section-dark" id="experience">
          <div className="section-heading section-heading--light"><div><p className="eyebrow eyebrow--light">02 / The experience</p><h2>Enter a world<br /><em>composed around you.</em></h2></div><p>Every detail has been chosen to make space for you: the quiet before a first cut, the warmth of a towel, the exact way light catches a new colour.</p></div>
          <motion.div className="experience__visual" {...revealProps(reducedMotion)}><img src={imageUrls.interior} alt="Sculptural mirrors and warm lighting inside the SELINE salon" loading="lazy" /><div className="experience__stamp"><span>SELINE</span><small>The art of arrival</small></div></motion.div>
          <div className="experience__footer"><span>Deep espresso / warm charcoal / champagne brass</span><span>Designed for the ritual</span></div>
        </section>

        <section className="services section-cream" id="services">
          <div className="section-heading"><div><p className="eyebrow">03 / Our services</p><h2>Made to be <em>felt.</em></h2></div><p>From a precise shape to a complete beauty edit, our services are designed with an editorial eye and a personal touch.</p></div>
          <div className="services-list">{services.map((service) => <article className="service-row" key={service.number}><span className="service-row__number">{service.number}</span><h3>{service.title}</h3><p>{service.copy}</p><div className="service-row__image"><img src={service.image} alt={`${service.title} at SELINE`} loading="lazy" /></div><a href={service.href} aria-label={`Explore ${service.title}`}><ArrowUpRight size={18} /></a></article>)}</div>
        </section>

        <section className="artists section-dark" id="our-artists">
          <div className="section-heading section-heading--light"><div><p className="eyebrow eyebrow--light">04 / Our artists</p><h2>The hands<br /><em>behind the art.</em></h2></div><p>Meet the fictional artists of the SELINE portfolio—each with a distinct point of view, a gentle confidence, and an instinct for the detail.</p></div>
          <div className="artists-grid">{artists.map((artist, index) => <motion.article className={`artist-card artist-card--${index + 1}`} key={artist.name} {...revealProps(reducedMotion, 0.25)}><div className="artist-card__image"><img src={artist.image} alt={`Fictional portfolio portrait of ${artist.name}`} loading="lazy" /></div><div className="artist-card__info"><p className="eyebrow eyebrow--light">{artist.role}</p><h3>{artist.name}</h3><p>{artist.bio}</p></div></motion.article>)}</div>
          <p className="disclaimer">Fictional portfolio demonstration content. Names and profiles are illustrative.</p>
        </section>

        <section className="art-section section-light" id="art-of-hair">
          <div className="art-section__image image-frame"><img src={imageUrls.detail} alt="Finished long hairstyle in an editorial portrait" loading="lazy" /><span className="image-caption">05 / The art of hair</span></div>
          <div className="art-section__content"><p className="eyebrow">05 / The art of hair</p><h2>Hair with a <em>point of view.</em></h2><p>Gloss, movement, shape. We work with what makes you unmistakably you, then refine it until it feels effortless.</p><div className="quote">“The most beautiful finish is the one that feels like it was always there.”</div><a className="text-button" href="#services">Explore the services <ArrowUpRight size={15} /></a></div>
        </section>

        <section className="signatures section-cream" id="signature-experiences">
          <div className="section-heading"><div><p className="eyebrow">06 / Signature experiences</p><h2>Curated for<br /><em>your moment.</em></h2></div><p>Our signature edits bring the full SELINE point of view together in experiences that linger long after you leave.</p></div>
          <div className="signature-list">{signatures.map((signature, index) => <article className="signature-row" key={signature.title}><span>0{index + 1}</span><div><h3>{signature.title}</h3><p>{signature.copy}</p></div><strong>{signature.detail}</strong><button aria-label={`Book ${signature.title}`} onClick={openBooking}><ArrowUpRight size={18} /></button></article>)}</div>
          <p className="disclaimer">Fictional illustrative packages for portfolio demonstration.</p>
        </section>

        <section className="gallery section-dark" id="gallery">
          <div className="section-heading section-heading--light"><div><p className="eyebrow eyebrow--light">07 / The gallery</p><h2>Light, form,<br /><em>feeling.</em></h2></div><p>A glimpse into the spaces, gestures and finishes that make a SELINE visit feel like a world apart.</p></div>
          <div className="gallery-grid">{gallery.map((item, index) => <button className={`gallery-tile gallery-tile--${index + 1}`} key={item.title} onClick={(event) => openLightbox(item, event.currentTarget)}><img src={item.image} alt={item.alt} loading="lazy" /><span>{item.title}<ArrowUpRight size={15} /></span></button>)}</div>
        </section>

        <section className="invitation" id="contact"><img src={imageUrls.hero} alt="Warm SELINE salon atmosphere" loading="lazy" /><div className="invitation__veil" /><div className="invitation__content"><p className="eyebrow eyebrow--light">08 / Your invitation</p><h2>Your moment.<br />Your beauty.<br /><em>Your SELINE.</em></h2><button className="button button--ivory" onClick={openBooking}>Book your appointment <ArrowUpRight size={15} /></button></div></section>
      </main>

      <footer className="footer section-dark"><div className="footer__top"><Wordmark compact /><p>THE ART OF HAIR<br />& BEAUTY</p><div className="footer__contact"><span>14 Mercer Street</span><span>London, W1D 6AP</span><a href="mailto:hello@seline.example">hello@seline.example</a></div><div className="footer__hours"><span>Tue — Sat / 09:00 — 19:00</span><span>Sun / By appointment</span></div><button className="button button--bronze" onClick={openBooking}>Book an appointment <ArrowUpRight size={15} /></button></div><div className="footer__bottom"><span>© 2026 SELINE / Demonstration information</span><div><a href="#top">Privacy</a><a href="#top">Legal</a><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="SELINE on Instagram"><Instagram size={16} /></a></div></div></footer>

      <AnimatePresence initial={false}>
        {(bookingOpen || lightbox) && <motion.div ref={overlayRef} className="overlay" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1, transition: { duration: reducedMotion ? 0 : 0.25 } }} exit={reducedMotion ? undefined : { opacity: 0 }} onClick={closeOverlays}>
          {bookingOpen && <motion.div className="booking-panel" role="dialog" aria-modal="true" aria-labelledby="booking-dialog-title" aria-describedby="booking-dialog-description" tabIndex={-1} initial={reducedMotion ? false : { y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1, transition: { duration: reducedMotion ? 0 : 0.3 } }} exit={reducedMotion ? undefined : { y: 30, opacity: 0 }} onClick={(event) => event.stopPropagation()}><button ref={bookingCloseRef} className="overlay-close" onClick={closeOverlays} aria-label="Close booking panel"><X size={20} /></button><p className="eyebrow">SELINE / Appointment</p><h2 id="booking-dialog-title">Let’s compose<br /><em>your moment.</em></h2><p id="booking-dialog-description" className="booking-panel__copy">This is a portfolio demonstration booking panel. In a live salon, this is where your preferred service, artist and time would begin.</p><label>Preferred experience<select><option>The SELINE Signature</option><option>Hair Styling</option><option>Hair Colour</option><option>The Bridal Edit</option></select></label><label>Preferred day<input type="text" placeholder="e.g. Thursday afternoon" /></label><button className="button button--bronze button--wide" onClick={closeOverlays}>Request an appointment <ArrowUpRight size={15} /></button><small>Demonstration only · no details are submitted.</small></motion.div>}
          {lightbox && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-labelledby="gallery-dialog-title" tabIndex={-1} initial={reducedMotion ? false : { scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1, transition: { duration: reducedMotion ? 0 : 0.3 } }} exit={reducedMotion ? undefined : { scale: 0.96, opacity: 0 }} onClick={(event) => event.stopPropagation()}><button ref={lightboxCloseRef} className="overlay-close overlay-close--light" onClick={closeOverlays} aria-label="Close gallery image"><X size={20} /></button><img src={lightbox.image} alt={lightbox.alt} /><div><p className="eyebrow eyebrow--light">SELINE / Gallery</p><h3 id="gallery-dialog-title">{lightbox.title}</h3></div></motion.div>}
        </motion.div>}
      </AnimatePresence>
    </div>
  )
}

export default App
