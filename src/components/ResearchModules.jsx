import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import gsap from 'gsap';
import { RESEARCH_MODULES } from '../data/projectData';

const ProjectorVisual = ({ type }) => {
  if (type === 'anachronism') {
    return (
      <div className="relative min-h-[196px] sm:h-56 bg-carbon border border-ivory/15 overflow-hidden p-4 flex flex-col justify-between gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-ivory/60">
          <span>HISTORICAL_REEL_1815.MP4</span>
          <span className="text-blaze font-semibold">● ANOMALY DETECTED</span>
        </div>

        <div className="my-auto py-5 px-3 border border-dashed border-ivory/15 bg-carbon-panel/60 flex items-center justify-center">
          <div className="flex flex-col items-start max-w-full">
            <span className="bg-blaze text-carbon font-mono text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider">
              VEHICLE • 98.4% ANACHRONISM
            </span>
            <div className="w-full px-3 sm:px-4 py-2 border-2 border-blaze bg-blaze/15 text-center">
              <span className="font-mono text-[10px] sm:text-xs text-ivory tracking-wider break-all">
                [ BOX X:412 Y:228 W:184 H:96 ]
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-ivory/50">
          <span>OPENCV FRAME #61,044</span>
          <span>FLAGGED FOR POST-PRODUCTION CUT</span>
        </div>
      </div>
    );
  }

  if (type === 'character') {
    const bars = [
      { name: 'Lead Protagonist', pct: '78%', label: '38.2%' },
      { name: 'Antagonist Arc', pct: '56%', label: '24.5%' },
      { name: 'Supporting Ensemble', pct: '64%', label: '29.6%' },
    ];
    return (
      <div className="min-h-[196px] sm:h-56 bg-carbon border border-ivory/15 p-4 sm:p-5 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-ivory/60">
          <span>CAST IDENTITY &amp; SCREEN-TIME TRACKER</span>
          <span className="text-blaze shrink-0">42 SCENES</span>
        </div>
        <div className="space-y-3 my-auto">
          {bars.map((bar) => (
            <div key={bar.name} className="space-y-1">
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-ivory/85">{bar.name}</span>
                <span className="text-blaze font-semibold">{bar.label}</span>
              </div>
              <div className="h-2 bg-ivory/10 overflow-hidden">
                <div className="h-full bg-blaze" style={{ width: bar.pct }} />
              </div>
            </div>
          ))}
        </div>
        <span className="font-mono text-[10px] text-ivory/50">
          SOCIETAL &amp; GENDER REPRESENTATION INDEXED
        </span>
      </div>
    );
  }

  if (type === 'sentiment') {
    const heights = [38, 62, 54, 82, 74, 92, 68, 86, 79, 95, 72, 88];
    return (
      <div className="min-h-[196px] sm:h-56 bg-carbon border border-ivory/15 p-4 sm:p-5 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-ivory/60">
          <span>SOCIAL &amp; INFLUENCER SENTIMENT PULSE</span>
          <span className="text-blaze font-semibold shrink-0">+76% POSITIVE</span>
        </div>
        <div className="flex items-end justify-between gap-1.5 sm:gap-2 h-24 px-1">
          {heights.map((h, idx) => (
            <div
              key={idx}
              className="flex-1 bg-blaze/85 hover:bg-blaze transition-colors"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-ivory/50">
          <span>SOURCES: SOCIAL THREADS + CRITIC REVIEWS</span>
          <span>NLP POLARITY SCORE</span>
        </div>
      </div>
    );
  }

  const genres = [
    { name: 'Historical Drama', pct: '91%' },
    { name: 'Horror / Zombie Niche', pct: '84%' },
    { name: 'Documentary Realism', pct: '78%' },
  ];
  return (
    <div className="min-h-[196px] sm:h-56 bg-carbon border border-ivory/15 p-4 sm:p-5 flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-ivory/60">
        <span>ML GENRE CLASSIFICATION MATRIX</span>
        <span className="text-blaze font-semibold shrink-0">MARKETING FIT</span>
      </div>
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3 my-auto">
        {genres.map((g) => (
          <div key={g.name} className="bg-carbon-panel border border-ivory/10 p-2.5 sm:p-3 text-center">
            <p className="font-display font-extrabold text-xl sm:text-2xl text-blaze">{g.pct}</p>
            <p className="font-mono text-[9px] sm:text-[10px] text-ivory/75 mt-1 leading-tight">
              {g.name}
            </p>
          </div>
        ))}
      </div>
      <span className="font-mono text-[10px] text-ivory/50">
        DATA-DRIVEN AUDIENCE PREFERENCE FORECASTING
      </span>
    </div>
  );
};

ProjectorVisual.propTypes = {
  type: PropTypes.string.isRequired,
};

const ResearchModules = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const screenRef = useRef(null);
  const didMountRef = useRef(false);
  const current = RESEARCH_MODULES[activeIndex];

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }

    const screen = screenRef.current;
    if (!screen) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    gsap.killTweensOf(screen);
    gsap.fromTo(
      screen,
      { opacity: 0.35, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
  }, [activeIndex]);

  const handleStep = (delta) => {
    setActiveIndex((prev) => (prev + delta + RESEARCH_MODULES.length) % RESEARCH_MODULES.length);
  };

  return (
    <section id="modules" className="bg-carbon cinema-grain text-ivory py-20 sm:py-28">
      <div className="editorial-container space-y-12">
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-ivory/15">
          <div>
            <span className="act-label text-blaze font-semibold">
              <span className="w-8 h-[2px] bg-blaze" />
              ACT 02 — RESEARCH OBJECTIVES
            </span>
            <h2 className="display-lg text-ivory mt-3">
              Four Scenes of <span className="text-blaze">Cinema Intelligence</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-ivory/65 max-w-md">
            Select any scene on the reel index to project its dedicated AI pipeline, live visual
            schematic, and expected studio output.
          </p>
        </div>

        {/* Interactive Cinema Storyboard & Projection Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: 4 Oversized Interactive Scene Rows */}
          <div
            className="lg:col-span-5 divide-y divide-ivory/15 border-y border-ivory/15"
            role="tablist"
            aria-label="ClassiReview AI Research Scenes"
          >
            {RESEARCH_MODULES.map((mod, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={mod.id}
                  id={`scene-tab-${mod.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="projection-panel"
                  onClick={() => setActiveIndex(index)}
                  className={`w-full text-left py-5 sm:py-6 px-4 sm:px-5 transition-all duration-300 flex items-center justify-between gap-4 group ${
                    active ? 'bg-blaze text-carbon' : 'hover:bg-carbon-panel text-ivory'
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.22em] font-semibold ${
                        active ? 'text-carbon/75' : 'text-blaze'
                      }`}
                    >
                      {mod.scene} • {mod.domain}
                    </span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl mt-1">
                      {mod.shortTitle}
                    </h3>
                  </div>

                  <span
                    className={`font-mono text-lg transition-transform duration-300 ${
                      active ? 'translate-x-1 text-carbon' : 'text-ivory/40 group-hover:text-blaze'
                    }`}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Live Cinema Projection Screen */}
          <div className="lg:col-span-7">
            <div
              id="projection-panel"
              role="tabpanel"
              aria-labelledby={`scene-tab-${current.id}`}
              ref={screenRef}
              className="bg-carbon-soft border-2 border-blaze/80 p-5 sm:p-8 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-ivory/10">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-blaze font-semibold">
                  PROJECTION // {current.scene}
                </span>
                <span className="font-mono text-[11px] bg-blaze/15 text-blaze border border-blaze/40 px-2.5 py-0.5">
                  {current.deliverable}
                </span>
              </div>

              <ProjectorVisual type={current.visualType} />

              <div className="space-y-3">
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-ivory">
                  {current.title}
                </h3>
                <p className="text-sm sm:text-base text-ivory/75 leading-relaxed">
                  {current.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {current.telemetry.map((t) => (
                  <div key={t.label} className="bg-carbon border border-ivory/10 p-3.5">
                    <p className="font-mono text-[10px] uppercase text-ivory/50">{t.label}</p>
                    <p className="font-mono text-xs font-semibold text-blaze mt-1">{t.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-ivory/10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ivory/45 mr-1">
                    Tech:
                  </span>
                  {current.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 bg-carbon border border-ivory/15 text-ivory/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Prev / Next Scene Switcher Controls */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    className="px-3 py-1.5 border border-ivory/20 hover:border-blaze hover:text-blaze font-mono text-xs transition-colors"
                    aria-label="Previous AI module"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    className="px-3 py-1.5 bg-blaze hover:bg-blaze-bright text-carbon font-mono text-xs font-bold transition-colors"
                    aria-label="Next AI module"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResearchModules;
