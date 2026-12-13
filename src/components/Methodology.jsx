import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PIPELINE_STAGES } from '../data/projectData';

gsap.registerPlugin(ScrollTrigger);

const Methodology = () => {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const line = pathRef.current;
        if (!line) return;

        const length = line.getTotalLength();
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });

        gsap.to(line, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.4,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section id="methodology" ref={sectionRef} className="bg-ivory text-carbon py-20 sm:py-28">
      <div className="editorial-container space-y-12">
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b-2 border-carbon">
          <div>
            <span className="act-label text-blaze font-semibold">
              <span className="w-8 h-[2px] bg-blaze" />
              ACT 03 — METHODOLOGY &amp; ARCHITECTURE
            </span>
            <h2 className="display-lg text-carbon mt-3">
              Production <span className="text-blaze">Pipeline Blueprint</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-carbon/70 max-w-lg leading-relaxed">
            How footage, metadata, and social commentary flow from the React studio portal through
            Python orchestration, Firebase, MongoDB, and our four TensorFlow/OpenCV models.
          </p>
        </div>

        {/* Scroll-Drawn Orange Pipeline Track aligned directly above the 4 column centers (12.5%, 37.5%, 62.5%, 87.5%) */}
        <div className="hidden lg:block relative py-1" aria-hidden="true">
          <svg viewBox="0 0 1200 32" className="w-full h-8 overflow-visible" fill="none">
            <path d="M 150 16 L 1050 16" stroke="rgba(15,13,11,0.16)" strokeWidth="3" />
            <path
              ref={pathRef}
              d="M 150 16 L 1050 16"
              stroke="#FF6B00"
              strokeWidth="4"
              strokeLinecap="square"
            />
            {[150, 450, 750, 1050].map((cx, i) => (
              <g key={cx}>
                <circle cx={cx} cy="16" r="10" fill="#FAF6F0" stroke="#0F0D0B" strokeWidth="2.5" />
                <circle cx={cx} cy="16" r="4.5" fill={i === 0 ? '#FF6B00' : '#0F0D0B'} />
              </g>
            ))}
          </svg>
        </div>

        {/* 4 Architectural Stage Columns — gap-[2px] bg-carbon gives crisp grid lines at 1, 2, and 4 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[2px] bg-carbon border-2 border-carbon">
          {PIPELINE_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="reveal-up bg-white p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display font-extrabold text-5xl text-blaze leading-none">
                    {stage.step}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-carbon/65 bg-ivory-warm px-2.5 py-1 border border-carbon/15">
                    {stage.phase}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-carbon leading-snug">
                  {stage.title}
                </h3>

                <p className="text-sm text-carbon/75 leading-relaxed">{stage.description}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-carbon/15">
                {stage.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 bg-carbon text-ivory"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Technical Flow Footnote */}
        <div className="reveal-up bg-ivory-warm border-2 border-carbon p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blaze font-bold">
              Parallel Model Execution
            </p>
            <p className="text-sm sm:text-base text-carbon/80 leading-relaxed">
              Video frames extracted via OpenCV pass into TensorFlow CNNs for historical anachronism
              detection and character tracking simultaneously as audience reviews and scripts flow
              through NLP sentiment engines and ML genre classifiers trained in Google Colab.
            </p>
          </div>
          <a
            href="#downloads"
            className="shrink-0 px-5 py-3 bg-carbon hover:bg-blaze text-ivory hover:text-carbon font-display font-bold text-xs uppercase tracking-[0.15em] transition-colors"
          >
            Inspect Full Paper →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Methodology;
