import { REEL_ITEMS } from '../data/projectData';

const FilmReelStrip = () => {
  const repeated = [...REEL_ITEMS, ...REEL_ITEMS, ...REEL_ITEMS, ...REEL_ITEMS];

  return (
    <div
      className="reel-strip relative bg-blaze text-carbon border-y-2 border-carbon overflow-hidden select-none"
      aria-label="ClassiReview research highlights"
    >
      {/* Top 35mm Film Sprockets */}
      <div className="film-sprockets-dark w-full opacity-90" aria-hidden="true" />

      {/* Continuous Kinetic Cinema Strip */}
      <div className="py-3.5 sm:py-4 overflow-hidden">
        <div className="flex w-max animate-reel-scroll items-center">
          {repeated.map((label, idx) => (
            <div key={`${label}-${idx}`} className="inline-flex items-center">
              <span className="font-display font-extrabold text-xl sm:text-2xl lg:text-3xl tracking-tight uppercase px-5 sm:px-7 whitespace-nowrap">
                {label}
              </span>
              <span className="font-display font-bold text-xl sm:text-2xl text-carbon/75" aria-hidden="true">
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom 35mm Film Sprockets */}
      <div className="film-sprockets-dark w-full opacity-90" aria-hidden="true" />
    </div>
  );
};

export default FilmReelStrip;
