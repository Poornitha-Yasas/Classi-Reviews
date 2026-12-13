import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const ProblemBanner = () => {
  const bandRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const panel = bandRef.current?.querySelector('.solution-curtain');
        if (!panel) return;

        gsap.fromTo(
          panel,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: panel,
              start: 'top 92%',
              once: true,
              onLeave: () => gsap.set(panel, { y: 0, opacity: 1, clearProps: 'transform,opacity' }),
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: bandRef }
  );

  return (
    <section
      id="problem-solution"
      ref={bandRef}
      className="relative bg-blaze text-carbon py-20 sm:py-28 border-y-2 border-carbon overflow-hidden"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: High-Impact Problem Statement */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="reveal-up space-y-5">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] font-bold bg-carbon text-blaze px-3 py-1.5">
                RESEARCH PROBLEM
              </span>

              <h2 className="font-display font-extrabold text-3xl sm:text-5xl leading-[1.06] tracking-tight text-carbon">
                How can Sri Lankan filmmakers ensure{' '}
                <span className="text-ivory underline decoration-carbon/40 decoration-2 underline-offset-4">
                  historical accuracy
                </span>
                , classify films effectively, and decode audience feedback with AI?
              </h2>
            </div>

            <p className="reveal-up text-base sm:text-lg text-carbon/85 leading-relaxed max-w-2xl font-medium">
              Operating within constrained budgets and manual quality-assurance checks causes
              anachronisms to slip into theatrical cuts—while relying solely on traditional genre
              labels and box-office totals obscures fast-moving social media and influencer signals.
            </p>
          </div>

          {/* Right: Deep Carbon Solution Panel */}
          <div className="lg:col-span-5 flex">
            <div className="solution-curtain w-full bg-carbon text-ivory p-7 sm:p-9 flex flex-col justify-between gap-8 border-2 border-carbon shadow-[10px_10px_0px_0px_rgba(15,13,11,0.35)]">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-blaze font-semibold">
                    PROPOSED SOLUTION
                  </span>
                  <span className="font-mono text-[10px] text-ivory/50">CLASSIREVIEW V1</span>
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-ivory leading-snug">
                  One Integrated AI Studio Platform
                </h3>

                <p className="text-sm sm:text-[15px] text-ivory/75 leading-relaxed">
                  Powered by React, Python, TensorFlow, OpenCV, MongoDB, and Firebase, ClassiReview
                  unites automated anachronism detection, character tracking, audience sentiment
                  analysis, and ML genre classification into a single pre- and post-release workflow.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-5 border-t border-ivory/15 font-mono text-center">
                <div className="bg-carbon-panel p-3 border border-ivory/10">
                  <p className="text-[10px] text-blaze">01 INPUT</p>
                  <p className="text-[11px] text-ivory mt-1">Footage + Reviews</p>
                </div>
                <div className="bg-blaze text-carbon p-3 font-bold">
                  <p className="text-[10px]">02 ENGINE</p>
                  <p className="text-[11px] mt-1">4 AI Models</p>
                </div>
                <div className="bg-carbon-panel p-3 border border-ivory/10">
                  <p className="text-[10px] text-blaze">03 ACTION</p>
                  <p className="text-[11px] text-ivory mt-1">QA &amp; Promo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemBanner;
