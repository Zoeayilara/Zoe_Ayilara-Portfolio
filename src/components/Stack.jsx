import Reveal from './Reveal';
import Logo from './Logo';
import IconSphere from './IconSphere';
import { capabilities, allTechLabels } from '../data/profile';
import './stack.css';

export default function Stack() {
  return (
    <section className="section skills" id="stack" aria-labelledby="stack-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="stack-title">Skills</h2>
          <p>The tools I reach for, and what I actually use them to build.</p>
        </Reveal>
        <div className="skills-grid">
          <Reveal className="sphere-wrap">
            <IconSphere />
          </Reveal>
          <ol className="caps">
            {capabilities.map((c, i) => (
              <Reveal as="li" key={c.title} className="cap spot" delay={i * 60}>
                <span className="cap-n">{String(i + 1).padStart(2, '0')}</span>
                <div className="cap-body">
                  <h3>{c.title}</h3>
                  <p>{c.blurb}</p>
                  <div className="cap-tools">
                    {c.tech.map((id) => (
                      <span key={id} className="tool">
                        <Logo id={id} size={16} />
                        {allTechLabels[id]}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
