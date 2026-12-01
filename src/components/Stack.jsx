import { useState } from 'react';
import Reveal from './Reveal';
import { capabilities, allTechLabels } from '../data/profile';
import { usage, projectsUsing } from '../data/usage';
import './stack.css';

const SEGMENTS = 6;

export default function Stack() {
  const [selected, setSelected] = useState('express');
  const label = allTechLabels[selected];
  const used = usage[selected] || [];
  const max = Math.max(...capabilities.map((c) => projectsUsing(c.tech).length), 1);

  return (
    <section className="section" id="stack" aria-labelledby="stack-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="stack-title">Capabilities</h2>
          <p>What I build with, grouped the way I think about a system. Tap any tool to see where it’s used.</p>
        </Reveal>

        <div className="caps">
          {capabilities.map((c, i) => {
            const n = projectsUsing(c.tech).length;
            const filled = Math.max(1, Math.round((n / max) * SEGMENTS));
            return (
              <Reveal as="article" key={c.path} className="cap spot" delay={(i % 3) * 70}>
                <header className="cap-head">
                  <span className="cap-path mono">{c.path}</span>
                  <span className="cap-meter" aria-label={`Used in ${n} ${n === 1 ? 'project' : 'projects'} on this page`}>
                    {Array.from({ length: SEGMENTS }, (_, s) => (
                      <i key={s} className={s < filled ? 'on' : ''} style={{ '--s': s }} />
                    ))}
                  </span>
                </header>
                <h3>{c.title}</h3>
                <p>{c.blurb}</p>
                <div className="chips">
                  {c.tech.map((id) => (
                    <button
                      key={id}
                      type="button"
                      className="chip"
                      aria-pressed={selected === id}
                      onClick={() => setSelected(id)}
                    >
                      {allTechLabels[id]}
                    </button>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="usage on-dark" aria-live="polite">
          <div className="usage-q mono">
            <span className="prompt">$</span> grep -r &quot;{label}&quot; ./zoe
          </div>
          <div className="usage-a mono" key={selected}>
            {used.length ? (
              <>
                {used.map((u) => (
                  <span key={u} className="hit">
                    {u}
                  </span>
                ))}
                <span className="sum">
                  {used.length} {used.length === 1 ? 'match' : 'matches'}
                </span>
              </>
            ) : (
              <span className="none">No project on this page uses {label} yet. Ask me where I’ve used it.</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
