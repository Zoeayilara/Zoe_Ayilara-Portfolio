import { useEffect, useMemo, useRef } from 'react';
import Reveal from './Reveal';
import Count from './Count';
import zoe from '../assets/zoe.webp';
import { profile, works, stack, infera } from '../data/profile';
import { onScroll, clamp } from '../motion/scroll';
import './about.css';

const story =
  'I’m Zoe, a final-year Computer Science student at Bowen University and the person on a team who ends up owning the API. I like the work most people skip: designing the schema before anyone draws a screen, making a dashboard load in one request instead of four, and finding the bug that made an endpoint quietly unreachable.';

// Words light up in reading order as the paragraph moves up the screen.
function ScrollLit({ text }) {
  const ref = useRef(null);
  const words = useMemo(() => text.split(' '), [text]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const spans = [...el.querySelectorAll('.w')];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      spans.forEach((s) => s.classList.add('lit'));
      return undefined;
    }
    let last = -1;
    return onScroll((y, vh) => {
      const r = el.getBoundingClientRect();
      const p = clamp((vh * 0.82 - r.top) / (r.height + vh * 0.35));
      const n = Math.round(p * spans.length);
      if (n === last) return;
      last = n;
      spans.forEach((s, i) => s.classList.toggle('lit', i < n));
    });
  }, [words]);

  return (
    <p className="lit-text" ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="w">
            {w}{' '}
          </span>
        ))}
      </span>
    </p>
  );
}

export default function About() {
  const projectCount = works.length + 1;
  const toolCount = stack.reduce((n, g) => n + g.items.length, 0);
  const stats = [
    { value: String(projectCount), label: 'projects on this page' },
    { value: infera.metrics[0].value, label: 'accuracy on Infera' },
    { value: `${toolCount}+`, label: 'tools I’ve shipped with' },
  ];

  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <Reveal className="portrait">
          <div className="portrait-frame spot spot-light">
            <img src={zoe} alt="Portrait of Zoe Ayilara" width="375" height="666" loading="lazy" decoding="async" />
            <span className="portrait-badge mono" aria-hidden="true">
              <span className="pulse" /> api
            </span>
          </div>
          <div className="portrait-cap">
            <strong>{profile.name}</strong>
            <span>Backend developer · Iwo, Nigeria</span>
          </div>
        </Reveal>

        <div className="about-copy">
          <Reveal as="div" className="section-head about-head">
            <h2 id="about-title">About</h2>
          </Reveal>
          <ScrollLit text={story} />
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dd>
                  <Count value={s.value.replace('+', '')} />
                  {s.value.endsWith('+') ? '+' : ''}
                </dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="about-more">
            Outside client work I run the hardware unit for NACOS at Bowen, and I’ve taught classmates
            OOP and graph theory, which is mostly how I learned to explain a system in plain words.
          </p>
        </div>
      </div>
    </section>
  );
}
