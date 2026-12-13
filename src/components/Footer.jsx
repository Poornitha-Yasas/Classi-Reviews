import { NAV_CHAPTERS } from '../data/projectData';

const Footer = () => {
  return (
    <footer className="bg-carbon text-ivory overflow-hidden">
      {/* Orange 35mm Film Sprocket Accent */}
      <div className="film-sprockets-orange w-full border-y border-blaze/30" aria-hidden="true" />

      <div className="editorial-container pt-14 pb-10 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-blaze font-semibold">
              End Credits • 2024
            </p>
            <p className="text-sm text-ivory/70 leading-relaxed max-w-sm">
              ClassiReview — Expanding production quality and establishing acceptable films across
              the Sri Lankan film industry through applied Artificial Intelligence.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ivory/45 mb-3">
              Chapters
            </p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 font-mono text-xs">
              {NAV_CHAPTERS.map((ch) => (
                <li key={ch.href}>
                  <a href={ch.href} className="text-ivory/75 hover:text-blaze transition-colors">
                    <span className="text-blaze/70 mr-1.5">{ch.act}</span>
                    {ch.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 md:text-right">
            <a
              href="#home"
              className="inline-flex items-center gap-2 px-5 py-3 border border-blaze text-blaze hover:bg-blaze hover:text-carbon font-mono text-xs font-bold uppercase tracking-widest transition-colors"
            >
              <span>↑ Top of Reel</span>
            </a>
          </div>
        </div>

        {/* Edge-to-Edge Vector Wordmark — scales identically from 320px to 4K with zero clipping */}
        <div className="border-t border-ivory/15 pt-8">
          <svg
            viewBox="0 0 1380 124"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="CLASSIREVIEW"
          >
            <text
              x="690"
              y="96"
              textAnchor="middle"
              fontFamily="Syne, sans-serif"
              fontWeight="800"
              fontSize="94"
              letterSpacing="-1"
            >
              <tspan fill="#FAF6F0">CLASSI</tspan>
              <tspan fill="#FF6B00">REVIEW</tspan>
            </text>
          </svg>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-ivory/10 font-mono text-[11px] text-ivory/45">
          <span>&copy; 2024 Team ClassiReview — Sri Lanka Institute of Information Technology.</span>
          <span>React • Vite • Tailwind CSS • GSAP • Lenis</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
