"use client";

import Image from "next/image";
import { FormEvent, MouseEvent, ReactNode, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Menu,
  Phone,
  Play,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Programs", "programs"],
  ["Events", "events"],
  ["Stories", "stories"],
  ["Gallery", "gallery"],
];

const instruments = [
  {
    name: "Piano",
    image: "/images/piano.webp",
    title: "A strong foundation. A lifetime of music.",
    copy: "Progressive lessons in technique, notation and repertoire, shaped around your pace.",
    detail: "Trinity exam preparation",
  },
  {
    name: "Keyboard",
    image: "/images/keyboard.webp",
    title: "Play the songs you love.",
    copy: "Easy-to-follow lessons that turn beginners into confident keyboard players.",
    detail: "Basic to advanced",
  },
  {
    name: "Guitar",
    image: "/images/guitar.webp",
    title: "From first chord to full song.",
    copy: "Build rhythm, chords and performance skills through structured, practical sessions.",
    detail: "Individual attention",
  },
  {
    name: "Drums",
    image: "/images/drums.webp",
    title: "Find your rhythm. Hold the band.",
    copy: "Develop timing, coordination and control with focused drum-kit training.",
    detail: "Technique and performance",
  },
  {
    name: "Vocals",
    image: "/images/vocal.webp",
    title: "Let your voice take the lead.",
    copy: "Vocal exercises and song application for stronger, more confident singing.",
    detail: "Voice and stage training",
  },
  {
    name: "Music theory",
    image: "/images/theory.webp",
    title: "Understand the language of music.",
    copy: "Clear lessons in notation, rhythm and harmony for every instrument and level.",
    detail: "Exam-focused learning",
  },
  {
    name: "Sound engineering",
    image: "/images/sound.webp",
    title: "Shape the sound behind the music.",
    copy: "Explore recording, mixing and production with practical, hands-on guidance.",
    detail: "Creative and technical skills",
  },
];

const testimonials = [
  {
    name: "Adrika",
    quote: "Wonderful place for a musical start. James Sir’s classes are interesting, fun-filled and full of learning.",
  },
  {
    name: "Srinesh",
    quote: "My son started when he was three and a half. The patience and personal attention make every class meaningful.",
  },
  {
    name: "Benedict",
    quote: "Mr. James is a dedicated, professional music trainer who is passionate about teaching children.",
  },
  {
    name: "Siddharth",
    quote: "An amazing learning centre. James is an excellent teacher with great patience for kids.",
  },
];

const videos = [
  { title: "Live in concert", image: "/images/video-1.webp", url: "https://www.youtube.com/watch?v=W3t9nO2UD28" },
  { title: "HOPMA on stage", image: "/images/video-2.webp", url: "https://www.youtube.com/watch?v=PWU9AfyFVgY" },
  { title: "Student performance", image: "/images/video-3.webp", url: "https://www.youtube.com/watch?v=0g-nRUIfam8" },
];

const gallery = [
  "/images/gallery-1.webp",
  "/images/gallery-2.webp",
  "/images/gallery-3.webp",
  "/images/gallery-4.webp",
  "/images/gallery-5.webp",
  "/images/gallery-6.webp",
];

function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function tilt(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    if (ref.current) {
      ref.current.style.transform = `perspective(1200px) rotateX(${-y * 7}deg) rotateY(${x * 8}deg) translateZ(0)`;
    }
  }

  function reset() {
    if (ref.current) ref.current.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  }

  return (
    <div ref={ref} className={`tilt-card ${className}`} onPointerMove={tilt} onPointerLeave={reset}>
      {children}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeInstrument, setActiveInstrument] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeVideo, setActiveVideo] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const instrument = instruments[activeInstrument];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-copy .hero-animate", {
          x: -42,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: "power3.out",
        });
        gsap.from(".hero-visual.hero-animate", {
          x: 42,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
        });
        gsap.utils.toArray<HTMLElement>(".reveal-group").forEach((group, groupIndex) => {
          gsap.from(group.querySelectorAll(".reveal"), {
            x: groupIndex % 2 === 0 ? -42 : 42,
            opacity: 0,
            duration: 0.7,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: { trigger: group, start: "top 82%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>(".scroll-zoom").forEach((image) => {
          gsap.fromTo(
            image,
            { scale: 1.07 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: image.closest("section") || image,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            },
          );
        });
        gsap.fromTo(
          ".instrument-stage",
          { xPercent: -5, rotationY: -4 },
          {
            xPercent: 5,
            rotationY: 4,
            ease: "none",
            scrollTrigger: { trigger: "#programs", start: "top bottom", end: "bottom top", scrub: 0.65 },
          },
        );
        gsap.fromTo(
          ".instrument-orbit span",
          { rotation: -18, scale: 0.75, opacity: 0.45 },
          {
            rotation: 18,
            scale: 1.1,
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: "#programs", start: "top bottom", end: "bottom top", scrub: 0.7 },
          },
        );
      });
    });

    document.fonts.ready.then(() => ScrollTrigger.refresh());
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id)),
      { rootMargin: "-35% 0px -55%", threshold: 0 },
    );
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      context.revert();
    };
  }, []);

  useEffect(() => {
    if (lightbox === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight") setLightbox((value) => (value === null ? 0 : (value + 1) % gallery.length));
      if (event.key === "ArrowLeft") setLightbox((value) => (value === null ? 0 : (value - 1 + gallery.length) % gallery.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  function goTo(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    const header = document.querySelector<HTMLElement>(".site-header")?.offsetHeight || 0;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - header,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
    window.history.replaceState(null, "", `#${id}`);
  }

  function submitDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Hello House of Piano, I would like to book a free demo class.",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Program: ${data.get("program")}`,
      `Preferred branch: ${data.get("branch")}`,
    ].join("\n");
    window.open(`https://wa.me/919840288433?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a href="#home" className="brand" onClick={(event) => goTo(event, "home")} aria-label="House of Piano home">
            <Image unoptimized src="/images/logo.webp" alt="House of Piano Music Academy" width={144} height={94} priority />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={(event) => goTo(event, id)} className={activeSection === id ? "active" : ""}>
                {label}
              </a>
            ))}
          </nav>
          <a className="phone-link" href="tel:+919840288433">
            <Phone size={17} aria-hidden="true" /> +91 98402 88433
          </a>
          <button
            className="menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <nav className={`mobile-nav ${menuOpen ? "open" : ""}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={(event) => goTo(event, id)} tabIndex={menuOpen ? 0 : -1}>
              {label}<ArrowUpRight size={20} />
            </a>
          ))}
          <a href="#book" onClick={(event) => goTo(event, "book")} tabIndex={menuOpen ? 0 : -1}>Book a free demo<ArrowUpRight size={20} /></a>
        </nav>
      </header>

      <main>
        <section id="home" className="section-frame hero">
          <Image unoptimized src="/images/music-staff.webp" alt="" fill priority className="staff-art" />
          <div className="hero-inner page-shell">
            <div className="hero-copy">
              <h1 className="hero-animate">Learn music.<br /><span>Own the stage.</span></h1>
              <p className="hero-animate">Piano, guitar, vocals, drums and more — with individual attention at Chennai’s award-winning music academy.</p>
              <div className="hero-actions hero-animate">
                <a className="button button-dark" href="#book" onClick={(event) => goTo(event, "book")}>Book a free demo <ArrowRight size={19} /></a>
                <a className="text-link" href="#programs" onClick={(event) => goTo(event, "programs")}>Explore programs <ArrowUpRight size={18} /></a>
              </div>
              <div className="hero-notes hero-animate">
                <span><Check size={17} /> Since 2012</span>
                <span><Check size={17} /> Trinity certified</span>
                <span><Check size={17} /> All ages welcome</span>
              </div>
            </div>
            <TiltCard className="hero-visual hero-animate">
              <div className="hero-image-wrap">
                <Image unoptimized src="/images/stage.webp" alt="House of Piano students performing together on stage" fill priority sizes="(max-width: 900px) 90vw, 48vw" className="hero-image" />
              </div>
              <div className="hero-caption"><span>Live stage show</span><span>Performed by HOPMA students</span></div>
            </TiltCard>
          </div>
          <div className="piano-rule" aria-hidden="true">{Array.from({ length: 18 }, (_, index) => <i key={index} />)}</div>
        </section>

        <section id="about" className="section-frame about">
          <div className="page-shell about-grid reveal-group">
            <div className="about-copy">
              <h2 className="reveal">Music, taught<br /><em>personally.</em></h2>
              <p className="reveal">House of Piano is a Chennai music academy built on one simple idea: every student deserves the guidance to find their own sound.</p>
              <div className="feature-grid">
                {["Basic to advanced", "Individual attention", "Trinity exam preparation", "Yearly stage shows"].map((feature) => (
                  <div className="feature reveal" key={feature}><Check size={19} />{feature}</div>
                ))}
              </div>
              <a className="text-link light reveal" href="#programs" onClick={(event) => goTo(event, "programs")}>Find your program <ArrowRight size={18} /></a>
              <div className="about-award reveal">
                <span className="award-mark"><Check size={23} /></span>
                <div><strong>Two times awarded</strong><span>Best Music School in Chennai</span></div>
              </div>
            </div>
            <div className="about-visual reveal">
              <div className="about-image-wrap">
                <Image unoptimized src="/images/about-student.webp" alt="A young House of Piano student learning keyboard" fill sizes="(max-width: 900px) 90vw, 45vw" />
              </div>
              <div className="about-quote">“Great zeal. Real enthusiasm. Music for every student.”</div>
            </div>
          </div>
        </section>

        <section id="programs" className="section-frame programs">
          <div className="page-shell programs-layout reveal-group">
            <div className="section-heading reveal">
              <h2>Find your instrument.</h2>
              <p>One-to-one guidance. Structured progress. Plenty of performance.</p>
            </div>
            <div className="instrument-tabs reveal" role="tablist" aria-label="Music programs">
              {instruments.map((item, index) => (
                <button
                  key={item.name}
                  role="tab"
                  aria-selected={activeInstrument === index}
                  className={activeInstrument === index ? "selected" : ""}
                  onClick={() => setActiveInstrument(index)}
                >
                  <span>{item.name}</span><ArrowUpRight size={19} />
                </button>
              ))}
            </div>
            <TiltCard className="instrument-visual reveal">
              <div className="instrument-stage">
                <div className={`instrument-image ${activeInstrument > 4 ? "photo-image" : ""}`} key={instrument.name}>
                  <Image unoptimized src={instrument.image} alt={`${instrument.name} program`} fill sizes="(max-width: 900px) 80vw, 32vw" />
                </div>
                <div className="instrument-orbit" aria-hidden="true"><span>♪</span><span>♫</span><span>♪</span></div>
                <svg className="sound-wave" viewBox="0 0 64 34" aria-hidden="true"><rect x="0" y="6" width="4" height="22" rx="2" /><rect x="10" y="2" width="4" height="30" rx="2" /><rect x="20" y="9" width="4" height="16" rx="2" /><rect x="30" y="0" width="4" height="34" rx="2" /><rect x="40" y="9" width="4" height="16" rx="2" /><rect x="50" y="2" width="4" height="30" rx="2" /><rect x="60" y="6" width="4" height="22" rx="2" /></svg>
              </div>
            </TiltCard>
            <div className="instrument-copy reveal" key={`${instrument.name}-copy`}>
              <h3>{instrument.title}</h3>
              <p>{instrument.copy}</p>
              <span className="program-detail"><Check size={18} />{instrument.detail}</span>
              <a className="button button-coral" href="#book" onClick={(event) => goTo(event, "book")}>Try a free class <ArrowRight size={18} /></a>
            </div>
          </div>
        </section>

        <section id="events" className="section-frame events">
          <div className="page-shell events-layout reveal-group">
            <div className="event-photo reveal">
              <Image unoptimized src="/images/performance.webp" alt="House of Piano students at their annual concert" fill sizes="(max-width: 900px) 100vw, 52vw" />
            </div>
            <div className="events-main">
              <h2 className="reveal">The stage is part<br />of the curriculum.</h2>
              <p className="reveal">Our yearly concerts give students the confidence to perform. At the last show, 160 students played for an audience of more than 1,500.</p>
              <div className="event-cards">
                <article className="event-card reveal"><h3>Music Fest</h3><p>Our biggest celebration of student music, energy and collaboration.</p><span>Live performances <ArrowUpRight size={18} /></span></article>
                <article className="event-card reveal"><h3>Yearly Concert</h3><p>A professional stage experience where students share their progress.</p><span>Every student belongs on stage <ArrowUpRight size={18} /></span></article>
              </div>
              <a className="button button-dark reveal" href="#stories" onClick={(event) => goTo(event, "stories")}>Watch our performances <Play size={17} fill="currentColor" /></a>
            </div>
          </div>
        </section>

        <section id="stories" className="section-frame stories">
          <div className="page-shell stories-layout reveal-group">
            <div className="section-heading reveal"><h2>Our students. In their own words.</h2></div>
            <div className="testimonial-panel reveal">
              <div className="quote-mark" aria-hidden="true">“</div>
              <blockquote key={activeTestimonial}>{testimonials[activeTestimonial].quote}</blockquote>
              <div className="testimonial-footer">
                <strong>{testimonials[activeTestimonial].name}</strong>
                <div>
                  <button aria-label="Previous testimonial" onClick={() => setActiveTestimonial((activeTestimonial - 1 + testimonials.length) % testimonials.length)}><ChevronLeft /></button>
                  <button aria-label="Next testimonial" onClick={() => setActiveTestimonial((activeTestimonial + 1) % testimonials.length)}><ChevronRight /></button>
                </div>
              </div>
            </div>
            <div className="video-panel reveal">
              <a href={videos[activeVideo].url} target="_blank" rel="noreferrer" className="video-feature" aria-label={`Watch ${videos[activeVideo].title} on YouTube`}>
                <Image unoptimized src={videos[activeVideo].image} alt="House of Piano student performance video" fill sizes="(max-width: 900px) 90vw, 43vw" />
                <span className="play-button"><Play fill="currentColor" /></span>
                <strong>{videos[activeVideo].title}</strong>
              </a>
              <div className="video-list">
                {videos.map((video, index) => (
                  <button key={video.url} className={activeVideo === index ? "selected" : ""} onClick={() => setActiveVideo(index)}>
                    <span>{video.title}</span><Play size={16} fill="currentColor" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="section-frame gallery-section">
          <div className="page-shell gallery-layout reveal-group">
            <div className="gallery-heading reveal"><h2>Life at House of Piano.</h2><p>Practice, progress and moments in the spotlight.</p></div>
            <div className="gallery-grid">
              {gallery.map((image, index) => (
                <button className={`gallery-item gallery-item-${index + 1} reveal`} key={image} onClick={() => setLightbox(index)} aria-label={`Open gallery image ${index + 1}`}>
                  <Image unoptimized src={image} alt={`House of Piano academy and student performance ${index + 1}`} fill sizes="(max-width: 700px) 50vw, 24vw" className="scroll-zoom" />
                  <span><ArrowUpRight /></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="book" className="section-frame booking">
          <Image unoptimized src="/images/music-staff.webp" alt="" fill className="staff-art booking-staff" />
          <div className="page-shell booking-layout reveal-group">
            <div className="booking-copy reveal">
              <h2>Book your free<br />demo class.</h2>
              <p>Choose your instrument and preferred branch. We’ll confirm your class on WhatsApp.</p>
              <a href="tel:+919840288433" className="booking-phone"><Phone size={21} /> +91 98402 88433</a>
              <div className="branch-list"><span>Thiruvanmiyur</span><span>Perungudi</span><span>Velachery</span><span>Trinity HOPMA</span></div>
            </div>
            <form className="demo-form reveal" onSubmit={submitDemo}>
              <label>Full name<input name="name" type="text" placeholder="Your name" autoComplete="name" required /></label>
              <label>Phone number<input name="phone" type="tel" placeholder="Your phone number" autoComplete="tel" required /></label>
              <div className="form-row">
                <label>Program<select name="program" defaultValue="Piano">{instruments.map((item) => <option key={item.name}>{item.name}</option>)}</select></label>
                <label>Preferred branch<select name="branch" defaultValue="Thiruvanmiyur"><option>Thiruvanmiyur</option><option>Perungudi</option><option>Velachery</option><option>Trinity HOPMA</option></select></label>
              </div>
              <button type="submit" className="button button-dark">Register on WhatsApp <ArrowUpRight size={19} /></button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-inner">
          <a href="#home" className="footer-brand" onClick={(event) => goTo(event, "home")}><Image unoptimized src="/images/logo.webp" alt="House of Piano Music Academy" width={116} height={76} /></a>
          <p>Music for every student.<br /> On stage and beyond.</p>
          <nav aria-label="Footer navigation"><a href="#about" onClick={(event) => goTo(event, "about")}>About</a><a href="#programs" onClick={(event) => goTo(event, "programs")}>Programs</a><a href="#book" onClick={(event) => goTo(event, "book")}>Free demo</a></nav>
          <div className="footer-contact"><a href="tel:+919840288433">+91 98402 88433</a><span>© 2026 House of Piano Music Academy</span></div>
        </div>
      </footer>

      {lightbox !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" aria-label="Close gallery" onClick={() => setLightbox(null)}><X /></button>
          <button className="lightbox-prev" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); setLightbox((lightbox - 1 + gallery.length) % gallery.length); }}><ArrowLeft /></button>
          <div className="lightbox-image" onClick={(event) => event.stopPropagation()}><Image unoptimized src={gallery[lightbox]} alt={`House of Piano gallery image ${lightbox + 1}`} fill sizes="90vw" /></div>
          <button className="lightbox-next" aria-label="Next image" onClick={(event) => { event.stopPropagation(); setLightbox((lightbox + 1) % gallery.length); }}><ArrowRight /></button>
        </div>
      )}
    </>
  );
}
