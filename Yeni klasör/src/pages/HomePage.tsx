import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HeroTrioPodium } from '../components/home/HeroTrioPodium';
import { DesktopSimulator } from '../components/home/DesktopSimulator';
import { AsymmetricCapabilities } from '../components/home/AsymmetricCapabilities';

export default function HomePage() {
  const { t, archetypeConfig, prefersReducedMotion } = useApp();

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <div>
      {/* HERO — CONCEPT C: Üçlü Koleksiyon Podyumu */}
      <HeroTrioPodium />

      {/* LIVE INTERACTIVE DESKTOP & MULTI-MONITOR SIMULATOR */}
      <DesktopSimulator />

      {/* ASYMMETRIC PRODUCT ARCHITECTURE STORY */}
      <AsymmetricCapabilities />

      {/* 3-STEP ONBOARDING FLOW */}
      <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-studio-slate">
            {t.home.stepsEyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-studio-ink sm:text-4xl">
            {t.home.stepsTitle}
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.home.steps.map((step) => (
            <motion.div
              key={step.num}
              {...revealProps}
              className="flex flex-col justify-between rounded-[26px] border border-studio-ink/10 bg-studio-ceramic p-6 shadow-[0_12px_28px_-14px_rgba(20,20,19,0.1)] sm:p-7"
            >
              <div>
                <span
                  className="chromatic-morph inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-studio-ink/12 font-mono text-xs font-semibold"
                  style={{
                    backgroundColor: archetypeConfig.arcColor,
                    color: archetypeConfig.arcInk,
                  }}
                >
                  {step.num}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-studio-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-studio-slate">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CLOSING EARLY ACCESS CALL WITH SIGNATURE STUDIO CHROMATIC ARC */}
      <section className="mx-auto max-w-[1320px] px-4 pb-24 pt-6 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[34px] border border-studio-ink/12 bg-studio-ceramic px-6 pb-16 pt-12 text-center shadow-[0_24px_56px_-22px_rgba(20,20,19,0.16)] sm:px-12 sm:pt-16">
          <div
            aria-hidden="true"
            className="chromatic-morph pointer-events-none absolute inset-x-[-10%] bottom-[-55%] h-[82%] rounded-t-[50%_100%]"
            style={{ backgroundColor: archetypeConfig.arcColor }}
          />
          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-studio-slate">
              {t.home.closingEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-studio-ink sm:text-5xl">
              {t.home.closingTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-studio-ink/80 sm:text-base">
              {t.home.closingDesc}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/early-access"
                className="inline-flex items-center gap-2 rounded-full bg-studio-ink px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-studio-ceramic shadow-[0_14px_28px_-10px_rgba(20,20,19,0.35)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
              >
                <span>{t.home.closingBtn}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/characters"
                className="studio-ceramic inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-mono text-xs font-semibold text-studio-ink transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
              >
                <span>{t.nav.characters}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
