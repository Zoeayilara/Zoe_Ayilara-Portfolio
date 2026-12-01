import { useEffect, useMemo, useRef } from 'react';
import Reveal from './Reveal';
import Count from './Count';
import { works, stack, infera } from '../data/profile';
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
        <Reveal className="about-side">
          <h2 id="about-title">About me</h2>
          <ul className="now">
            <li>
              <span>Studying</span>
              <strong>Computer Science, final year</strong>
            </li>
            <li>
              <span>Building</span>
              <strong>Backends for clients and my own products</strong>
            </li>
            <li>
              <span>Leading</span>
              <strong>NACOS hardware unit, Bowen</strong>
            </li>
            <li>
              <span>Open to</span>
              <strong>Contracts, freelance, internships</strong>
            </li>
          </ul>
        </Reveal>

        <div className="about-copy">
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
            I’ve taught classmates OOP and graph theory, which is mostly how I learned to explain a
            system in plain words. That habit shows up in every handover I write.
          </p>
        </div>
      </div>
    </section>
  );
}
