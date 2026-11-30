import React from 'react';
import { Link } from 'react-router';
import { ArrowRight, Quote } from 'lucide-react';
import { about } from '../data/content.js';
import { contact } from '../data/site.js';
import Img from '../components/Img.jsx';
import { QuiltRule } from '../components/Quilt.jsx';
import { BookButton, PageHero, SectionHead } from '../components/Bits.jsx';
import { Reveal, ClipReveal, Parallax, SplitText } from '../components/Motion.jsx';

export default function About() {
  const t = about.testimonial;
  return (
    <>
      <PageHero title={about.title} image="2024/05/front-view-1024x768-1.jpg" />

      <section className="section about">
        <div className="container about__grid">
          <div className="about__media">
            <ClipReveal className="about__img">
              <Parallax speed={0.1}><Img k={about.img.k} alt={about.img.alt} sizes="(max-width: 900px) 100vw, 50vw" cover /></Parallax>
            </ClipReveal>
            <Reveal className="about__tag" delay={0.3} scale={0.85}>
              <span className="about__tag-num">16</span>
              <span>Amish families</span>
            </Reveal>
          </div>
          <div className="about__copy">
            <SectionHead eyebrow={about.eyebrow} title={about.heading} />
            <QuiltRule />
            <Reveal as="p" className="lead">{about.paras[0]}</Reveal>
            <Reveal as="p" delay={0.1}>
              {about.paras[1].replace(contact.phone + '.', '')}<a href={contact.phoneHref}>{contact.phone}</a>.
            </Reveal>
            <Reveal delay={0.2} className="about__actions">
              <BookButton />
              <Link className="link-arrow" to="/contact/">Contact <ArrowRight size={16} /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section testimonial">
        <div className="container narrow">
          <Reveal className="testimonial__card">
            <Quote className="testimonial__mark" size={64} aria-hidden="true" />
            <SplitText as="blockquote" text={t.text} className="testimonial__text" stagger={0.025} />
            <div className="testimonial__who">
              <span className="testimonial__avatar" aria-hidden="true">DH</span>
              <div>
                <div className="testimonial__name">{t.name}</div>
                <div className="testimonial__src">{t.source}</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
