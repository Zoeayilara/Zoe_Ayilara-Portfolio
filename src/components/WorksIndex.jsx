import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import { works, allTechLabels } from '../data/profile';
import './works.css';

const covers = import.meta.glob('../assets/covers/*.webp', { eager: true, import: 'default' });
const coverFor = (id) => covers[`../assets/covers/${id}.webp`];

// A numbered index of projects. With a mouse, a preview card follows the
// cursor and swaps to whichever row you're on. On touch screens each row
// shows its own thumbnail instead.
export default function WorksIndex() {
  const [active, setActive] = useState(null);
  const listRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    const card = cardRef.current;
    if (!list || !card || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pos = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let raf = 0;
    let running = false;
    const loop = () => {
      const k = reduced ? 1 : 0.16;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      const tilt = Math.max(-8, Math.min(8, (target.x - pos.x) * 0.06));
      card.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${tilt}deg)`;
      if (running) raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      // On wide screens the card rides in the gap between the summary and
      // the meta column, following the cursor vertically, so it never covers
      // the project name. On narrower screens it trails the cursor.
      const r = list.getBoundingClientRect();
      const lane = r.right - 320 - 190;
      target.x = r.width >= 1000 ? Math.max(lane, e.clientX + 40) : e.clientX + 40;
      target.y = e.clientY - 120;
      if (!running) {
        pos.x = target.x;
        pos.y = target.y;
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };
    const onLeave = () => {
      running = false;
      cancelAnimationFrame(raf);
      setActive(null);
    };
    list.addEventListener('pointermove', onMove);
    list.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      list.removeEventListener('pointermove', onMove);
      list.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="works">
      <Reveal className="works-head">
        <h3>More work</h3>
        <p>{works.length} more projects, newest first.</p>
      </Reveal>

      <ol className="works-list" ref={listRef}>
        {works.map((w, i) => {
          const href = w.live || w.repo;
          const Row = href ? 'a' : 'div';
          return (
            <Reveal as="li" key={w.id} delay={i * 60}>
              <Row
                className={`work-row ${active === w.id ? 'is-active' : ''}`}
                {...(href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {})}
                onPointerEnter={() => setActive(w.id)}
                onFocus={() => setActive(w.id)}
                onBlur={() => setActive(null)}
              >
                <span className="work-n mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="work-main">
                  <span className="work-name">{w.name}</span>
                  <span className="work-sum">{w.summary}</span>
                  {w.tech.length > 0 && (
                    <span className="work-tags">
                      {w.tech.map((t) => (
                        <span key={t}>{allTechLabels[t]}</span>
                      ))}
                    </span>
                  )}
                </span>
                <span className="work-meta">
                  <span>{w.kind}</span>
                  <span className="mono">{w.year}</span>
                  <span className="work-go">{w.live ? 'Open site' : w.repo ? 'View code' : 'Private repo'}</span>
                </span>
                <img className="work-thumb" src={coverFor(w.cover)} alt="" loading="lazy" width="800" height="600" />
              </Row>
              {w.repo && w.live && (
                <a className="work-code link mono" href={w.repo} target="_blank" rel="noopener noreferrer">
                  Code<span className="sr-only"> for {w.name}</span>
                </a>
              )}
            </Reveal>
          );
        })}
      </ol>

      <div className={`work-card ${active ? 'is-on' : ''}`} ref={cardRef} aria-hidden="true">
        {works.map((w) => (
          <img key={w.id} src={coverFor(w.cover)} alt="" className={active === w.id ? 'is-on' : ''} />
        ))}
      </div>
    </div>
  );
}
