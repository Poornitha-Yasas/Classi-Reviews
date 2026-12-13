import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { VAULT_ITEMS } from '../data/projectData';

gsap.registerPlugin(ScrollTrigger);

const VAULT_TABS = ['All', 'Documents', 'Presentations'];

const Downloads = () => {
  const [activeTab, setActiveTab] = useState('All');
  const listRef = useRef(null);
  const hasInteractedRef = useRef(false);

  const visibleItems =
    activeTab === 'All'
      ? VAULT_ITEMS
      : VAULT_ITEMS.filter((item) => item.category === activeTab);

  useGSAP(
    () => {
      if (!hasInteractedRef.current) return undefined;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.vault-row',
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: 0.04,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      });

      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    { scope: listRef, dependencies: [activeTab] }
  );

  const handleTabChange = (tab) => {
    hasInteractedRef.current = true;
    setActiveTab(tab);
  };

  return (
    <section id="downloads" className="bg-ivory text-carbon py-20 sm:py-28">
      <div className="editorial-container space-y-10">
        <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b-2 border-carbon">
          <div>
            <span className="act-label text-blaze font-semibold">
              <span className="w-8 h-[2px] bg-blaze" />
              ACT 06 — ARCHIVE VAULT
            </span>
            <h2 className="display-lg text-carbon mt-3">
              Research <span className="text-blaze">Documents &amp; Decks</span>
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap border-2 border-carbon bg-white self-start lg:self-auto"
            role="tablist"
            aria-label="Filter archive vault"
          >
            {VAULT_TABS.map((tab) => {
              const active = activeTab === tab;
              const count =
                tab === 'All'
                  ? VAULT_ITEMS.length
                  : VAULT_ITEMS.filter((i) => i.category === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTabChange(tab)}
                  className={`px-3.5 sm:px-4 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors border-r last:border-r-0 border-carbon ${
                    active
                      ? 'bg-blaze text-carbon font-bold'
                      : 'text-carbon/75 hover:bg-ivory-warm hover:text-carbon'
                  }`}
                >
                  {tab} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Archival Vault Index Table */}
        <div ref={listRef} className="reveal-up border-2 border-carbon bg-white divide-y divide-carbon/15">
          <div className="hidden md:grid md:grid-cols-12 gap-4 px-6 py-3.5 bg-carbon text-ivory font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="col-span-2">Catalog ID</span>
            <span className="col-span-4">Deliverable Title</span>
            <span className="col-span-2">Type / Scope</span>
            <span className="col-span-2">Submitted</span>
            <span className="col-span-2 text-right">Access</span>
          </div>

          {visibleItems.map((item) => (
            <div
              key={item.code}
              className="vault-row group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center px-5 sm:px-6 py-5 transition-colors duration-200 hover:bg-blaze-tint"
            >
              <div className="md:col-span-2 flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-blaze whitespace-nowrap">
                  {item.code}
                </span>
                <span className="font-mono text-[10px] px-2 py-0.5 border border-carbon/20 bg-ivory text-carbon font-semibold whitespace-nowrap">
                  {item.format}
                </span>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display font-bold text-lg text-carbon group-hover:text-blaze-deep transition-colors">
                  {item.title}
                </h3>
              </div>

              <div className="md:col-span-2 flex flex-wrap items-center gap-1.5 font-mono text-xs text-carbon/70">
                <span>{item.category}</span>
                <span className="text-carbon/30">•</span>
                <span className="font-semibold text-carbon">{item.scope}</span>
              </div>

              <div className="md:col-span-2 font-mono text-xs text-carbon/65">{item.date}</div>

              <div className="md:col-span-2 md:text-right pt-2 md:pt-0">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 lg:px-4 py-2 bg-carbon group-hover:bg-blaze text-ivory group-hover:text-carbon font-mono text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors"
                >
                  <span>Download</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Downloads;
