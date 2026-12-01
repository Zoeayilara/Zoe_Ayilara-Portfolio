import { useCallback, useEffect, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Work from './components/Work';
import Experience from './components/Experience';
import Stack from './components/Stack';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Terminal from './components/Terminal';
import Boot, { shouldBoot } from './components/Boot';
import Certificates from './components/Certificates';
import Education from './components/Education';
import { initScroll, scrollToId } from './motion/scroll';
import { initSpotlight, initMagnetic } from './motion/pointer';
import { watchSystemTheme } from './motion/theme';

const isTyping = (el) =>
  el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);

export default function App() {
  const [termOpen, setTermOpen] = useState(false);
  const [prefill, setPrefill] = useState(null);
  const [booting, setBooting] = useState(shouldBoot);
  const [ready, setReady] = useState(() => !shouldBoot());

  const openTerminal = useCallback(() => setTermOpen(true), []);
  const closeTerminal = useCallback(() => setTermOpen(false), []);

  useEffect(() => {
    initScroll();
    initSpotlight();
    initMagnetic();
    watchSystemTheme();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '`' && !isTyping(document.activeElement) && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setTermOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const hire = useCallback(() => {
    setPrefill({
      text: 'Hi Zoe, I’d like to talk about hiring you for a backend project. Here’s what we’re building: ',
      at: Date.now(),
    });
    setTimeout(() => scrollToId('contact'), 150);
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      {booting && (
        <Boot
          onLeave={() => setReady(true)}
          onDone={() => setBooting(false)}
        />
      )}
      <Nav onTerminal={openTerminal} />
      <main id="main" aria-busy={!ready}>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Stack />
        <Work />
        <Experience />
        <Certificates />
        <Education />
        <Contact prefill={prefill} />
      </main>
      <Footer />
      <Terminal open={termOpen} onClose={closeTerminal} onHire={hire} />
    </>
  );
}
