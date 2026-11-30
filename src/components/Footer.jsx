import React from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, Mail, MapPin, Phone, ArrowUp } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { CAMPGROUND_LOGO, LOGO, contact, copyright, credit, nav, rooms } from '../data/site.js';
import { img } from '../lib/media.js';
import { scrollToTop } from '../lib/lenis.js';
import Quilt from './Quilt.jsx';

export default function Footer() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], ['12%', '0%']);
  const rotate = useTransform(scrollYProgress, [0, 1], [-90, 0]);
  const pages = nav.filter((n) => n.to);
  const book = nav.find((n) => n.href);

  return (
    <footer className="footer" ref={ref}>
      <div className="container footer__grid">
        <div className="footer__brand">
          <img className="footer__logo" src={img(LOGO).src} alt="Der Ruhe Blatz Motel (The Rest Place)" width="232" height="124" loading="lazy" />
          <img className="footer__partner" src={img(CAMPGROUND_LOGO).png || img(CAMPGROUND_LOGO).src} alt="Shipshewana Campground South Park" width="300" height="138" loading="lazy" />
        </div>
        <div>
          <p className="footer__title">Explore</p>
          <ul className="footer__links">
            {pages.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
            <li><a href={book.href} target="_blank" rel="noopener">{book.label} <ArrowUpRight size={14} /></a></li>
          </ul>
        </div>
        <div>
          <p className="footer__title">Rooms</p>
          <ul className="footer__links">
            {rooms.map((r) => <li key={r.to}><Link to={r.to}>{r.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="footer__title">Contact</p>
          <ul className="footer__contact">
            <li><MapPin size={16} /><a href={contact.mapLink} target="_blank" rel="noopener">{contact.addressLines[0]}<br />{contact.addressLines[1]}</a></li>
            <li><Phone size={16} /><a href={contact.phoneHref}>{contact.phoneHeader}</a></li>
            <li><Mail size={16} /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="footer__wordmark" aria-hidden="true">
        <motion.span style={{ x }}>The Rest Place</motion.span>
        <motion.span className="footer__quilt" style={{ rotate }}><Quilt size={120} /></motion.span>
      </div>

      <div className="container footer__bottom">
        <p><span>{copyright}</span> <span>{credit}</span></p>
        <button className="footer__top" onClick={() => scrollToTop(false)} aria-label="Back to top"><ArrowUp size={18} /></button>
      </div>
    </footer>
  );
}
