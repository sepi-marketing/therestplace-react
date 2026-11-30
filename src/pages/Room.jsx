import React, { useMemo } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Check, Expand, Users, BedDouble, Phone } from 'lucide-react';
import { roomPages, home } from '../data/content.js';
import { contact } from '../data/site.js';
import Img from '../components/Img.jsx';
import { useLightbox } from '../components/Lightbox.jsx';
import { BookButton, H, PageHero } from '../components/Bits.jsx';
import { Reveal, Stagger, StaggerItem, ClipReveal } from '../components/Motion.jsx';

export default function Room({ path }) {
  const r = roomPages[path];
  const photos = useMemo(() => [r.img, ...r.gallery], [r]);
  const [lightbox, openAt] = useLightbox(photos);
  const others = home.rooms.cards.filter((c) => c.to !== path);
  const L = r.level;

  return (
    <>
      <PageHero title={r.title} image={r.img.k} crumbs={['Rooms']} />

      <section className="section room">
        <div className="container room__grid">
          <div className="room__main">
            <ClipReveal className="room__hero-img">
              <button className="room__zoom" onClick={() => openAt(0)} aria-label="Open photo viewer">
                <Img k={r.img.k} alt={r.img.alt} sizes="(max-width: 1000px) 100vw, 62vw" cover />
                <span className="room__zoom-icon"><Expand size={18} /></span>
              </button>
            </ClipReveal>

            {r.gallery.length > 0 && (
              <Stagger className="room__gallery" gap={0.08}>
                {r.gallery.map((p, i) => (
                  <StaggerItem key={p.k} as="button" className="room__thumb" onClick={() => openAt(i + 1)} aria-label={`View photo: ${p.alt}`}>
                    <Img k={p.k} alt={p.alt} sizes="(max-width: 700px) 50vw, 16vw" cover />
                  </StaggerItem>
                ))}
              </Stagger>
            )}

            <div className="room__stats">
              {r.stats.map(([n, l], i) => (
                <Reveal key={l} delay={i * 0.08} className="room__stat">
                  {i === 0 ? <Users size={22} /> : <BedDouble size={22} />}
                  <h2><span className="room__stat-n">{n}</span> <span className="room__stat-l">{l}</span></h2>
                </Reveal>
              ))}
            </div>

            <div className="room__desc">
              <Reveal as={`h${L}`} className="room__h">{r.descTitle}</Reveal>
              <Reveal as="p" className="lead" delay={0.05}>{r.desc}</Reveal>
              {r.extra && (
                <Reveal as={`h${L}`} className="room__h room__h--sub" delay={0.1}>{r.extra[0]}{' '}<b>{r.extra[1]}</b></Reveal>
              )}
            </div>

            <div className="room__amen">
              <Reveal as={`h${L}`} className="room__h">{r.amenitiesTitle}</Reveal>
              <Stagger as="ul" className="room__amen-list" gap={0.04}>
                {r.amenities.map((a) => (
                  <StaggerItem as="li" key={a} y={16}><span className="room__check"><Check size={15} strokeWidth={3} /></span><p>{a}</p></StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>

          <aside className="room__aside">
            <motion.div className="book-card" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.6 }}>
              <h2 className="book-card__price">{r.price}</h2>
              <p className="book-card__title">{r.title}</p>
              <BookButton className="btn btn--barn btn--block" size="lg" />
              <a className="btn btn--ghost btn--block" href={contact.phoneHref}><Phone size={17} /> {contact.phoneHeader}</a>
            </motion.div>
          </aside>
        </div>
      </section>

      <section className="section section--paper2 other-rooms">
        <div className="container">
          <div className="other-rooms__grid">
            {others.map((c, i) => (
              <Reveal key={c.to} delay={i * 0.1}>
                <Link className="mini-room" to={c.to}>
                  <span className="mini-room__img"><Img k={c.img} alt="" sizes="(max-width: 800px) 100vw, 40vw" cover /></span>
                  <span className="mini-room__body">
                    <span className="mini-room__price">{c.price}</span>
                    <span className="mini-room__title">{c.title}</span>
                    <span className="link-arrow">{home.rooms.button} <ArrowRight size={16} /></span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {lightbox}
    </>
  );
}
