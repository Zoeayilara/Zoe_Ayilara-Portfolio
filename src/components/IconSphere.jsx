import { useEffect, useRef } from 'react';
import Logo from './Logo';
import { allTechLabels } from '../data/profile';

// A globe of tech logos that turns on its own. Drag (or swipe) to spin it;
// it keeps the momentum and eases back to a slow drift.
const ids = [
  'node', 'express', 'django', 'fastapi', 'flask', 'python', 'postgres', 'mysql', 'sqlite', 'prisma',
  'firebase', 'docker', 'git', 'react', 'typescript', 'javascript', 'tailwind', 'html', 'postman',
  'render', 'mixpanel', 'huggingface', 'gcal', 'resend', 'netlify', 'github',
];
const labels = { huggingface: 'Hugging Face', gcal: 'Google Calendar', resend: 'Resend', netlify: 'Netlify', github: 'GitHub' };

export default function IconSphere() {
  const boxRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    const items = [...box.querySelectorAll('.sph-item')];
    const n = items.length;
    // Fibonacci sphere: evenly spread points
    const pts = items.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = i * Math.PI * (3 - Math.sqrt(5));
      return [Math.cos(t) * r, y, Math.sin(t) * r];
    });
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ax = 0.35;
    let ay = 0;
    let vx = 0;
    let vy = reduced ? 0 : 0.0032;
    let drag = null;
    let raf = 0;
    let visible = true;

    const render = () => {
      const R = box.clientWidth * 0.4;
      const cx = Math.cos(ax);
      const sx = Math.sin(ax);
      const cy = Math.cos(ay);
      const sy = Math.sin(ay);
      for (let i = 0; i < n; i++) {
        const [x0, y0, z0] = pts[i];
        // rotate around Y then X
        const x1 = x0 * cy + z0 * sy;
        const z1 = -x0 * sy + z0 * cy;
        const y2 = y0 * cx - z1 * sx;
        const z2 = y0 * sx + z1 * cx;
        const depth = (z2 + 1) / 2; // 0 back, 1 front
        const s = 0.55 + depth * 0.65;
        const el = items[i];
        el.style.transform = `translate3d(${x1 * R}px, ${y2 * R}px, 0) scale(${s})`;
        el.style.opacity = String(0.25 + depth * 0.75);
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.filter = depth < 0.35 ? `blur(${(0.35 - depth) * 4}px)` : '';
      }
    };

    const tick = () => {
      raf = 0;
      if (!drag) {
        ay += vy;
        ax += vx;
        // ease back to a gentle drift
        vy += ((reduced ? 0 : 0.0032) - vy) * 0.02;
        vx += (0 - vx) * 0.03;
      }
      render();
      if (visible && !reduced) raf = requestAnimationFrame(tick);
    };

    const down = (e) => {
      drag = { x: e.clientX, y: e.clientY, t: performance.now() };
      box.setPointerCapture(e.pointerId);
      box.classList.add('is-drag');
    };
    const move = (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      ay += dx * 0.008;
      ax -= dy * 0.008;
      vy = dx * 0.0016;
      vx = -dy * 0.0016;
      drag = { x: e.clientX, y: e.clientY };
      render();
    };
    const up = () => {
      drag = null;
      box.classList.remove('is-drag');
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };

    render();
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !raf && !reduced) raf = requestAnimationFrame(tick);
    });
    io.observe(box);
    box.addEventListener('pointerdown', down);
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerup', up);
    box.addEventListener('pointercancel', up);
    const ro = new ResizeObserver(render);
    ro.observe(box);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      box.removeEventListener('pointerdown', down);
      box.removeEventListener('pointermove', move);
      box.removeEventListener('pointerup', up);
      box.removeEventListener('pointercancel', up);
    };
  }, []);

  return (
    <div className="sphere" ref={boxRef} role="img" aria-label="Spinning globe of the tools I use. Drag to spin it.">
      <div className="sph-glow" aria-hidden="true" />
      {ids.map((id) => (
        <span key={id} className="sph-item" aria-hidden="true">
          <span className="sph-chip">
            <Logo id={id} size={30} />
          </span>
          <span className="sph-label">{labels[id] || allTechLabels[id]}</span>
        </span>
      ))}
      <span className="sph-hint">Drag to spin</span>
    </div>
  );
}
