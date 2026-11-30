import React, { useEffect } from 'react';
import { useLocation, Navigate } from 'react-router';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { findRoute } from './routes.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import SmoothScroll, { ScrollProgress } from './components/SmoothScroll.jsx';
import AccessibilityTools from './components/AccessibilityTools.jsx';
import Quilt from './components/Quilt.jsx';
import { ease } from './components/Motion.jsx';
import { scrollToTop } from './lib/lenis.js';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Room from './pages/Room.jsx';
import Gallery from './pages/Gallery.jsx';
import Attractions from './pages/Attractions.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

const pages = { home: Home, about: About, room: Room, gallery: Gallery, attractions: Attractions, contact: Contact };

const useIsoLayoutEffect = typeof window !== 'undefined' ? React.useLayoutEffect : useEffect;

function Page({ children }) {
  // With AnimatePresence mode="wait" a page mounts only after the previous one has faded out,
  // so this is the moment to jump back to the top (also when the mobile menu had paused scrolling).
  useIsoLayoutEffect(() => { scrollToTop(true); }, []);
  return (
    <motion.main id="main" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.5, delay: 0.2 } }} exit={{ opacity: 0, transition: { duration: 0.3 } }}>
      {/* Page-change curtain: a navy panel with a quilt block that lifts away. */}
      <motion.div className="curtain" aria-hidden="true" initial={{ y: '0%' }} animate={{ y: '-100%' }} transition={{ duration: 0.9, ease, delay: 0.1 }}>
        <motion.div initial={{ opacity: 1, scale: 1, rotate: 0 }} animate={{ opacity: 0, scale: 0.7, rotate: 45 }} transition={{ duration: 0.45 }}>
          <Quilt size={88} />
        </motion.div>
      </motion.div>
      {children}
    </motion.main>
  );
}

export default function App() {
  const location = useLocation();
  const route = findRoute(location.pathname);

  useEffect(() => {
    document.title = route?.title || 'Page not found – Der Ruhe Blatz Motel';
  }, [route]);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <ScrollProgress />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <AnimatePresence mode="wait" initial={false}>
        {route?.page === 'redirect' ? <Navigate key="redirect" to={route.to} replace /> : (
          <Page key={location.pathname}>{route ? React.createElement(pages[route.page], { path: route.path }) : <NotFound />}</Page>
        )}
      </AnimatePresence>
      <Footer />
      <AccessibilityTools />
    </MotionConfig>
  );
}
