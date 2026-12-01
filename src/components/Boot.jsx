import { useEffect, useRef, useState } from 'react';
import { featured, works, capabilities } from '../data/profile';
import './boot.css';

// A short server-boot sequence on the first visit of a session.
// Skippable with the button, Enter, Escape or a click; never shown to
// people who prefer reduced motion.
const KEY = 'zoe:booted';

export function shouldBoot() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

const lines = [
  ['mount', '/zoe'],
  ['connect', 'postgres://portfolio'],
  ['load', `${works.length + 1} projects`],
  ['register', `${featured.endpoints.length} StudyCircle routes`],
  ['index', `${capabilities.length} capability modules`],
  ['listen', ':443'],
];

export default function Boot({ onDone, onLeave }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const done = useRef(false);
  const btn = useRef(null);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* private mode */
    }
    setLeaving(true);
    onLeave?.();
    setTimeout(onDone, 700);
  };

  useEffect(() => {
    btn.current?.focus({ preventScroll: true });
    const t0 = performance.now();
    const dur = 1900;
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      // ease-in-out with a small stall near 70% so it reads as real work
      const eased = p < 0.6 ? p * 1.15 : p < 0.8 ? 0.69 + (p - 0.6) * 0.25 : 0.74 + (p - 0.8) * 1.3;
      setPct(Math.min(100, Math.round(eased * 100)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(finish, 280);
    };
    raf = requestAnimationFrame(tick);
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') finish();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shown = Math.floor((pct / 100) * (lines.length + 0.5));

  return (
    <div className={`boot ${leaving ? 'is-leaving' : ''}`} role="dialog" aria-label="Loading" onClick={finish}>
      <div className="boot-inner mono">
        <p className="boot-title">
          <span className="boot-mark">za</span> booting zoe.ayilara
        </p>
        <ol className="boot-log" aria-hidden="true">
          {lines.slice(0, shown).map(([verb, what]) => (
            <li key={verb}>
              <span className="ok">[ ok ]</span> {verb} <span className="what">{what}</span>
            </li>
          ))}
        </ol>
        <div className="boot-bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
        <div className="boot-foot">
          <span className="boot-pct" aria-live="off">
            {String(pct).padStart(3, ' ')}%
          </span>
          <button type="button" ref={btn} onClick={(e) => (e.stopPropagation(), finish())}>
            Skip intro
          </button>
        </div>
      </div>
    </div>
  );
}
