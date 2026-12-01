import { useEffect, useRef, useState } from 'react';
import { featured, works } from '../data/profile';
import './boot.css';

// First-visit intro. Blueprint dots fly in from the edges and assemble
// your name while a status line and counter run, then the dots burst
// apart and the curtain lifts onto the hero. Skippable at any point,
// once per session, never for reduced-motion users.
const KEY = 'zoe:booted';

export function shouldBoot() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

const steps = [
  'resolving dns  zoe.ayilara',
  'opening pool   postgres',
  `loading        ${works.length + 1} projects`,
  `registering    ${featured.endpoints.length} routes`,
  'warming cache',
  'ready',
];

const FILL_MS = 1500;
const HOLD_MS = 380;

export default function Boot({ onDone, onLeave }) {
  const canvasRef = useRef(null);
  const [pct, setPct] = useState(0);
  const [lin, setLin] = useState(0);
  const [phase, setPhase] = useState('build'); // build | burst | gone
  const finished = useRef(false);
  const burstAt = useRef(0);
  const btnRef = useRef(null);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* private mode */
    }
    burstAt.current = performance.now();
    setPhase('burst');
    setTimeout(() => {
      onLeave?.();
      setPhase('gone');
    }, 420);
    setTimeout(onDone, 1250);
  };

  useEffect(() => {
    btnRef.current?.focus({ preventScroll: true });
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let particles = [];
    let raf = 0;
    let t0 = 0;
    let cancelled = false;

    // Sample the name from an offscreen canvas into grid points.
    const build = () => {
      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const o = off.getContext('2d');
      const size = Math.min(w * (w < 700 ? 0.2 : 0.13), 190);
      o.fillStyle = '#fff';
      o.textAlign = 'center';
      o.textBaseline = 'middle';
      o.font = `850 ${size}px 'Schibsted Grotesk Variable', system-ui, sans-serif`;
      if (w < 700) {
        o.fillText('Zoe', w / 2, h * 0.42 - size * 0.48);
        o.fillText('Ayilara', w / 2, h * 0.42 + size * 0.48);
      } else {
        o.fillText('Zoe Ayilara', w / 2, h * 0.44);
      }
      const gap = w < 700 ? 5 : 6;
      const data = o.getImageData(0, 0, w, h).data;
      const pts = [];
      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          if (data[(y * w + x) * 4 + 3] > 140) pts.push([x, y]);
        }
      }
      particles = pts.map(([tx, ty]) => {
        // start on the page's dot grid, out towards the edges
        const a = Math.random() * Math.PI * 2;
        const d = Math.max(w, h) * (0.45 + Math.random() * 0.5);
        const sx = Math.round((w / 2 + Math.cos(a) * d) / 24) * 24;
        const sy = Math.round((h / 2 + Math.sin(a) * d) / 24) * 24;
        return {
          sx,
          sy,
          tx,
          ty,
          x: sx,
          y: sy,
          delay: (tx / w) * 380 + Math.random() * 260,
          vx: (tx - w / 2) * (0.6 + Math.random()) * 0.03 + (Math.random() - 0.5) * 6,
          vy: (ty - h * 0.44) * (0.6 + Math.random()) * 0.05 + (Math.random() - 0.5) * 6 - 2,
          hue: Math.random(),
        };
      });
    };

    const ease = (t) => 1 - Math.pow(1 - t, 4);

    const draw = (now) => {
      if (cancelled) return;
      if (!t0) t0 = now;
      const el = now - t0;
      ctx.clearRect(0, 0, w, h);

      if (!finished.current) {
        const p = Math.min(1, el / FILL_MS);
        setPct(Math.round(ease(p) * 100));
        setLin(p);
        if (el > FILL_MS + HOLD_MS) finish();
      }

      const bursting = burstAt.current > 0;
      const bt = bursting ? (now - burstAt.current) / 1000 : 0;

      for (const q of particles) {
        let a;
        if (!bursting) {
          const k = Math.min(1, Math.max(0, (el - q.delay) / 900));
          const e = ease(k);
          q.x = q.sx + (q.tx - q.sx) * e;
          q.y = q.sy + (q.ty - q.sy) * e;
          a = 0.25 + e * 0.75;
          // a soft shimmer once settled
          if (k >= 1) q.x += Math.sin(now / 260 + q.tx * 0.05) * 0.35;
        } else {
          q.x += q.vx * 1.6;
          q.y += q.vy * 1.6;
          q.vy += 0.35;
          a = Math.max(0, 1 - bt * 1.5);
        }
        if (a <= 0) continue;
        // mostly white, some cobalt and a few amber sparks
        ctx.fillStyle =
          q.hue < 0.72 ? `rgba(232,237,245,${a})` : q.hue < 0.96 ? `rgba(122,140,255,${a})` : `rgba(240,162,2,${a})`;
        ctx.fillRect(q.x - 1.3, q.y - 1.3, 2.6, 2.6);
      }

      if (!bursting || bt < 0.9) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (cancelled) return;
      build();
      raf = requestAnimationFrame(draw);
    };
    // Wait for the display font so the letters sample correctly.
    Promise.race([
      document.fonts?.load("850 120px 'Schibsted Grotesk Variable'") ?? Promise.resolve(),
      new Promise((ok) => setTimeout(ok, 600)),
    ]).then(start);

    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const step = pct >= 100 ? steps.length - 1 : Math.min(steps.length - 2, Math.floor(lin * (steps.length - 1)));

  return (
    <div className={`boot is-${phase}`} role="dialog" aria-label="Loading Zoe Ayilara's portfolio" onClick={finish}>
      <canvas ref={canvasRef} className="boot-canvas" aria-hidden="true" />
      <div className="boot-corner boot-tl mono" aria-hidden="true">
        <span className="boot-mark">za</span>
        <span>portfolio / v2.0</span>
      </div>
      <button
        type="button"
        ref={btnRef}
        className="boot-skip mono"
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
      >
        Skip intro
      </button>
      <div className="boot-bottom mono" aria-hidden="true">
        <div className="boot-status">
          <span className="boot-dot" />
          <span key={step} className="boot-step">
            {steps[step]}
          </span>
        </div>
        <div className="boot-pct">
          {String(pct).padStart(3, '0')}
          <span>%</span>
        </div>
      </div>
      <div className="boot-line" aria-hidden="true">
        <span style={{ transform: `scaleX(${pct / 100})` }} />
      </div>
      <div className="boot-tagline" aria-hidden="true">
        Backend developer. APIs, databases, the parts you don’t see.
      </div>
    </div>
  );
}
