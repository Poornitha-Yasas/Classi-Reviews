import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const frameRef = useRef(null);
  const reticleRef = useRef(null);
  const coordsRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        tl.from('.hero-meta', {
          y: 16,
          opacity: 0,
          duration: 0.55,
          clearProps: 'transform,opacity',
        })
          .from(
            '.hero-title-line',
            {
              yPercent: 110,
              duration: 0.88,
              stagger: 0.09,
              clearProps: 'transform',
            },
            '-=0.3'
          )
          .from(
            '.hero-cinema-frame',
            {
              clipPath: 'inset(10% 0% 10% 0%)',
              opacity: 0,
              duration: 0.95,
              ease: 'power3.out',
              clearProps: 'clipPath,opacity',
            },
            '-=0.5'
          )
          .from(
            '.hero-bottom-bar',
            {
              y: 18,
              opacity: 0,
              duration: 0.6,
              clearProps: 'transform,opacity',
            },
            '-=0.45'
          );

        // Safe parallax bleed: constant scale 1.2 guarantees zero top/bottom detachment across yPercent -7..+7
        gsap.fromTo(
          '.hero-parallax-img',
          { yPercent: -7, scale: 1.2 },
          {
            yPercent: 7,
            scale: 1.2,
            ease: 'none',
            scrollTrigger: {
              trigger: '.hero-cinema-frame',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        gsap.to('.hero-watermark', {
          xPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  // Interactive Orange Camera Viewfinder Reticle (desktop pointer: fine only, zero React re-renders)
  useEffect(() => {
    const frame = frameRef.current;
    const reticle = reticleRef.current;
    if (!frame || !reticle) return undefined;

    const pointerFine = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!pointerFine || reducedMotion) return undefined;

    gsap.set(reticle, { xPercent: -50, yPercent: -50, opacity: 0 });
    const xTo = gsap.quickTo(reticle, 'x', { duration: 0.25, ease: 'power3.out' });
    const yTo = gsap.quickTo(reticle, 'y', { duration: 0.25, ease: 'power3.out' });

    const onEnter = () => gsap.to(reticle, { opacity: 1, duration: 0.2 });
    const onLeave = () => gsap.to(reticle, { opacity: 0, duration: 0.2 });
    const onMove = (event) => {
      const rect = frame.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      xTo(x);
      yTo(y);
      if (coordsRef.current) {
        const px = String(Math.round((x / rect.width) * 1920)).padStart(4, '0');
        const py = String(Math.round((y / rect.height) * 804)).padStart(4, '0');
        coordsRef.current.textContent = `AF ${px}×${py} • SCAN OK`;
      }
    };

    frame.addEventListener('pointerenter', onEnter);
    frame.addEventListener('pointerleave', onLeave);
    frame.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      frame.removeEventListener('pointerenter', onEnter);
      frame.removeEventListener('pointerleave', onLeave);
      frame.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative bg-carbon cinema-grain pt-24 sm:pt-28 pb-14 sm:pb-20 overflow-hidden"
    >
      {/* Monumental Kinetic Background Wordmark */}
      <div
        className="hero-watermark pointer-events-none select-none absolute top-24 left-0 whitespace-nowrap font-display font-extrabold text-[18vw] leading-none text-blaze/[0.045] tracking-tighter"
        aria-hidden="true"
      >
        CLASSIREVIEW CINEMA AI
      </div>

      <div className="editorial-container relative z-10">
        {/* Top Editorial Metadata Line */}
        <div className="hero-meta flex flex-wrap items-center justify-between gap-3 pb-4 mb-7 border-b border-ivory/15 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/65">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-blaze font-semibold">
              <span className="w-2 h-2 rounded-full bg-blaze animate-rec-blink" />
              REC • 24FPS
            </span>
            <span className="hidden sm:inline text-ivory/25">|</span>
            <span>SLIIT Research Monograph 2024</span>
          </div>
          <span className="text-ivory/80">Aspect 2.39:1 • Anamorphic Intelligence</span>
        </div>

        {/* Monumental Cinema Poster Headline — generous leading & padding so descenders/italics never clip */}
        <div className="mb-8 sm:mb-10">
          <h1 className="text-ivory">
            <span className="block overflow-hidden py-0.5">
              <span className="hero-title-line block font-display font-extrabold uppercase tracking-[-0.03em] leading-[1.08] text-[clamp(1.55rem,4.3vw,4.05rem)]">
                Expand Production
              </span>
            </span>
            <span className="block overflow-hidden py-0.5">
              <span className="hero-title-line block font-display font-extrabold uppercase tracking-[-0.03em] leading-[1.08] text-blaze text-[clamp(1.55rem,4.3vw,4.05rem)]">
                &amp; Establish Acceptable Films
              </span>
            </span>
            <span className="block overflow-hidden py-0.5">
              <span className="hero-title-line block font-display font-extrabold uppercase tracking-[-0.03em] leading-[1.08] text-[clamp(1.55rem,4.3vw,4.05rem)]">
                in Sri Lankan Cinema
              </span>
            </span>
          </h1>
        </div>

        {/* Widescreen 2.39:1 Letterbox Cinema Stage with Live Viewfinder */}
        <div
          ref={frameRef}
          className="hero-cinema-frame relative w-full aspect-[16/10] sm:aspect-[21/9] overflow-hidden border-y-2 border-blaze bg-carbon-soft cursor-crosshair"
        >
          <img
            src="/images/other/background.jpg"
            alt="Sri Lankan cinema posters and digital cinema camera"
            className="hero-parallax-img w-full h-full object-cover object-center brightness-[0.82] contrast-[1.08] will-change-transform"
          />

          {/* Subtle Warm Orange Projection Duotone Vignette */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(255,107,0,0.22) 0%, rgba(15,13,11,0.18) 45%, rgba(15,13,11,0.75) 100%)',
            }}
          />

          {/* Static Cinema Frame Corner Guides */}
          <span className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 w-4 h-4 sm:w-5 sm:h-5 border-t-2 border-l-2 border-blaze" />
          <span className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 w-4 h-4 sm:w-5 sm:h-5 border-t-2 border-r-2 border-blaze" />
          <span className="pointer-events-none absolute bottom-3 left-3 sm:bottom-4 sm:left-4 w-4 h-4 sm:w-5 sm:h-5 border-b-2 border-l-2 border-blaze" />
          <span className="pointer-events-none absolute bottom-3 right-3 sm:bottom-4 sm:right-4 w-4 h-4 sm:w-5 sm:h-5 border-b-2 border-r-2 border-blaze" />

          {/* Top HUD Overlay */}
          <div className="pointer-events-none absolute top-4 left-12 right-12 hidden sm:flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/85">
            <span>LENS: COMPUTER VISION + NLP</span>
            <span>COLOMBO • SLIIT FILM LAB</span>
          </div>

          {/* Bottom HUD Overlay */}
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-6 sm:right-6 flex flex-wrap items-end justify-between gap-3">
            <div className="bg-carbon/88 backdrop-blur-sm border-l-2 border-blaze px-3 py-2 max-w-md">
              <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-blaze font-semibold">
                4 Core AI Systems
              </p>
              <p className="text-[11px] sm:text-sm text-ivory/90 mt-0.5 leading-snug">
                Mistake Detection • Character Tracking • Audience Sentiment • Genre Categorization
              </p>
            </div>
            <span className="hidden md:inline-block font-mono text-[11px] bg-blaze text-carbon font-bold px-3 py-1.5 uppercase tracking-wider">
              Move Cursor to Scan Frame
            </span>
          </div>

          {/* Interactive Camera Viewfinder Reticle */}
          <div
            ref={reticleRef}
            className="pointer-events-none absolute top-0 left-0 z-20 hidden md:flex flex-col items-center will-change-transform"
            aria-hidden="true"
          >
            <div className="relative w-28 h-20 border border-blaze/90 bg-blaze/[0.08]">
              <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-ivory" />
              <span className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-ivory" />
              <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-ivory" />
              <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-ivory" />
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-px bg-blaze" />
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-px bg-blaze" />
            </div>
            <span
              ref={coordsRef}
              className="mt-1.5 px-2 py-0.5 bg-carbon/95 border border-blaze/70 font-mono text-[9px] tracking-wider text-blaze whitespace-nowrap"
            >
              AF 0960×0402 • SCAN OK
            </span>
          </div>
        </div>

        {/* Bottom Editorial Summary + Primary Orange Actions */}
        <div className="hero-bottom-bar mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <p className="lg:col-span-7 text-sm sm:text-base text-ivory/75 leading-relaxed max-w-2xl">
            <strong className="text-ivory font-semibold">ClassiReview</strong> is an AI research
            platform engineered for the Sri Lankan film industry—automating historical anachronism
            detection, character recognition, social feedback sentiment mining, and machine-learning
            film categorization.
          </p>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <a
              href="#scope"
              className="group inline-flex items-center gap-3 px-6 py-3.5 bg-blaze hover:bg-blaze-bright text-carbon font-display font-bold text-xs sm:text-sm uppercase tracking-[0.14em] transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Enter Research</span>
              <span
                className="inline-block transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              >
                ↓
              </span>
            </a>

            <a
              href="#downloads"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-ivory/25 hover:border-blaze text-ivory hover:text-blaze font-mono text-xs sm:text-sm uppercase tracking-[0.12em] transition-colors"
            >
              <span>Archive Vault</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
