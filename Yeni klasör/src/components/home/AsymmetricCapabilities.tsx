import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Monitor, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AcrylicCard } from '../ui/AcrylicCard';

export function AsymmetricCapabilities() {
  const { t, archetypeConfig, setIsOverlayOpen, prefersReducedMotion } = useApp();

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-studio-slate">
          {t.home.capEyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-studio-ink sm:text-4xl lg:text-5xl">
          {t.home.capTitle}
        </h2>
      </div>

      {/* ASYMMETRIC ROW 1: 7 / 5 split */}
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <motion.article
          {...revealProps}
          className="chromatic-morph relative flex flex-col justify-between overflow-hidden rounded-[30px] border border-studio-ink/12 p-7 sm:p-9 lg:col-span-7"
          style={{
            backgroundColor: archetypeConfig.arcColor,
            color: archetypeConfig.arcInk,
          }}
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/35 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider">
              <Layers className="h-3.5 w-3.5" />
              {t.home.capCards.overlayTag}
            </span>
            <h3 className="mt-5 max-w-xl font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              {t.home.capCards.overlayTitle}
            </h3>
            <p className="mt-3 max-w-lg text-sm font-medium leading-relaxed sm:text-base">
              {t.home.capCards.overlayDesc}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setIsOverlayOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-studio-ink px-5 py-2.5 font-mono text-xs font-semibold text-studio-ceramic transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
            >
              <span>{t.home.ctaTryOverlay}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold">
              <span className="rounded-lg border border-current/20 bg-white/30 px-2.5 py-1">
                25% – 95% α
              </span>
              <span className="rounded-lg border border-current/20 bg-white/30 px-2.5 py-1">
                Click-Through
              </span>
            </div>
          </div>
        </motion.article>

        <motion.article
          {...revealProps}
          className="flex flex-col justify-between rounded-[30px] border border-studio-ink/10 bg-studio-ceramic p-7 shadow-[0_16px_36px_-18px_rgba(20,20,19,0.12)] sm:p-9 lg:col-span-5"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-studio-ink/10 bg-studio-stone px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-studio-ink">
              <Monitor className="h-3.5 w-3.5" />
              {t.home.capCards.monitorTag}
            </span>
            <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-studio-ink sm:text-3xl">
              {t.home.capCards.monitorTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-studio-slate sm:text-base">
              {t.home.capCards.monitorDesc}
            </p>
          </div>

          {/* Graphic Dual-Screen Architectural Diagram */}
          <div className="mt-7 grid grid-cols-5 gap-2.5 rounded-2xl border border-studio-ink/10 bg-studio-stone/80 p-3.5">
            <div className="col-span-3 flex h-24 flex-col justify-between rounded-xl border border-studio-ink/10 bg-studio-ceramic p-3">
              <span className="font-mono text-[10px] font-semibold text-studio-slate">DISPLAY 1</span>
              <div className="space-y-1.5">
                <div className="h-2 w-4/5 rounded bg-studio-ink/15" />
                <div className="h-2 w-3/5 rounded bg-studio-ink/10" />
              </div>
            </div>
            <div
              className="chromatic-morph col-span-2 flex h-24 flex-col items-center justify-between overflow-hidden rounded-xl border border-studio-ink/15 px-2 pt-2"
              style={{ backgroundColor: archetypeConfig.arcColor }}
            >
              <span
                className="font-mono text-[9px] font-semibold"
                style={{ color: archetypeConfig.arcInk }}
              >
                DISPLAY 2
              </span>
              <img
                src={archetypeConfig.characterSrc}
                alt="Quee"
                className="h-16 w-16 object-cover object-top"
              />
            </div>
          </div>
        </motion.article>
      </div>

      {/* ASYMMETRIC ROW 2: 5 / 7 Local-First Privacy Architecture */}
      <motion.article
        {...revealProps}
        className="mt-6 grid items-center gap-8 rounded-[30px] border border-studio-ink/12 bg-studio-ink p-7 text-studio-ceramic sm:p-10 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-studio-ceramic">
            <ShieldCheck className="h-3.5 w-3.5" />
            {t.home.capCards.privacyTag}
          </span>
          <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            {t.home.capCards.privacyTitle}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-studio-ceramic/75 sm:text-base">
            {t.home.capCards.privacyDesc}
          </p>
          <div className="mt-6">
            <Link
              to="/features"
              className="chromatic-morph inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-semibold transition-transform duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: archetypeConfig.pillBg,
                color: archetypeConfig.pillInk,
              }}
            >
              <span>{t.home.closingSecondary}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
          {t.home.capCards.privacyStats.map((stat) => (
            <AcrylicCard
              key={stat.label}
              className="!border-white/15 !bg-white/10 !shadow-none px-4 py-3.5 text-studio-ceramic"
              specular={false}
            >
              <span className="block font-mono text-[10px] uppercase tracking-wider text-studio-ceramic/65">
                {stat.label}
              </span>
              <span className="mt-1 block font-display text-lg font-bold text-studio-ceramic">
                {stat.value}
              </span>
            </AcrylicCard>
          ))}
        </div>
      </motion.article>
    </section>
  );
}
