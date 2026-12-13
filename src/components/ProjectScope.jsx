import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { RESEARCH_GAPS, SCOPE_STATS } from '../data/projectData';

gsap.registerPlugin(ScrollTrigger);

const ProjectScope = () => {
  const scopeRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const counters = scopeRef.current?.querySelectorAll('.editorial-counter');
        if (!counters?.length) return;

        counters.forEach((node) => {
          const target = Number(node.dataset.target || 0);
          const obj = { val: 0 };

          gsap.to(obj, {
            val: target,
            duration: 1.4,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: node,
              start: 'top 92%',
              once: true,
            },
            onUpdate: () => {
              node.textContent = String(Math.round(obj.val)).padStart(2, '0');
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: scopeRef }
  );

  return (
    <section id="scope" ref={scopeRef} className="bg-ivory text-carbon py-20 sm:py-28">
      <div className="editorial-container space-y-20">
        {/* ACT 01 — Literature Survey */}
        <div className="space-y-10">
          <div className="reveal-up flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b-2 border-carbon">
            <div>
              <span className="act-label text-blaze font-semibold">
                <span className="w-8 h-[2px] bg-blaze" />
                ACT 01 — LITERATURE SURVEY
              </span>
              <h2 className="display-lg text-carbon mt-3">
                Sri Lankan Cinema Through an{' '}
                <span className="text-blaze">Intelligent Lens</span>
              </h2>
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-carbon/60 max-w-xs">
              Computer Vision • Character Studies • Audience NLP • Genre Forecasting
            </p>
          </div>

          {/* Editorial Magazine 2-Column Layout */}
          <div className="reveal-up grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <blockquote className="font-display font-semibold text-2xl sm:text-3xl leading-[1.25] text-carbon border-l-4 border-blaze pl-6">
                &ldquo;Technology and evolving cinematic trends are reshaping how Sri Lankan films
                are created, marketed, and received by audiences.&rdquo;
              </blockquote>

              <div className="bg-ivory-warm border border-carbon/15 p-5 flex items-center gap-4">
                <div className="shrink-0 bg-white border border-blaze/40 p-2.5">
                  <img
                    src="/images/logo/icon.png"
                    alt="ClassiReview emblem"
                    className="h-9 w-auto object-contain"
                  />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blaze font-semibold">
                    Research Focus
                  </p>
                  <p className="text-sm font-semibold text-carbon mt-0.5">
                    4 unified AI pillars built specifically for local production quality and
                    audience strategy.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-[15px] sm:text-base text-carbon/80 leading-[1.8]">
              <p>
                <span className="float-left mr-3 mt-1 px-2.5 py-1.5 bg-blaze text-carbon font-display font-extrabold text-2xl leading-none">
                  T
                </span>
                he literature review discusses several critical aspects of the Sri Lankan film
                industry, focusing on{' '}
                <strong className="text-carbon font-semibold">mistake identification</strong>,{' '}
                <strong className="text-carbon font-semibold">character identification</strong>,{' '}
                <strong className="text-carbon font-semibold">feedback analysis</strong>, and{' '}
                <strong className="text-carbon font-semibold">film categorization</strong>. A mistake
                identification system leverages computer vision and neural networks to identify
                anachronistic elements like vehicles in historical films, ensuring accuracy and
                maintaining immersion.
              </p>
              <p>
                Character identification highlights the evolution of Sri Lankan cinema, showcasing how
                filmmakers reflect complex societal changes, gender dynamics, and identity through
                nuanced characters. Feedback analysis emphasizes the importance of audience
                engagement beyond box office success, noting that modern tools like social media and
                influencer reviews play an increasing role in shaping public perception of films.
              </p>
              <p>
                Lastly, film categorization in Sri Lanka has shifted from traditional methods to
                more data-driven approaches, incorporating machine learning to predict audience
                preferences and optimize marketing strategies. The review also touches on the
                underrepresentation of horror in Sri Lankan cinema—despite growing interest in
                subgenres like zombies—and discusses the rise of documentary filmmaking as a vital
                genre for exploring real-world issues.
              </p>
            </div>
          </div>

          {/* Swiss-Editorial Metric Strip — gap-px ensures clean hairline borders at every breakpoint */}
          <div className="reveal-up grid grid-cols-2 lg:grid-cols-4 gap-px bg-carbon/20 border-2 border-carbon">
            {SCOPE_STATS.map((stat) => (
              <div key={stat.code} className="bg-white p-6 sm:p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-carbon/45">
                    {stat.code}
                  </span>
                  <span className="w-2 h-2 bg-blaze" />
                </div>
                <div className="mt-5">
                  <span
                    className="editorial-counter font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-carbon tracking-tight"
                    data-target={stat.value}
                  >
                    {String(stat.value).padStart(2, '0')}
                  </span>
                  <p className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-carbon/75 mt-2">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Research Gaps — Tactile Orange Shutter-Wipe Cards */}
        <div id="research-gap" className="space-y-10">
          <div className="reveal-up flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="act-label text-blaze font-semibold">
                <span className="w-8 h-[2px] bg-blaze" />
                IDENTIFIED RESEARCH GAPS
              </span>
              <h3 className="display-lg text-carbon mt-2">
                Three Blind Spots in <span className="text-blaze">Local Cinema</span>
              </h3>
            </div>
            <p className="font-mono text-xs text-carbon/60 max-w-xs uppercase tracking-wider">
              Hover any card to inspect the critique
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[2px] bg-carbon border-2 border-carbon">
            {RESEARCH_GAPS.map((gap) => (
              <article
                key={gap.code}
                className="reveal-up shutter-card group bg-white p-7 sm:p-9 flex flex-col justify-between gap-8 transition-colors duration-300"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold tracking-[0.2em] text-blaze group-hover:text-carbon transition-colors">
                      {gap.code}
                    </span>
                    <span className="font-mono text-[10px] px-2.5 py-1 border border-carbon/20 group-hover:border-carbon group-hover:bg-carbon group-hover:text-ivory transition-colors">
                      {gap.metric}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-2xl text-carbon leading-snug">
                    {gap.title}
                  </h4>

                  <p className="text-sm text-carbon/75 group-hover:text-carbon leading-relaxed transition-colors">
                    {gap.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-carbon/15 group-hover:border-carbon/30 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-carbon">
                  <span>ClassiReview Target</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectScope;
