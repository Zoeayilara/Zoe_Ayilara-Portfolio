import { useEffect, useRef } from 'react';
import Logo from './Logo';
import zoe from '../assets/zoe.webp';
import { profile } from '../data/profile';
import { onScroll, clamp } from '../motion/scroll';
import './hero.css';

const inner = ['node', 'django', 'postgres', 'react', 'python', 'docker'];
const outer = ['express', 'fastapi', 'prisma', 'firebase', 'typescript', 'git', 'mysql', 'render'];

function Ring({ ids, className }) {
  return (
    <div className={`ring ${className}`} aria-hidden="true">
      {ids.map((id, i) => (
        <span key={id} className="orb" style={{ '--a': `${(360 / ids.length) * i}deg` }}>
          <span className="orb-chip">
            <Logo id={id} size={22} />
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Hero({ ready = true }) {
  const heroRef = useRef(null);
  const copyRef = useRef(null);
  const orbitRef = useRef(null);

  // A soft light follows the cursor, and the orbit leans towards it.
  useEffect(() => {
    const hero = heroRef.current;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!hero || !fine || reduced) return undefined;
    let raf = 0;
    let e = null;
    const onMove = (ev) => {
      e = ev;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = hero.getBoundingClientRect();
        hero.style.setProperty('--gx', `${e.clientX - r.left}px`);
        hero.style.setProperty('--gy', `${e.clientY - r.top}px`);
        const o = orbitRef.current;
        if (o) {
          const or = o.getBoundingClientRect();
          const dx = (e.clientX - (or.left + or.width / 2)) / or.width;
          const dy = (e.clientY - (or.top + or.height / 2)) / or.height;
          o.style.setProperty('--rx', `${clamp(-dy * 10, -10, 10)}deg`);
          o.style.setProperty('--ry', `${clamp(dx * 12, -12, 12)}deg`);
        }
      });
    };
    hero.addEventListener('pointermove', onMove, { passive: true });
    return () => hero.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    return onScroll((y, vh) => {
      const p = clamp(y / (vh * 0.9));
      if (copyRef.current) {
        copyRef.current.style.transform = `translate3d(0, ${p * -50}px, 0)`;
        copyRef.current.style.opacity = String(1 - p * 0.8);
      }
      if (orbitRef.current) orbitRef.current.style.setProperty('--sy', `${p * 60}px`);
    });
  }, []);

  return (
    <section ref={heroRef} className={`hero ${ready ? 'is-ready' : 'is-waiting'}`} id="top" aria-labelledby="hero-name">
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy" ref={copyRef}>
          <p className="hero-hello">
            <span className="wave" aria-hidden="true" />
            Hi, I’m Zoe. Welcome to my portfolio.
          </p>
          <h1 id="hero-name" className="hero-name">
            <span className="line">
              <span>Backend</span>
            </span>
            <span className="line">
              <span>developer.</span>
            </span>
          </h1>
          <p className="hero-tagline">{profile.tagline}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-cta">
            <a className="btn btn-primary magnetic" href="#work">
              See my work
            </a>
            <a className="btn btn-ghost magnetic" href="#contact">
              Hire me
            </a>
            <a className="btn btn-text" href={profile.resume} target="_blank" rel="noopener noreferrer">
              Download CV
            </a>
          </div>
        </div>

        <div className="orbit" ref={orbitRef}>
          <div className="orbit-tilt">
            <Ring ids={outer} className="ring-outer" />
            <Ring ids={inner} className="ring-inner" />
            <div className="orbit-core">
              <img src={zoe} alt="Zoe Ayilara" width="375" height="666" fetchpriority="high" />
            </div>
            <span className="orbit-tag orbit-tag-a">
              <span className="pulse" aria-hidden="true" /> Open to work
            </span>
            <span className="orbit-tag orbit-tag-b">Based in Nigeria</span>
          </div>
        </div>
      </div>
    </section>
  );
}
