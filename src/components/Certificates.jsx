import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import { certificates } from '../data/profile';
import { lockScroll } from '../motion/scroll';
import './certificates.css';

const images = import.meta.glob('../assets/certificates/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });
const imageFor = (name) => images[`../assets/certificates/${name}`];

// Names scroll past on the left; the preview stays pinned on the right and
// follows whichever name is in the middle of the screen (or under the
// mouse). Click to open the full certificate.
export default function Certificates() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(null);
  const listRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const items = [...(listRef.current?.querySelectorAll('[data-i]') || [])];
    if (!items.length) return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: '-48% 0px -48% 0px' },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (open === null) return undefined;
    lockScroll(true);
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!certificates.length) return null;
  const c = certificates[active];

  return (
    <section className="section certs" id="certificates" aria-labelledby="certs-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="certs-title">Certificates</h2>
          <p>{certificates.length > 1 ? 'Hover or scroll to preview. ' : ''}Click to see it full size.</p>
        </Reveal>
        <div className={`certs-grid ${certificates.length < 3 ? "is-few" : ""}`}>
          <ol className="certs-list" ref={listRef}>
            {certificates.map((x, i) => (
              <li key={x.title} data-i={i}>
                <button
                  type="button"
                  className={`cert-name ${i === active ? 'is-active' : ''}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setOpen(i)}
                >
                  <span className="cert-title">{x.title}</span>
                  <span className="cert-sub">
                    {x.issuer}, {x.date}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="certs-stage">
            <button type="button" className="cert-preview" onClick={() => setOpen(active)} aria-label={`Open ${c.title}`}>
              {certificates.map((x, i) => (
                <img key={x.title} src={imageFor(x.image)} alt="" className={i === active ? 'is-on' : ''} />
              ))}
              <span className="cert-caption">
                <strong>{c.title}</strong>
                <span>
                  {c.issuer}, {c.date}
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {open !== null && (
        <div className="cert-modal" role="dialog" aria-modal="true" aria-label={certificates[open].title} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={imageFor(certificates[open].image)} alt={`${certificates[open].title} certificate`} />
            <figcaption>
              <span>
                <strong>{certificates[open].title}</strong> · {certificates[open].issuer}, {certificates[open].date}
              </span>
              <span className="cert-actions">
                {certificates[open].url && (
                  <a className="link" href={certificates[open].url} target="_blank" rel="noopener noreferrer">
                    Verify
                  </a>
                )}
                <button type="button" ref={closeRef} onClick={() => setOpen(null)}>
                  Close
                </button>
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
