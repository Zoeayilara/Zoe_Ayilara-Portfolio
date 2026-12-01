import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useReducedMotion';

// Counts a metric up from zero the first time it scrolls into view.
export default function Count({ value }) {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView();
  const target = parseFloat(value);
  const decimals = (value.split('.')[1] || '').replace(/\D/g, '').length;
  const suffix = value.replace(/[\d.]/g, '');
  const [n, setN] = useState(reduced ? target : 0);
  useEffect(() => {
    if (!inView || reduced) return undefined;
    let raf;
    const t0 = performance.now();
    const dur = 1400;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      setN(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, target]);
  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {n.toFixed(decimals)}
        {suffix}
      </span>
    </span>
  );
}

