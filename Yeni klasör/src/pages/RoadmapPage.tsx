import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function RoadmapPage() {
  const { t, archetypeConfig, prefersReducedMotion } = useApp();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <div className="mx-auto max-w-[1320px] px-4 pb-24 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      {/* Roadmap Header */}
      <header className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-studio-slate">
          {t.roadmap.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-studio-ink sm:text-5xl lg:text-6xl">
          {t.roadmap.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-studio-slate sm:text-base lg:text-lg">
          {t.roadmap.subtitle}
        </p>
      </header>

      {/* Phases 1–4 Grid */}
      <section className="mt-12 grid gap-6 md:grid-cols-2">
        {t.roadmap.phases.map((phase) => (
          <motion.article
            key={phase.code}
            {...revealProps}
            className={`flex flex-col justify-between rounded-[28px] border p-6 shadow-[0_14px_34px_-16px_rgba(20,20,19,0.1)] sm:p-8 ${
              phase.active
                ? 'border-studio-ink/20 bg-studio-ceramic ring-1 ring-studio-ink/10'
                : 'border-studio-ink/10 bg-studio-ceramic/80'
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold tracking-wider text-studio-slate">
                  {phase.code}
                </span>
                <span
                  className="chromatic-morph rounded-full border border-studio-ink/12 px-3 py-1 font-mono text-[11px] font-semibold"
                  style={
                    phase.active
                      ? { backgroundColor: archetypeConfig.pillBg, color: archetypeConfig.pillInk }
                      : { backgroundColor: '#E4E2DC', color: '#141413' }
                  }
                >
                  {phase.status}
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-studio-ink">
                {phase.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-studio-slate">{phase.desc}</p>

              <ul className="mt-5 space-y-2.5 border-t border-studio-ink/10 pt-5 text-sm text-studio-ink">
                {phase.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="chromatic-morph mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: phase.active ? archetypeConfig.arcColor : '#E4E2DC',
                        color: phase.active ? archetypeConfig.arcInk : '#141413',
                      }}
                    >
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </section>

      {/* FAQ Section — Zero-Shift CSS Grid Accordion (grid-template-rows: 0fr -> 1fr) */}
      <section className="mt-20 grid gap-10 lg:grid-cols-12" aria-labelledby="faq-heading">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-studio-slate">
            {t.roadmap.faqEyebrow}
          </p>
          <h2
            id="faq-heading"
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-studio-ink sm:text-4xl"
          >
            {t.roadmap.faqTitle}
          </h2>
          <div className="mt-6">
            <Link
              to="/early-access"
              className="chromatic-morph inline-flex items-center gap-2 rounded-full border border-studio-ink/15 px-5 py-3 font-mono text-xs font-semibold transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
              style={{
                backgroundColor: archetypeConfig.pillBg,
                color: archetypeConfig.pillInk,
              }}
            >
              <span>{t.nav.earlyAccess}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {t.roadmap.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.q}
                className="rounded-[22px] border border-studio-ink/10 bg-studio-ceramic transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-base font-bold text-studio-ink sm:text-lg">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-studio-slate transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-studio-ink' : ''
                    }`}
                  />
                </button>

                {/* Locked Zero-Shift CSS Grid Accordion Disclosure */}
                <div className="accordion-grid" data-open={isOpen ? 'true' : 'false'}>
                  <div>
                    <p className="border-t border-studio-ink/8 px-5 pb-5 pt-3 text-sm leading-relaxed text-studio-slate sm:px-6">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
