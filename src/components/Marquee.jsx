import Logo from './Logo';
import { allTechLabels } from '../data/profile';
import './marquee.css';

const rowA = ['node', 'express', 'django', 'fastapi', 'flask', 'postgres', 'mysql', 'prisma', 'firebase', 'docker'];
const rowB = ['python', 'javascript', 'typescript', 'react', 'tailwind', 'html', 'git', 'postman', 'render', 'mixpanel'];

function Row({ ids, reverse }) {
  const items = [...ids, ...ids];
  return (
    <div className={`mq-row ${reverse ? 'is-reverse' : ''}`}>
      <div className="mq-track">
        {items.map((id, i) => (
          <span className="mq-item" key={`${id}-${i}`} aria-hidden={i >= ids.length}>
            <Logo id={id} size={26} />
            {allTechLabels[id]}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="marquee" aria-label="Tools I work with">
      <Row ids={rowA} />
      <Row ids={rowB} reverse />
    </section>
  );
}
