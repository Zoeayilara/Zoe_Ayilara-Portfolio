import Reveal from './Reveal';
import { education } from '../data/profile';
import './education.css';

export default function Education() {
  return (
    <section className="section" id="education" aria-labelledby="edu-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="edu-title">Education</h2>
          <p>Where the fundamentals came from.</p>
        </Reveal>
        <ol className="edu">
          {education.map((e, i) => (
            <Reveal as="li" key={e.school} className="edu-item spot" delay={i * 90}>
              <span className="edu-badge mono" aria-hidden="true">
                {e.short}
              </span>
              <div className="edu-body">
                <div className="edu-top">
                  <h3>{e.school}</h3>
                  <span className={`edu-status ${/final|progress/i.test(e.status) ? 'is-live' : ''}`}>
                    {/final|progress/i.test(e.status) && <span className="pulse" aria-hidden="true" />}
                    {e.status}
                  </span>
                </div>
                <p className="edu-award">
                  {e.award} <span className="mono">{e.when}</span>
                </p>
                <p className="edu-note">{e.note}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
