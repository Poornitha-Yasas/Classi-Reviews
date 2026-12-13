import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_CHAPTERS } from '../data/projectData';

gsap.registerPlugin(ScrollTrigger);

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const [scrolled, setScrolled] = useState(false);
  const timecodeRef = useRef(null);
  const progressBarRef = useRef(null);
  const drawerRef = useRef(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const progressTrigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${self.progress})`;
        }
        if (timecodeRef.current) {
          const totalFrames = Math.round(self.progress * 1440);
          const mins = String(Math.floor(totalFrames / 1440)).padStart(2, '0');
          const secs = String(Math.floor((totalFrames % 1440) / 24)).padStart(2, '0');
          const frames = String(totalFrames % 24).padStart(2, '0');
          timecodeRef.current.textContent = `TC ${mins}:${secs}:${frames}`;
        }
      },
    });

    const sectionTriggers = [];
    const allTargets = [{ href: '#home' }, ...NAV_CHAPTERS, { href: '#contact' }];
    allTargets.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (!el) return;
      sectionTriggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveHref(href),
          onEnterBack: () => setActiveHref(href),
        })
      );
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      progressTrigger.kill();
      sectionTriggers.forEach((st) => st.kill());
    };
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return undefined;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      gsap.set(drawer, { autoAlpha: 0, clipPath: 'inset(0% 0% 100% 0%)' });
      return undefined;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      if (reducedMotion) {
        gsap.set(drawer, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)' });
      } else {
        gsap.killTweensOf(drawer);
        gsap.fromTo(
          drawer,
          { autoAlpha: 1, clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power4.inOut' }
        );
        gsap.fromTo(
          drawer.querySelectorAll('.drawer-item'),
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.045,
            delay: 0.15,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    } else {
      document.body.style.overflow = '';
      if (reducedMotion) {
        gsap.set(drawer, { autoAlpha: 0, clipPath: 'inset(0% 0% 100% 0%)' });
      } else {
        gsap.killTweensOf(drawer);
        gsap.to(drawer, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.35,
          ease: 'power3.inOut',
          onComplete: () => gsap.set(drawer, { autoAlpha: 0 }),
        });
      }
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-carbon/95 backdrop-blur-md border-b border-ivory/10'
            : 'bg-gradient-to-b from-carbon/90 to-transparent border-b border-ivory/[0.06]'
        }`}
      >
        <div className="editorial-container h-16 sm:h-[72px] flex items-center justify-between gap-3">
          {/* Left: Cinema Brand */}
          <a href="#home" className="group inline-flex items-center gap-2.5 sm:gap-3 shrink-0">
            <span className="h-9 px-2 rounded-md bg-ivory flex items-center justify-center border border-blaze/60 transition-transform duration-300 group-hover:-rotate-2">
              <img
                src="/images/logo/icon.png"
                alt="ClassiReview logo"
                className="h-6 w-auto object-contain"
              />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display font-extrabold text-sm sm:text-lg tracking-tight text-ivory uppercase">
                Classi<span className="text-blaze">Review</span>
              </span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-ivory/50 uppercase mt-0.5 hidden xs:block sm:block">
                35mm Cinema AI
              </span>
            </div>
          </a>

          {/* Center: Editorial Chapter Navigation */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6" aria-label="Main navigation">
            {NAV_CHAPTERS.map((chapter) => {
              const isActive = activeHref === chapter.href;
              return (
                <a
                  key={chapter.href}
                  href={chapter.href}
                  className={`group relative py-1 font-mono text-xs uppercase tracking-[0.12em] whitespace-nowrap transition-colors ${
                    isActive ? 'text-blaze font-semibold' : 'text-ivory/75 hover:text-ivory'
                  }`}
                >
                  <span className="hidden xl:inline text-[10px] text-blaze/75 mr-1">{chapter.act}</span>
                  {chapter.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[2px] bg-blaze transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Live Scroll Timecode + Contact CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <span
              ref={timecodeRef}
              className="hidden xl:inline-flex items-center gap-2 font-mono text-[11px] tracking-wider text-ivory/70 bg-carbon-soft px-2.5 py-1 border border-ivory/10"
              aria-hidden="true"
            >
              TC 00:00:00
            </span>

            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 bg-blaze hover:bg-blaze-bright text-carbon font-display font-bold text-xs uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
            >
              <span>Inquire</span>
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center gap-2 px-3 py-2 border border-blaze/70 text-ivory font-mono text-xs uppercase tracking-widest hover:bg-blaze hover:text-carbon transition-colors"
              aria-expanded={menuOpen}
              aria-label="Toggle full-screen menu"
            >
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {/* Razor-thin GPU scroll progress hairline */}
        <div className="h-[2px] w-full bg-ivory/[0.06]" aria-hidden="true">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-blaze will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </header>

      {/* Full-Screen Orange-Accented Cinema Curtain Menu (Mobile) */}
      <div
        ref={drawerRef}
        data-lenis-prevent
        className="fixed inset-0 z-40 bg-carbon flex flex-col justify-between pt-24 pb-10 px-6 sm:px-10 overflow-y-auto opacity-0 invisible lg:hidden"
        style={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        aria-hidden={!menuOpen}
      >
        <div className="space-y-2 my-auto">
          <p className="drawer-item font-mono text-xs uppercase tracking-[0.25em] text-blaze mb-4">
            Reel Chapters — ClassiReview
          </p>
          {[
            { act: '00', label: 'Opening Frame', href: '#home' },
            ...NAV_CHAPTERS,
            { act: '08', label: 'Contact', href: '#contact' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="drawer-item flex items-baseline justify-between py-2.5 border-b border-ivory/10 group"
            >
              <span className="font-display font-bold text-2xl sm:text-3xl uppercase text-ivory group-hover:text-blaze transition-colors">
                {item.label}
              </span>
              <span className="font-mono text-xs text-blaze">ACT {item.act}</span>
            </a>
          ))}
        </div>

        <div className="drawer-item flex items-center justify-between text-xs font-mono text-ivory/50 pt-6 border-t border-ivory/10">
          <span>SLIIT • 2024</span>
          <span className="text-blaze">SRI LANKAN CINEMA AI</span>
        </div>
      </div>
    </>
  );
};

export default Header;
