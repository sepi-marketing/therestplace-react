import React from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { img } from '../lib/media.js';
import { BOOKING_URL, contact } from '../data/site.js';
import { Parallax, SplitText, Reveal, ease } from './Motion.jsx';
import Img from './Img.jsx';
import Quilt from './Quilt.jsx';

// Heading at a given level (the original site's heading levels are kept per page).
export function H({ level = 2, children, ...rest }) {
  return React.createElement(`h${level}`, rest, children);
}

// Original SVG icon (uploaded to WordPress) rendered as a CSS mask so it can take the theme colour.
export function MaskIcon({ k, className = '' }) {
  return <span className={`mask-icon ${className}`} style={{ '--icon': `url("${img(k).src}")` }} aria-hidden="true" />;
}

export function BookButton({ className = 'btn btn--barn', children = 'Book Now', size }) {
  return (
    <a className={`${className} ${size ? `btn--${size}` : ''}`} href={BOOKING_URL} target="_blank" rel="noopener">
      {children} <ArrowUpRight size={18} />
    </a>
  );
}

export function CallButton({ className = 'btn btn--ghost' }) {
  return <a className={className} href={contact.phoneHref}><Phone size={17} /> {contact.phone}</a>;
}

// Inner-page hero: parallax photo, original page title (an <h2> on the old site), breadcrumb.
export function PageHero({ title, image, crumbs = [], children, level = 2 }) {
  return (
    <section className="page-hero">
      <div className="page-hero__media">
        <Parallax speed={0.14}><Img k={image} alt="" eager sizes="100vw" cover /></Parallax>
      </div>
      <div className="page-hero__shade" />
      <div className="container page-hero__inner">
        <motion.nav className="crumbs" aria-label="Breadcrumb" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.5 }}>
          <Link to="/">Home</Link>
          {crumbs.map((c) => <React.Fragment key={c}><span aria-hidden="true">/</span><span>{c}</span></React.Fragment>)}
          <span aria-hidden="true">/</span><span aria-current="page">{title}</span>
        </motion.nav>
        <SplitText as={`h${level}`} text={title} className="page-hero__title" immediate delay={0.45} />
        {children && <Reveal delay={0.8} y={20}>{children}</Reveal>}
      </div>
      <motion.div className="page-hero__quilt" initial={{ opacity: 0, rotate: -30, scale: 0.6 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} transition={{ duration: 1.2, ease, delay: 0.6 }}>
        <Quilt size={110} />
      </motion.div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, level = 2, center = false, light = false, className = '' }) {
  return (
    <div className={`section-head ${center ? 'is-center' : ''} ${light ? 'is-light' : ''} ${className}`}>
      {eyebrow && <Reveal as={`h${level}`} className="eyebrow" y={16}>{eyebrow}</Reveal>}
      <SplitText as={`h${level}`} text={title} className="display" />
    </div>
  );
}
