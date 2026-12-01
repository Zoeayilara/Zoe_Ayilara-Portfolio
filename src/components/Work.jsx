import { useState } from 'react';
import Reveal from './Reveal';
import Logo from './Logo';
import WorksIndex from './WorksIndex';
import { featured } from '../data/profile';
import './work.css';

const features = [
  { area: 'dash', title: 'One-call dashboard', text: 'Stats, circles, streaks and upcoming tasks load together, so the screen renders once.' },
  { area: 'invite', title: 'Invites that work logged out', text: 'Anyone can preview a circle from a link before signing up. Invites also go out by email.' },
  { area: 'remind', title: 'Reminders on a budget', text: 'Tasks due in 24 hours and sessions in 30 minutes get reminders, on a schedule tuned to stay within free-tier limits.' },
  { area: 'cal', title: 'Google Calendar sync', text: 'Sessions and deadlines sync to Google Calendar through a secure sign-in flow.' },
  { area: 'cap', title: 'Member caps that hold', text: 'Circle limits are enforced on the server for every join, not just hidden in the UI.' },
];

function Mockup({ area }) {
  return (
    <div className={`mock area-${area || 'none'}`} aria-hidden="true">
      <div className="mock-bar">
        <span className="mock-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mock-url">studycircle</span>
      </div>
      <div className="mock-body">
        <aside className="mock-side">
          <span className="mock-logo">SC</span>
          {['#5b70ff', '#f0a202', '#46c08a', '#ff7a6b'].map((c) => (
            <span key={c} className="mock-circle" style={{ background: c }} />
          ))}
          <span className="mock-add" data-a="cap">+</span>
        </aside>
        <div className="mock-main">
          <p className="mock-hi">Good evening, Zoe</p>
          <div className="mock-stats" data-a="dash">
            <div>
              <strong>3</strong>
              <span>circles</span>
            </div>
            <div>
              <strong>4</strong>
              <span>tasks due</span>
            </div>
            <div className="streak">
              <strong>12</strong>
              <span>day streak</span>
            </div>
          </div>
          <div className="mock-cards">
            <div className="mock-card" data-a="dash">
              <span className="mock-k">Up next</span>
              <b>Graph theory past questions</b>
              <span className="mock-bar-p">
                <i style={{ width: '64%' }} />
              </span>
            </div>
            <div className="mock-card" data-a="cal">
              <span className="mock-k">
                <Logo id="gcal" size={12} /> Synced
              </span>
              <b>CSC 405 revision, 7:00 PM</b>
              <span className="mock-avatars">
                <i />
                <i />
                <i />
                <em>+3</em>
              </span>
            </div>
          </div>
          <div className="mock-invite" data-a="invite">
            <span>Invite link</span>
            <b>Compilers squad, 3 spots left</b>
            <span className="mock-btn">Join</span>
          </div>
          <div className="mock-limit" data-a="cap">
            <span>Members</span>
            <span className="mock-meter">
              <i style={{ width: '62%' }} />
            </span>
            <b>5 / 8</b>
          </div>
        </div>
      </div>
      <div className="mock-toast" data-a="remind">
        <span className="pulse" />
        Reminder sent: session starts in 30 min
      </div>
    </div>
  );
}

function Featured() {
  const [area, setArea] = useState(null);
  return (
    <article className="feature spot" aria-labelledby="feature-title">
      <div className="feature-copy">
        <p className="feature-kicker">Featured project, {featured.year}</p>
        <h3 id="feature-title">{featured.name}</h3>
        <p className="feature-summary">{featured.summary}</p>
        <ul className="feature-list" onMouseLeave={() => setArea(null)}>
          {features.map((f) => (
            <li key={f.area}>
              <button
                type="button"
                className={area === f.area ? 'is-on' : ''}
                onMouseEnter={() => setArea(f.area)}
                onFocus={() => setArea(f.area)}
                onClick={() => setArea(area === f.area ? null : f.area)}
                aria-pressed={area === f.area}
              >
                <strong>{f.title}</strong>
                <span>{f.text}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="feature-foot">
          <a className="btn btn-primary magnetic" href={featured.live} target="_blank" rel="noopener noreferrer">
            Open the live app
          </a>
          <span className="feature-stack">
            {['node', 'express', 'prisma', 'postgres', 'firebase', 'react'].map((id) => (
              <Logo key={id} id={id} size={20} title={id} />
            ))}
          </span>
        </div>
      </div>
      <div className="feature-visual">
        <Mockup area={area} />
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="work-title">Featured work</h2>
          <p>Things I’ve built and shipped, from a full product backend to sites for clients.</p>
        </Reveal>
        <Reveal>
          <Featured />
        </Reveal>
        <WorksIndex />
      </div>
    </section>
  );
}
