import { profile } from '../data/profile';
import './footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p className="footer-big" aria-hidden="true">
          Let’s build something.
        </p>
        <div className="footer-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. Designed and built by me.
          </p>
          <nav aria-label="Elsewhere" className="footer-links">
            <a className="link" href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a className="link" href={`mailto:${profile.email}`}>
              Email
            </a>
            <a className="link" href={profile.resume} target="_blank" rel="noopener noreferrer">
              CV
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
