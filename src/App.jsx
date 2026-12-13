import { useEffect, useRef } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import Header from './components/Header';
import Hero from './components/Hero';
import FilmReelStrip from './components/FilmReelStrip';
import ProjectScope from './components/ProjectScope';
import ProblemBanner from './components/ProblemBanner';
import ResearchModules from './components/ResearchModules';
import Methodology from './components/Methodology';
import Technologies from './components/Technologies';
import Milestones from './components/Milestones';
import Downloads from './components/Downloads';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Frame-locked Lenis + GSAP ticker synchronization & smooth hash anchor routing.
 */
const LenisGsapBridge = () => {
  const lenis = useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    if (!lenis) return undefined;

    const update = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      lenis.scrollTo(target, { offset: -72, duration: 1.1 });
    };

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    const timer = window.setTimeout(refresh, 400);

    document.addEventListener('click', handleAnchorClick);

    return () => {
      gsap.ticker.remove(update);
      window.removeEventListener('load', refresh);
      window.clearTimeout(timer);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, [lenis]);

  return null;
};

const App = () => {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray('.reveal-up');
        gsap.set(items, { y: 26, opacity: 0 });

        ScrollTrigger.batch(items, {
          start: 'top 95%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.07,
              ease: 'power3.out',
              overwrite: true,
              clearProps: 'transform,opacity',
            }),
          onEnterBack: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.04,
              ease: 'power2.out',
              overwrite: true,
              clearProps: 'transform,opacity',
            }),
          onLeave: (batch) =>
            gsap.set(batch, {
              y: 0,
              opacity: 1,
              clearProps: 'transform,opacity',
            }),
        });

        ScrollTrigger.refresh();
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <ReactLenis
      root
      autoRaf={false}
      options={{ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 }}
    >
      <LenisGsapBridge />
      <div ref={rootRef} className="relative min-h-screen bg-carbon">
        <Header />

        <main>
          <Hero />
          <FilmReelStrip />
          <ProjectScope />
          <ProblemBanner />
          <ResearchModules />
          <Methodology />
          <Technologies />
          <Milestones />
          <Downloads />
          <Team />
          <Contact />
        </main>

        <Footer />
      </div>
    </ReactLenis>
  );
};

export default App;
