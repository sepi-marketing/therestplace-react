import React, { useRef } from 'react';
import { Link } from 'react-router';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowDown, Phone, MapPin } from 'lucide-react';
import { home, amenityIcons } from '../data/content.js';
import { contact, LOGO_SQUARE } from '../data/site.js';
import { scrollToId } from '../lib/lenis.js';
import Img from '../components/Img.jsx';
import Quilt, { QuiltRule } from '../components/Quilt.jsx';
import { BookButton, MaskIcon, SectionHead } from '../components/Bits.jsx';
import { Reveal, SplitText, Stagger, StaggerItem, ScrollWords, CountUp, Parallax, ClipReveal, ease } from '../components/Motion.jsx';

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const y3 = useTransform(scrollYProgress, [0, 1], ['0%', '-34%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const [a, b, c] = home.hero.images;

  return (
    <section className="hero" ref={ref}>
      <div className="hero__grain" aria-hidden="true" />
      <div className="container hero__grid">
        <motion.div className="hero__copy" style={{ y: textY, opacity: fade }}>
          <motion.h2 className="hero__eyebrow" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease, delay: 0.3 }}>
            <span className="hero__dash" aria-hidden="true" />{home.hero.eyebrow}
          </motion.h2>
          <SplitText as="h2" text={home.hero.title} className="hero__title" immediate delay={0.45} stagger={0.12} />
          <motion.div className="hero__actions" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 1 }}>
            <BookButton size="lg" />
            <a className="btn btn--ghost btn--lg" href="#rooms" onClick={(e) => { e.preventDefault(); scrollToId('rooms', -40); }}>
              {home.rooms.title} <ArrowDown size={18} />
            </a>
          </motion.div>
          <motion.a className="hero__phone" href={contact.phoneHref} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.3 }}>
            <Phone size={16} /> {contact.phoneHeader}
          </motion.a>
        </motion.div>

        <div className="hero__stack" aria-label="Photos of the motel">
          <motion.figure className="hero__ph hero__ph--a" style={{ y: y1 }} initial={{ opacity: 0, y: 80, rotate: -8 }} animate={{ opacity: 1, rotate: -4 }} transition={{ duration: 1.3, ease, delay: 0.35 }}>
            <Img k={a.k} alt={a.alt} eager sizes="(max-width: 900px) 80vw, 40vw" cover />
          </motion.figure>
          <motion.figure className="hero__ph hero__ph--b" style={{ y: y2 }} initial={{ opacity: 0, x: 60, rotate: 10 }} animate={{ opacity: 1, x: 0, rotate: 5 }} transition={{ duration: 1.3, ease, delay: 0.55 }}>
            <Img k={b.k} alt={b.alt} eager sizes="(max-width: 900px) 60vw, 26vw" cover />
          </motion.figure>
          <motion.figure className="hero__ph hero__ph--c" style={{ y: y3 }} initial={{ opacity: 0, y: 60, rotate: 6 }} animate={{ opacity: 1, rotate: -2 }} transition={{ duration: 1.3, ease, delay: 0.75 }}>
            <Img k={c.k} alt={c.alt} sizes="(max-width: 900px) 50vw, 22vw" cover />
          </motion.figure>
          <motion.div className="hero__quilt" style={{ rotate: spin }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 1, ease, delay: 1.1 }}>
            <Quilt size={132} />
          </motion.div>
          <motion.div className="hero__badge" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease, delay: 1.25 }}>
            <svg viewBox="0 0 200 200" aria-hidden="true" className="hero__badge-ring">
              <defs><path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
              <text><textPath href="#ring">Shipshewana · Indiana · Amish Country · </textPath></text>
            </svg>
            <Img k={LOGO_SQUARE} alt="" className="hero__badge-logo" sizes="120px" />
          </motion.div>
        </div>
      </div>
      <motion.div className="hero__scroll" aria-hidden="true" style={{ opacity: fade }}>
        <span>Scroll</span><i />
      </motion.div>
    </section>
  );
}

function Marquee() {
  const items = home.amenities.items;
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((n) => (
          <div className="marquee__group" key={n}>
            {row.map((it, i) => <span key={`${n}-${i}`} className="marquee__item"><MaskIcon k={amenityIcons[it.icon]} />{it.label}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
}

function Intro() {
  return (
    <section className="section intro">
      <div className="container intro__grid">
        <div className="intro__side">
          <SectionHead title={home.intro.title} />
          <QuiltRule />
        </div>
        <div>
          <ScrollWords text={home.intro.text} className="intro__statement" />
          <Stagger className="stats" gap={0.12}>
            <StaggerItem className="stat"><CountUp value="16" className="stat__num" /><span className="stat__label">Amish families</span></StaggerItem>
            <StaggerItem className="stat"><CountUp value="30" className="stat__num" /><span className="stat__label">rooms</span></StaggerItem>
            <StaggerItem className="stat"><span className="stat__num">24/7</span><span className="stat__label">{contact.phone}</span></StaggerItem>
          </Stagger>
        </div>
      </div>
    </section>
  );
}

function Welcome() {
  return (
    <section className="section welcome">
      <div className="container welcome__grid">
        <div className="welcome__media">
          <ClipReveal className="welcome__img welcome__img--a" from="left">
            <Parallax speed={0.1}><Img k="2024/05/SAM_0579-1024x768-1.jpg" alt="Horse and buggy silhouette above the motel entrance" cover /></Parallax>
          </ClipReveal>
          <ClipReveal className="welcome__img welcome__img--b" delay={0.2}>
            <Img k="2024/05/SAM_2081-1024x768-1.jpg" alt="The craft and gift shop in the lobby" cover />
          </ClipReveal>
          <Reveal className="welcome__logo" delay={0.4} scale={0.8}>
            <Img k="2024/05/logo-der-ruhe-blatz-motel-the-rest-place.jpeg" alt="Der Ruhe Blatz Motel (The Rest Place) logo" sizes="240px" />
          </Reveal>
        </div>
        <div className="welcome__copy">
          <SectionHead title={home.welcome.title} />
          {home.welcome.paras.map((p, i) => (
            <Reveal key={i} delay={0.1 * i} as="p" className={i === 0 ? 'lead' : 'welcome__call'}>
              {i === 1 ? <>{p.replace(contact.phone + '.', '')}<a href={contact.phoneHref}>{contact.phone}</a>.</> : p}
            </Reveal>
          ))}
          <Reveal delay={0.25} className="welcome__actions">
            <Link className="btn btn--ink" to="/about-us/">About Us <ArrowRight size={18} /></Link>
            <Link className="link-arrow" to="/gallery/">Gallery <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function RoomCard({ card, i, total }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9 + i * 0.025]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, i === total - 1 ? 0 : 0.35]);
  return (
    <div className="rcard-wrap" ref={ref} style={{ '--i': i }}>
      <motion.article className="rcard" style={{ scale }}>
        <Link to={card.to} className="rcard__media" tabIndex={-1} aria-hidden="true">
          <Img k={card.img} alt={card.alt} sizes="(max-width: 900px) 100vw, 55vw" cover />
          <span className="rcard__num">0{i + 1}</span>
        </Link>
        <div className="rcard__body">
          <h2 className="rcard__price">{card.price}</h2>
          <h2 className="rcard__title"><Link to={card.to}>{card.title}</Link></h2>
          <ul className="rcard__stats">
            {card.stats.map(([n, l]) => <li key={l}><h2><span className="rcard__n">{n}</span> <span className="rcard__l">{l}</span></h2></li>)}
          </ul>
          <div className="rcard__actions">
            <Link className="btn btn--ink" to={card.to}>{home.rooms.button} <ArrowRight size={18} /></Link>
            <BookButton className="btn btn--ghost" />
          </div>
        </div>
        <motion.div className="rcard__dim" style={{ opacity: dim }} aria-hidden="true" />
      </motion.article>
    </div>
  );
}

function Rooms() {
  return (
    <section className="section rooms" id="rooms">
      <div className="rooms__banner">
        <Parallax speed={0.2}><Img k={home.welcome.bg} alt="" sizes="100vw" cover /></Parallax>
        <div className="rooms__banner-shade" />
        <div className="container"><SectionHead eyebrow={home.rooms.eyebrow} title={home.rooms.title} light center /></div>
      </div>
      <div className="container rooms__stack">
        {home.rooms.cards.map((c, i) => <RoomCard key={c.to} card={c} i={i} total={home.rooms.cards.length} />)}
      </div>
    </section>
  );
}

function Amenities() {
  return (
    <section className="section amenities">
      <Quilt size={420} className="amenities__bgquilt" />
      <div className="container">
        <SectionHead eyebrow={home.amenities.eyebrow} title={home.amenities.title} light center />
        <Stagger className="amenities__grid" gap={0.09}>
          {home.amenities.items.map((it, i) => (
            <StaggerItem key={it.label} className="amenity">
              <span className="amenity__idx">0{i + 1}</span>
              <MaskIcon k={amenityIcons[it.icon]} className="amenity__icon" />
              <h2 className="amenity__label">{it.label}</h2>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function MapBlock() {
  return (
    <section className="section map-section">
      <div className="container">
        <Reveal className="map-card">
          <iframe title="Map: 1195 S Van Buren St, Shipshewana, IN 46565" src={contact.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <div className="map-card__info">
            <MapPin size={22} />
            <p className="map-card__addr">{contact.addressLines[0]}<br />{contact.addressLines[1]}</p>
            <a className="link-arrow" href={contact.mapLink} target="_blank" rel="noopener">Google Maps <ArrowRight size={16} /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Intro />
      <Welcome />
      <Rooms />
      <Amenities />
      <MapBlock />
    </>
  );
}
