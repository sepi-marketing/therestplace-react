import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ChevronDown, Mail, Menu, Phone, X, ArrowUpRight, MapPin } from 'lucide-react';
import { contact, nav, LOGO } from '../data/site.js';
import { img } from '../lib/media.js';
import { lockScroll } from '../lib/lenis.js';
import { findRoute } from '../routes.js';
import { ease } from './Motion.jsx';

function Dropdown({ item, pathname }) {
  const [open, setOpen] = useState(false);
  const active = item.children.some((c) => c.to === pathname);
  const timer = useRef();
  const show = () => { clearTimeout(timer.current); setOpen(true); };
  const hide = () => { timer.current = setTimeout(() => setOpen(false), 140); };
  return (
    <li className={`nav__item has-children ${active ? 'is-active' : ''}`} onMouseEnter={show} onMouseLeave={hide}
      onFocus={show} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}>
      <button className="nav__link" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)}>
        {item.label} <ChevronDown size={14} className="nav__chev" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul className="nav__menu" initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }} transition={{ duration: 0.28, ease }}>
            {item.children.map((c, i) => (
              <li key={c.to}>
                <NavLink to={c.to} onClick={() => setOpen(false)}>
                  <span className="nav__menu-num">0{i + 1}</span>{c.label}<ArrowUpRight size={15} />
                </NavLink>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

function MobileMenu({ open, onClose }) {
  useEffect(() => { lockScroll(open); return () => lockScroll(false); }, [open]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="mobile-menu" id="mobile-menu" initial={{ clipPath: 'circle(0% at 92% 5%)' }} animate={{ clipPath: 'circle(150% at 92% 5%)' }}
          exit={{ clipPath: 'circle(0% at 92% 5%)' }} transition={{ duration: 0.7, ease }} data-lenis-prevent>
          <motion.nav className="mobile-menu__nav" aria-label="Mobile" initial="hidden" animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } } }}>
            {nav.map((item) => (
              <motion.div key={item.label} className="mobile-menu__group" variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}>
                {item.to && <NavLink to={item.to} className="mobile-menu__big" onClick={onClose} end>{item.label}</NavLink>}
                {item.href && <a href={item.href} className="mobile-menu__big is-book" target="_blank" rel="noopener">{item.label} <ArrowUpRight size={26} /></a>}
                {item.children && (
                  <>
                    <span className="mobile-menu__label">{item.label}</span>
                    {item.children.map((c) => <NavLink key={c.to} to={c.to} className="mobile-menu__small" onClick={onClose}>{c.label}</NavLink>)}
                  </>
                )}
              </motion.div>
            ))}
          </motion.nav>
          <div className="mobile-menu__foot">
            <a href={contact.phoneHref}><Phone size={16} /> {contact.phoneHeader}</a>
            <a href={`mailto:${contact.email}`}><Mail size={16} /> {contact.email}</a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 520 && y > prev + 4 && !open);
    if (y < prev - 4) setHidden(false);
  });
  useEffect(() => setOpen(false), [pathname]);
  // Inner pages open on a dark photo hero: light header text until the page scrolls.
  const route = findRoute(pathname);
  const onDark = route && route.page !== 'home' && route.page !== 'redirect';

  return (
    <>
      <motion.header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''} ${onDark ? 'on-dark' : ''}`}
        animate={{ y: hidden ? '-110%' : '0%' }} transition={{ duration: 0.45, ease }}>
        <div className="topbar">
          <div className="container topbar__inner">
            <a href={contact.phoneHref}><Phone size={14} /> {contact.phoneHeader}</a>
            <span className="topbar__addr"><MapPin size={14} /> Shipshewana, IN</span>
            <a href={`mailto:${contact.email}`}><Mail size={14} /> {contact.email}</a>
          </div>
        </div>
        <div className="container mainbar">
          <Link to="/" className="brand" aria-label="Der Ruhe Blatz Motel — home">
            <img src={img(LOGO).src} alt="Der Ruhe Blatz Motel (The Rest Place)" width="232" height="124" />
          </Link>
          <nav className="nav" aria-label="Main">
            <ul>
              {nav.map((item) => {
                if (item.children) return <Dropdown key={item.label} item={item} pathname={pathname} />;
                if (item.href) return <li key={item.label} className="nav__item"><a className="nav__link nav__book" href={item.href} target="_blank" rel="noopener">{item.label} <ArrowUpRight size={15} /></a></li>;
                return <li key={item.label} className="nav__item"><NavLink to={item.to} className="nav__link" end>{item.label}</NavLink></li>;
              })}
            </ul>
          </nav>
          <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </motion.header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
