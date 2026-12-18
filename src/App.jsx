import { useEffect, useState, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { STALL, SECTIONS } from './data.js';
import { imagesFor, sideImage } from './gallery.js';
import { Mascot, Mandala } from './Mascots.jsx';

/* ---------------- routing (hash based, works on any host) ---------------- */
function useRoute() {
  const get = () => window.location.hash.replace(/^#\/?/, '');
  const [route, setRoute] = useState(get());
  useEffect(() => {
    const on = () => {
      setRoute(get());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}
const go = (path) => (window.location.hash = '/' + path);

/* ---------------- placeholder art when a folder has no photos yet ---------------- */
function Placeholder({ section, label }) {
  return (
    <div className="placeholder" style={{ '--c': section.color }}>
      <Mandala className="placeholder-mandala" />
      <span>{label || section.title}</span>
    </div>
  );
}

function Img({ src, alt, eager = false, className = '' }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={eager ? 'high' : 'auto'}
    />
  );
}

/* ---------------- header ---------------- */
function Header({ route }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#/" className="brand" aria-label="EverHues Henna home">
          <span className="brand-mark"><Mandala /></span>
          <span className="brand-text">
            EverHues <em>Henna</em>
          </span>
        </a>
        <button
          className={`menu-btn ${open ? 'is-open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>
        <nav className={`nav ${open ? 'open' : ''}`}>
          <a href="#/">Home</a>
          <a href="#/designs">Designs & Prices</a>
          <a href="#/section/tattoo">Hero Tattoos</a>
          <a href="#/charity">Our Cause</a>
          <a href="#/designs" className="nav-cta">Book at the stall</a>
        </nav>
      </div>
    </header>
  );
}

/* ---------------- carousel ---------------- */
function useSlides() {
  const slides = [];
  for (const s of SECTIONS) {
    const imgs = imagesFor(s.folder);
    if (imgs.length) imgs.slice(0, 2).forEach((src) => slides.push({ s, src }));
    else slides.push({ s, src: null });
  }
  return slides;
}

function Carousel() {
  const slides = useSlides();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef(null);
  const n = slides.length;
  const next = useCallback(() => setI((v) => (v + 1) % n), [n]);
  const prev = useCallback(() => setI((v) => (v - 1 + n) % n), [n]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduce) return;
    const t = setInterval(next, 4200);
    return () => clearInterval(t);
  }, [paused, next]);

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touch.current = e.touches[0].clientX;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
        if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
        setPaused(false);
      }}
      aria-roledescription="carousel"
    >
      <div className="carousel-track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map(({ s, src }, k) => (
          <button
            key={k}
            className="slide"
            onClick={() => go('section/' + s.slug)}
            aria-label={`${s.title} ${s.short} — ${s.price}. Open section`}
            tabIndex={k === i ? 0 : -1}
          >
            {src ? <Img src={src} alt={`${s.title} henna design`} eager={k === 0} /> : <Placeholder section={s} />}
            <span className="slide-info">
              <span className="slide-price" style={{ background: s.color }}>
                {s.price}
                <small> {s.priceNote}</small>
              </span>
              <span className="slide-title">{s.title}</span>
              <span className="slide-sub">{s.short} · Tap to explore →</span>
            </span>
          </button>
        ))}
      </div>
      <button className="car-arrow left" onClick={prev} aria-label="Previous slide">‹</button>
      <button className="car-arrow right" onClick={next} aria-label="Next slide">›</button>
      <div className="dots">
        {slides.map((_, k) => (
          <button key={k} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Go to slide ${k + 1}`} />
        ))}
      </div>
    </div>
  );
}

/* ---------------- home ---------------- */
function Hero() {
  return (
    <section className="hero">
      <Mandala className="hero-mandala m1" />
      <Mandala className="hero-mandala m2" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="badge">
            <span className="pulse" /> {STALL.event} · {STALL.org}
          </span>
          <h1>
            Every hue <br />
            <span className="ink">tells a story.</span>
          </h1>
          <p className="lead">
            Natural henna, drawn with love at the <strong>EverHues Henna</strong> stall. Pick a design, sit back,
            and wear something beautiful — while every rupee you spend goes to charity.
          </p>
          <div className="hero-ctas">
            <a href="#/designs" className="btn btn-primary">See designs & prices</a>
            <a href="#/section/tattoo" className="btn btn-ghost">🦸 Hero tattoos</a>
          </div>
          <ul className="hero-facts">
            <li><b>From ₹39</b><span>finger art</span></li>
            <li><b>100%</b><span>natural henna</span></li>
            <li><b>Every ₹</b><span>to charity</span></li>
          </ul>
        </div>
        <div className="hero-visual">
          <Carousel />
          <Mascot name="cone" className="float hero-m1" />
          <Mascot name="hero" className="float delay hero-m2" />
        </div>
      </div>
    </section>
  );
}

function SectionCard({ s }) {
  const imgs = imagesFor(s.folder);
  return (
    <a href={`#/section/${s.slug}`} className="card" style={{ '--c': s.color }}>
      <div className="card-media">
        {imgs[0] ? <Img src={imgs[0]} alt={`${s.title} henna design`} /> : <Placeholder section={s} />}
        <span className="card-price">
          {s.price}
          <small>{s.priceNote}</small>
        </span>
        {imgs.length > 0 && <span className="card-count">{imgs.length} designs</span>}
      </div>
      <div className="card-body">
        <div className="card-mascot"><Mascot name={s.mascots[0]} /></div>
        <h3>{s.title}</h3>
        <p className="card-short">{s.short}</p>
        <span className="card-link">Explore designs <span aria-hidden>→</span></span>
      </div>
    </a>
  );
}

function PriceGrid({ standalone = false }) {
  return (
    <section className={`section ${standalone ? 'section-top' : ''}`} id="designs">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">The menu</span>
          <h2>Designs & prices</h2>
          <p>Tap any card to see all its designs. Simple prices — and every one of them goes to a good cause.</p>
        </div>
        <div className="card-grid">
          {SECTIONS.map((s) => <SectionCard key={s.slug} s={s} />)}
        </div>
        <PriceTable />
      </div>
    </section>
  );
}

function PriceTable() {
  return (
    <div className="price-board">
      <div className="price-board-head">
        <Mascot name="marigold" />
        <h3>Quick price board</h3>
        <Mascot name="elephant" />
      </div>
      <ul>
        {SECTIONS.flatMap((s) =>
          s.prices.map((p) => (
            <li key={s.slug + p.label}>
              <a href={`#/section/${s.slug}`}>
                <span>
                  {s.title} {s.prices.length > 1 && <em>· {p.label}</em>}
                </span>
                <i />
                <b>{p.amount}</b>
              </a>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

function Charity({ standalone = false }) {
  return (
    <section className={`section charity ${standalone ? 'section-top' : ''}`} id="charity">
      <div className="container charity-grid">
        <div className="charity-art">
          <Mascot name="hand" className="float" />
          <div className="heart">❤</div>
        </div>
        <div>
          <span className="eyebrow light">Our cause</span>
          <h2>Your henna. Their hope.</h2>
          <p>
            EverHues Henna is part of <strong>{STALL.org}'s {STALL.event}</strong>. We are using your money for
            charity — every rupee you pay at our stall goes straight to the cause. You enjoy the art on your hands;
            someone else gets a helping hand.
          </p>
          <div className="steps">
            <div><b>1</b><span>Pick a design from the menu</span></div>
            <div><b>2</b><span>Relax while we draw it in natural henna</span></div>
            <div><b>3</b><span>Leave with colour — and a good deed done</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tips() {
  const tips = [
    ['⏳', 'Keep it on', 'Let the paste dry for 1–2 hours before gently scraping it off.'],
    ['💧', 'Avoid water', 'Skip washing the area for 1–2 hours for a deeper colour.'],
    ['🌿', 'All natural', 'We use natural henna — no black henna, no harsh chemicals.'],
    ['✨', 'Colour deepens', 'The stain darkens beautifully over the next 24–48 hours.'],
  ];
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Aftercare</span>
          <h2>For the richest colour</h2>
        </div>
        <div className="tips">
          {tips.map(([i, t, d]) => (
            <div className="tip" key={t}>
              <span className="tip-icon">{i}</span>
              <h4>{t}</h4>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <PriceGrid />
      <Charity />
      <Tips />
    </>
  );
}

/* ---------------- section page ---------------- */
function Lightbox({ images, index, onClose, onMove, title }) {
  const touch = useRef(null);
  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onMove(1);
      if (e.key === 'ArrowLeft') onMove(-1);
    };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', k);
      document.body.style.overflow = '';
    };
  }, [onClose, onMove]);
  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
        if (Math.abs(dx) > 40) onMove(dx < 0 ? 1 : -1);
      }}
    >
      <img src={images[index]} alt={`${title} design ${index + 1}`} onClick={(e) => e.stopPropagation()} />
      <button className="lb-close" onClick={onClose} aria-label="Close">✕</button>
      <button className="lb-nav left" onClick={(e) => { e.stopPropagation(); onMove(-1); }} aria-label="Previous">‹</button>
      <button className="lb-nav right" onClick={(e) => { e.stopPropagation(); onMove(1); }} aria-label="Next">›</button>
      <span className="lb-count">{index + 1} / {images.length}</span>
    </div>,
    document.body
  );
}

function SideArt({ s, side, className = '' }) {
  const src = sideImage(s.slug, side);
  const name = s.mascots[side === 'left' ? 0 : 1];
  if (src) return <img src={src} alt="" className={`side-img ${className}`} loading="lazy" decoding="async" />;
  return <Mascot name={name} className={className} />;
}

function SectionPage({ slug }) {
  const s = SECTIONS.find((x) => x.slug === slug) || SECTIONS[0];
  const imgs = imagesFor(s.folder);
  const [lb, setLb] = useState(null);
  const idx = SECTIONS.indexOf(s);
  const prevS = SECTIONS[(idx - 1 + SECTIONS.length) % SECTIONS.length];
  const nextS = SECTIONS[(idx + 1) % SECTIONS.length];
  const move = useCallback((d) => setLb((v) => (v + d + imgs.length) % imgs.length), [imgs.length]);
  const close = useCallback(() => setLb(null), []);

  return (
    <div className="section-page" style={{ '--c': s.color }}>
      <section className="sp-hero">
        <Mandala className="sp-mandala" />
        <div className="container sp-hero-inner">
          <a href="#/designs" className="back">← All designs</a>
          <span className="eyebrow light">{s.short}</span>
          <h1>{s.title}</h1>
          <div className="sp-prices">
            {s.prices.map((p) => (
              <div key={p.label} className="sp-price">
                <b>{p.amount}</b>
                <span>{p.label}</span>
              </div>
            ))}
          </div>
          {s.callout && (
            <p className="callout">
              <span className="callout-pre">{s.callout.pre}</span>
              <span className="callout-big">{s.callout.big}</span>
              <span className="callout-post">{s.callout.post}</span>
            </p>
          )}
          <p className="sp-blurb">{s.blurb}</p>
          {s.highlights && (
            <ul className="chips">
              {s.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          )}
        </div>
      </section>

      <section className="sp-body">
        <aside className="side side-left"><SideArt s={s} side="left" className="float" /></aside>
        <div className="container sp-gallery-wrap">
          {imgs.length ? (
            <div className="gallery">
              {imgs.map((src, k) => (
                <button key={src} className="g-item" onClick={() => setLb(k)} aria-label={`Open design ${k + 1}`}>
                  <Img src={src} alt={`${s.title} henna design ${k + 1}`} eager={k < 3} />
                  <span className="g-zoom">⤢</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="empty">
              <Placeholder section={s} label="Designs coming soon" />
              <p>Photos for this section will appear here. Come visit the stall to see the full design book!</p>
            </div>
          )}
          <div className="mobile-mascots">
            <SideArt s={s} side="left" />
            <SideArt s={s} side="right" />
          </div>
        </div>
        <aside className="side side-right"><SideArt s={s} side="right" className="float delay" /></aside>
      </section>

      <nav className="container sp-pager">
        <a href={`#/section/${prevS.slug}`} className="pager-btn">
          <small>← Previous</small>
          <span>{prevS.title} · {prevS.price}</span>
        </a>
        <a href={`#/section/${nextS.slug}`} className="pager-btn right">
          <small>Next →</small>
          <span>{nextS.title} · {nextS.price}</span>
        </a>
      </nav>

      {lb !== null && <Lightbox images={imgs} index={lb} onClose={close} onMove={move} title={s.title} />}
    </div>
  );
}

/* ---------------- footer ---------------- */
function Footer() {
  const lines = [
    STALL.date && ['📅', STALL.date],
    STALL.venue && ['📍', STALL.venue],
    STALL.timing && ['🕒', STALL.timing],
    STALL.payment && ['💳', STALL.payment],
    STALL.phone && ['📞', STALL.phone],
    STALL.instagram && ['📸', '@' + STALL.instagram],
  ].filter(Boolean);
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a href="#/" className="brand light">
            <span className="brand-mark"><Mandala /></span>
            <span className="brand-text">EverHues <em>Henna</em></span>
          </a>
          <p className="footer-note">
            Natural henna for {STALL.event} by {STALL.org}. Your art, our cause.
          </p>
        </div>
        <ul className="footer-info">
          {lines.map(([i, t]) => <li key={t}><span>{i}</span>{t}</li>)}
        </ul>
        <div className="footer-mascots">
          <Mascot name="cone" />
          <Mascot name="peacock" />
        </div>
      </div>
      <p className="copy">Made with henna & heart · © 2026 EverHues Henna</p>
    </footer>
  );
}

/* ---------------- app ---------------- */
export default function App() {
  const route = useRoute();
  let page;
  if (route.startsWith('section/')) page = <SectionPage slug={route.split('/')[1]} />;
  else if (route === 'designs') page = <PriceGrid standalone />;
  else if (route === 'charity') page = <Charity standalone />;
  else page = <Home />;

  return (
    <>
      <Header route={route} />
      <main key={route} className="page-enter">{page}</main>
      <Footer />
    </>
  );
}
