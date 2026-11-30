import React from 'react';
import { motion } from 'motion/react';
import { Expand } from 'lucide-react';
import { gallery } from '../data/content.js';
import Img from '../components/Img.jsx';
import { useLightbox } from '../components/Lightbox.jsx';
import { PageHero } from '../components/Bits.jsx';
import { ease } from '../components/Motion.jsx';

export default function Gallery() {
  const [lightbox, openAt] = useLightbox(gallery.items);
  return (
    <>
      <PageHero title={gallery.title} image="2024/05/SAM_0567-1024x768-1.jpg" />
      <section className="section gallery">
        <div className="container">
          <div className="masonry">
            {gallery.items.map((p, i) => (
              <motion.button key={p.k} className={`masonry__item ${i % 5 === 0 ? 'is-tall' : ''}`} onClick={() => openAt(i)} aria-label={`View photo: ${p.alt}`}
                initial={{ opacity: 0, y: 50, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, ease, delay: (i % 3) * 0.08 }}>
                <Img k={p.k} alt={p.alt} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw" cover />
                <span className="masonry__cap" aria-hidden="true"><span>{String(i + 1).padStart(2, '0')} / {gallery.items.length}</span><Expand size={16} /></span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
      {lightbox}
    </>
  );
}
