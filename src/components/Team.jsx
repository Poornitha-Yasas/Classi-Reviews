import PropTypes from 'prop-types';
import { RESEARCH_TEAM, SUPERVISORS } from '../data/projectData';

const SupervisorCard = ({ person }) => {
  return (
    <article className="reveal-up group bg-carbon-soft border border-ivory/15 hover:border-blaze transition-colors duration-300 grid grid-cols-1 sm:grid-cols-12 overflow-hidden">
      <div className="relative sm:col-span-5 aspect-square sm:aspect-auto sm:min-h-[240px] overflow-hidden bg-[#14110E] flex items-center justify-center">
        <img
          src={person.image}
          alt={person.name}
          loading="lazy"
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 bg-blaze text-carbon font-mono text-[10px] font-bold uppercase tracking-[0.16em] px-2.5 py-1">
          {person.role}
        </span>
      </div>

      <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blaze">
            Faculty Supervision
          </p>
          <h3 className="font-display font-bold text-xl sm:text-2xl text-ivory mt-1.5 leading-snug">
            {person.name}
          </h3>
          <div className="mt-3 space-y-1 text-xs sm:text-sm text-ivory/65">
            <p>{person.institution}</p>
            <p className="text-ivory/50">Department: {person.department}</p>
          </div>
        </div>

        <div className="pt-4 border-t border-ivory/10 flex items-center gap-2.5">
          <a
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center py-2.5 border border-ivory/20 hover:border-blaze hover:bg-blaze hover:text-carbon font-mono text-[11px] uppercase tracking-wider text-ivory transition-colors"
          >
            LinkedIn ↗
          </a>
          <a
            href={`mailto:${person.email}`}
            className="flex-1 text-center py-2.5 border border-ivory/20 hover:border-ivory hover:bg-ivory hover:text-carbon font-mono text-[11px] uppercase tracking-wider text-ivory transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </article>
  );
};

SupervisorCard.propTypes = {
  person: PropTypes.shape({
    name: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    institution: PropTypes.string.isRequired,
    department: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    imagePos: PropTypes.string,
    linkedin: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
  }).isRequired,
};

const CrewPortraitCard = ({ person }) => {
  return (
    <article className="reveal-up group bg-carbon-soft border border-ivory/15 hover:border-blaze transition-colors duration-300 flex flex-col justify-between overflow-hidden">
      <div className="relative aspect-square overflow-hidden bg-carbon">
        <img
          src={person.image}
          alt={person.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
          style={{
            background: 'linear-gradient(to top, rgba(15,13,11,0.88), transparent)',
          }}
        />
        <span className="absolute top-3 left-3 bg-blaze text-carbon font-mono text-[10px] font-bold uppercase tracking-[0.16em] px-2.5 py-1">
          {person.role}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-lg text-ivory leading-snug">{person.name}</h3>
          <div className="mt-2 space-y-0.5 text-xs text-ivory/65">
            {person.degree && <p className="text-blaze/90 font-mono text-[11px]">{person.degree}</p>}
            <p>{person.institution}</p>
            <p className="text-ivory/50">Dept: {person.department}</p>
          </div>
        </div>

        <div className="pt-3.5 border-t border-ivory/10 flex items-center gap-2">
          <a
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center py-2 border border-ivory/20 hover:border-blaze hover:bg-blaze hover:text-carbon font-mono text-[11px] uppercase tracking-wider text-ivory transition-colors"
          >
            LinkedIn ↗
          </a>
          <a
            href={`mailto:${person.email}`}
            className="flex-1 text-center py-2 border border-ivory/20 hover:border-ivory hover:bg-ivory hover:text-carbon font-mono text-[11px] uppercase tracking-wider text-ivory transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </article>
  );
};

CrewPortraitCard.propTypes = {
  person: PropTypes.shape({
    name: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    degree: PropTypes.string,
    institution: PropTypes.string.isRequired,
    department: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    imagePos: PropTypes.string,
    linkedin: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
  }).isRequired,
};

const Team = () => {
  return (
    <section id="team" className="bg-carbon cinema-grain text-ivory py-20 sm:py-28">
      <div className="editorial-container space-y-14">
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-ivory/15">
          <div>
            <span className="act-label text-blaze font-semibold">
              <span className="w-8 h-[2px] bg-blaze" />
              ACT 07 — CAST &amp; CREDITS
            </span>
            <h2 className="display-lg text-ivory mt-3">
              Team <span className="text-blaze">ClassiReview</span>
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-ivory/60 max-w-sm">
            Sri Lanka Institute of Information Technology • Faculty of Computing
          </p>
        </div>

        {/* Full-Width Balanced 2-Column Academic Supervision Row */}
        <div className="space-y-5">
          <p className="reveal-up font-mono text-xs uppercase tracking-[0.22em] text-blaze">
            Directed &amp; Supervised By
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SUPERVISORS.map((sup) => (
              <SupervisorCard key={sup.name} person={sup} />
            ))}
          </div>
        </div>

        {/* Undergraduate Research Team Row */}
        <div className="space-y-5 pt-2">
          <p className="reveal-up font-mono text-xs uppercase tracking-[0.22em] text-blaze">
            Undergraduate Research Crew
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {RESEARCH_TEAM.map((member) => (
              <CrewPortraitCard key={member.name} person={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
