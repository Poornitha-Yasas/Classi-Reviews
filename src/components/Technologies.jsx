import { TECHNOLOGIES } from '../data/projectData';

const Technologies = () => {
  return (
    <section id="tech" className="bg-ivory-warm text-carbon py-20 sm:py-28 border-t-2 border-carbon">
      <div className="editorial-container space-y-12">
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b-2 border-carbon">
          <div>
            <span className="act-label text-blaze font-semibold">
              <span className="w-8 h-[2px] bg-blaze" />
              ACT 04 — TECHNICAL SPEC SHEET
            </span>
            <h2 className="display-lg text-carbon mt-3">
              Engineered With <span className="text-blaze">Modern ML &amp; Web</span>
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-carbon/60 max-w-sm">
            9 Core Tools • Vision, Neural Nets, Cloud Storage &amp; Studio Interface
          </p>
        </div>

        {/* Symmetrical 3x3 Swiss Architectural Spec Grid (1x9 on mobile) — zero orphan cells or double borders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-carbon/20 border-2 border-carbon">
          {TECHNOLOGIES.map((tech, index) => (
            <div
              key={tech.name}
              className="reveal-up focus-cell group bg-white p-6 lg:p-7 flex flex-row md:flex-col md:items-start lg:flex-row lg:items-center gap-4 lg:gap-5 transition-colors duration-300 hover:bg-blaze-tint"
            >
              {/* Camera Focus-Lock Orange Corner Brackets */}
              <span className="focus-corner focus-corner-tl" aria-hidden="true" />
              <span className="focus-corner focus-corner-tr" aria-hidden="true" />
              <span className="focus-corner focus-corner-bl" aria-hidden="true" />
              <span className="focus-corner focus-corner-br" aria-hidden="true" />

              <div className="shrink-0 w-14 h-14 lg:w-16 lg:h-16 bg-ivory border border-carbon/15 p-2.5 lg:p-3 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:border-blaze">
                <img
                  src={tech.icon}
                  alt={tech.name}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="min-w-0 flex-1 w-full">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-blaze font-semibold uppercase">
                    {tech.tag}
                  </span>
                  <span className="font-mono text-[10px] text-carbon/35">0{index + 1}</span>
                </div>
                <h3 className="font-display font-bold text-lg lg:text-xl text-carbon mt-1 leading-snug">
                  {tech.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;
