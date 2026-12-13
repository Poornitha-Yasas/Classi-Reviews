import { useState } from 'react';

const TEAM_EMAIL = 'poornithayasasx0@gmail.com';

const QUICK_TOPICS = [
  {
    label: 'Collaboration',
    subject: 'ClassiReview — Research Collaboration',
  },
  {
    label: 'Datasets & Models',
    subject: 'ClassiReview — Datasets & AI Models Inquiry',
  },
  {
    label: 'Academic Review',
    subject: 'ClassiReview — Academic Review & Paper Inquiry',
  },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(TEAM_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="bg-ivory text-carbon py-20 sm:py-28 border-t-2 border-carbon">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Editorial Contact Column */}
          <div className="reveal-up lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <span className="act-label text-blaze font-semibold">
                  <span className="w-8 h-[2px] bg-blaze" />
                  ACT 08 — PRODUCTION DESK
                </span>
                <h2 className="display-lg text-carbon mt-3">
                  Let&apos;s Talk <span className="text-blaze">Cinema &amp; AI</span>
                </h2>
                <p className="text-sm sm:text-base text-carbon/75 leading-relaxed mt-4">
                  Have questions about ClassiReview&apos;s computer-vision datasets, feedback NLP
                  models, or collaborating with Team ClassiReview? Connect directly with our SLIIT
                  research crew and faculty supervisors.
                </p>
              </div>

              {/* Direct Orange-Accented Email Strip */}
              <div className="bg-white border-2 border-carbon p-5 space-y-3 shadow-[6px_6px_0px_0px_#FF6B00]">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-blaze font-bold">
                  Primary Research Desk
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${TEAM_EMAIL}`}
                    className="font-mono text-sm font-semibold text-carbon hover:text-blaze transition-colors break-all"
                  >
                    {TEAM_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-3 py-1.5 bg-carbon hover:bg-blaze text-ivory hover:text-carbon font-mono text-[11px] uppercase tracking-wider font-bold transition-colors"
                  >
                    {copied ? 'Copied ✓' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>

            <div className="font-mono text-xs text-carbon/65 space-y-1.5 pt-4 border-t border-carbon/15">
              <p className="font-bold text-carbon uppercase">Team ClassiReview</p>
              <p>Sri Lanka Institute of Information Technology (SLIIT)</p>
              <p>New Kandy Road, Malabe, Sri Lanka</p>
            </div>
          </div>

          {/* Right: Cinema Production Call Sheet & Direct Dispatch Board (Replaces Form) */}
          <div className="reveal-up lg:col-span-7 bg-carbon text-ivory border-2 border-carbon shadow-[10px_10px_0px_0px_#FF6B00] flex flex-col justify-between overflow-hidden">
            {/* Call Sheet Header Strip */}
            <div className="bg-blaze text-carbon px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em]">
                CALL SHEET // DIRECT CHANNELS
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                SLIIT FILM LAB • 2024
              </span>
            </div>

            {/* 2x2 Direct Directory Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-ivory/15 border-b border-ivory/15 flex-1">
              {/* 01 Group Leader */}
              <div className="bg-carbon-soft p-6 flex flex-col justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blaze font-semibold">
                    01 / Group Leader
                  </span>
                  <h3 className="font-display font-bold text-lg text-ivory mt-1">
                    Wickramasinghe W.A.I.A
                  </h3>
                  <p className="font-mono text-xs text-ivory/60 mt-1 break-all">
                    abishekawicki@gmail.com
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <a
                    href="mailto:abishekawicki@gmail.com"
                    className="px-3 py-1.5 bg-blaze text-carbon font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-blaze-bright transition-colors"
                  >
                    Email ↗
                  </a>
                  <a
                    href="https://www.linkedin.com/in/abisheka-wickramasinghe-55170a23a"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 border border-ivory/25 text-ivory hover:border-blaze hover:text-blaze font-mono text-[11px] uppercase tracking-wider transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>

              {/* 02 Research Contact */}
              <div className="bg-carbon-soft p-6 flex flex-col justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blaze font-semibold">
                    02 / Technical Contact
                  </span>
                  <h3 className="font-display font-bold text-lg text-ivory mt-1">
                    Rangana R.A.P.Y
                  </h3>
                  <p className="font-mono text-xs text-ivory/60 mt-1 break-all">
                    poornithayasasx0@gmail.com
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <a
                    href="mailto:poornithayasasx0@gmail.com"
                    className="px-3 py-1.5 bg-blaze text-carbon font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-blaze-bright transition-colors"
                  >
                    Email ↗
                  </a>
                  <a
                    href="https://www.linkedin.com/in/poornitha-yasas"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 border border-ivory/25 text-ivory hover:border-blaze hover:text-blaze font-mono text-[11px] uppercase tracking-wider transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>

              {/* 03 Faculty Supervisors */}
              <div className="bg-carbon-soft p-6 flex flex-col justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blaze font-semibold">
                    03 / Faculty Supervision
                  </span>
                  <h3 className="font-display font-bold text-lg text-ivory mt-1">
                    SLIIT CSE Department
                  </h3>
                  <p className="text-xs text-ivory/65 mt-1 leading-relaxed">
                    Ms. Shashika Lokuliyana &amp; Ms. Pipuni Wijesiri
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <a
                    href="mailto:shashika.l@sliit.lk"
                    className="px-3 py-1.5 border border-ivory/25 text-ivory hover:border-blaze hover:text-blaze font-mono text-[11px] uppercase tracking-wider transition-colors"
                  >
                    Supervisor ↗
                  </a>
                  <a
                    href="mailto:pipuni.w@sliit.lk"
                    className="px-3 py-1.5 border border-ivory/25 text-ivory hover:border-blaze hover:text-blaze font-mono text-[11px] uppercase tracking-wider transition-colors"
                  >
                    Co-Supervisor ↗
                  </a>
                </div>
              </div>

              {/* 04 Instant Vault Access */}
              <div className="bg-carbon-soft p-6 flex flex-col justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blaze font-semibold">
                    04 / Research Vault
                  </span>
                  <h3 className="font-display font-bold text-lg text-ivory mt-1">
                    Paper &amp; Poster
                  </h3>
                  <p className="text-xs text-ivory/65 mt-1 leading-relaxed">
                    Download the published paper or visual research overview directly.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <a
                    href="https://drive.google.com/file/d/1iay1a65X-jzE0gQtkCxNDtR7U9sPQGpo/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 border border-ivory/25 text-ivory hover:border-blaze hover:text-blaze font-mono text-[11px] uppercase tracking-wider transition-colors"
                  >
                    Paper PDF ↗
                  </a>
                  <a
                    href="https://drive.google.com/file/d/1AWB1VVW2bKxlolKpfoYF8mCP5uGjm-MR/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 border border-ivory/25 text-ivory hover:border-blaze hover:text-blaze font-mono text-[11px] uppercase tracking-wider transition-colors"
                  >
                    Poster ↗
                  </a>
                </div>
              </div>
            </div>

            {/* One-Click Topic Dispatch Strip */}
            <div className="p-6 bg-carbon space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ivory/55">
                Start a Direct Email by Topic
              </p>
              <div className="flex flex-wrap gap-2.5">
                {QUICK_TOPICS.map((topic) => (
                  <a
                    key={topic.label}
                    href={`mailto:${TEAM_EMAIL}?subject=${encodeURIComponent(topic.subject)}`}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-carbon-panel border border-ivory/15 hover:border-blaze hover:bg-blaze hover:text-carbon font-mono text-xs font-semibold text-ivory transition-colors"
                  >
                    <span>{topic.label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
