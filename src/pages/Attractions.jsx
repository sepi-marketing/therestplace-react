import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { attractions } from '../data/content.js';
import Img from '../components/Img.jsx';
import { PageHero, SectionHead } from '../components/Bits.jsx';
import { Reveal, ClipReveal } from '../components/Motion.jsx';

function Lines({ lines }) {
  return (
    <p>
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {i > 0 && <br />}
          {line.map((part, j) => typeof part === 'string' ? <React.Fragment key={j}>{part}</React.Fragment> : (
            <a key={j} href={part.href} target="_blank" rel="noopener noreferrer">{part.text}<ArrowUpRight size={13} className="ext" /></a>
          ))}
        </React.Fragment>
      ))}
    </p>
  );
}

export default function Attractions() {
  return (
    <>
      <PageHero title={attractions.title} image={attractions.bg} />
      <section className="section attractions">
        <div className="container">
          <SectionHead title={attractions.heading} center />
          <ol className="attr-list">
            {attractions.items.map((a, i) => (
              <li key={a.name} className={`attr ${i % 2 ? 'is-flip' : ''}`}>
                <ClipReveal className={`attr__media ${a.logo ? 'is-logo' : ''}`} from={i % 2 ? 'right' : 'left'}>
                  <Img k={a.img} alt={a.alt} sizes="(max-width: 900px) 100vw, 45vw" cover={!a.logo} />
                </ClipReveal>
                <Reveal className="attr__body" x={i % 2 ? -30 : 30} y={0}>
                  <span className="attr__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <p className="attr__name"><strong>{a.name}</strong></p>
                  <Lines lines={a.lines} />
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
