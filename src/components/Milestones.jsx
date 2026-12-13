import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MILESTONES } from '../data/projectData';

gsap.registerPlugin(ScrollTrigger);

const Milestones = () => {
  const timelineRef = useRef(null);
  const beamRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!beamRef.current) return;

        gsap.fromTo(
          beamRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 72%',
              end: 'bottom 78%',
              scrub: 0.3,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: timelineRef }
  );

  return (
    <section id="milestones" className="bg-carbon cinema-grain text-ivory py-20 sm:py-28">
      <div className="editorial-container space-y-14">
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-ivory/15">
          <div>
            <span className="act-label text-blaze font-semibold">
              <span className="w-8 h-[2px] bg-blaze" />
              ACT 05 — PRODUCTION TIMELINE
            </span>
            <h2 className="display-lg text-ivory mt-3">
              2024 <span className="text-blaze">Research Milestones</span>
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-ivory/55 max-w-xs">
            February 2024 — November 2024 • Eight Assessed Checkpoints
          </p>
        </div>

        {/* Scroll-Scrubbed Orange Light Beam Timeline */}
        <div ref={timelineRef} className="relative max-w-5xl mx-auto">
          {/* Background vertical rail */}
          <div
            className="absolute left-[16px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-ivory/15"
            aria-hidden="true"
          />
          {/* Growing Blaze Orange scroll beam */}
          <div
            ref={beamRef}
            className="absolute left-[15.5px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[3px] bg-blaze origin-top will-change-transform"
            style={{ transform: 'scaleY(0)' }}
            aria-hidden="true"
          />

          <ol className="space-y-8 sm:space-y-10">
            {MILESTONES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <li
                  key={item.title}
                  className="reveal-up relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-12 items-start"
                >
                  {/* Square orange film-frame marker dead-centered on rail */}
                  <span
                    className="absolute left-[9px] md:left-1/2 md:-translate-x-1/2 top-6 w-4 h-4 bg-carbon border-2 border-blaze rotate-45 z-10"
                    aria-hidden="true"
                  />

                  <div
                    className={`${
                      isLeft ? 'md:col-start-1 md:text-right' : 'md:col-start-2'
                    } bg-carbon-soft border border-ivory/15 hover:border-blaze transition-colors duration-300 p-6 sm:p-7`}
                  >
                    <div
                      className={`flex flex-wrap items-center gap-2.5 mb-3 ${
                        isLeft ? 'md:justify-end' : 'justify-start'
                      }`}
                    >
                      <span className="font-mono text-xs font-bold bg-blaze text-carbon px-2.5 py-0.5 tracking-wider">
                        {item.date}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory/60 border border-ivory/15 px-2 py-0.5">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl sm:text-2xl text-ivory">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ivory/70 leading-relaxed mt-2">{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Milestones;
