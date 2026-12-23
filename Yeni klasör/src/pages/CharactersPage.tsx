import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, MessageSquare, Sparkles } from 'lucide-react';
import { ARCHETYPES, ARCHETYPE_ORDER } from '../config/archetypes';
import { useApp } from '../context/AppContext';
import { AcrylicCard } from '../components/ui/AcrylicCard';

type ScenarioKey = 'deepCode' | 'tabDrift' | 'lateBreak';

export default function CharactersPage() {
  const {
    t,
    language,
    activeArchetype,
    setActiveArchetype,
    archetypeConfig,
    setIsOverlayOpen,
    prefersReducedMotion,
  } = useApp();

  const [scenario, setScenario] = useState<ScenarioKey>('deepCode');
  const stageRef = useRef<HTMLDivElement>(null);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  // Clamped pixel parallax bounds (16px / 32px / 48px, 40% reduced on mobile, 0 for reduced motion)
  const factor = prefersReducedMotion ? 0 : isMobile ? 0.6 : 1;
  const arcY = useTransform(smoothProgress, [0, 1], [8 * factor, -8 * factor]);
  const characterY = useTransform(smoothProgress, [0, 1], [16 * factor, -16 * factor]);
  const hudY = useTransform(smoothProgress, [0, 1], [24 * factor, -24 * factor]);

  const activeCopy = t.archetypes[activeArchetype];
  const currentScenario = activeCopy.scenarios[scenario];

  return (
    <div className="mx-auto max-w-[1360px] px-4 pb-24 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      {/* Page Title */}
      <header className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-studio-slate">
          {t.characters.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-studio-ink sm:text-5xl lg:text-6xl">
          {t.characters.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-studio-slate sm:text-base lg:text-lg">
          {t.characters.subtitle}
        </p>
      </header>

      {/* CONCEPT B — "Editoryal İkili Sahne": Strict 5 / 7 column split */}
      <section className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* LEFT COLUMN (5 cols): Character Selector, Dossier, Cadence Meter & Interactive Scenarios */}
        <div className="space-y-6 lg:col-span-5">
          {/* Character Selector Tabs */}
          <div
            role="tablist"
            aria-label={t.nav.quickModeTitle}
            className="studio-ceramic inline-flex w-full flex-wrap gap-1.5 rounded-[22px] p-1.5"
          >
            {ARCHETYPE_ORDER.map((id) => {
              const cfg = ARCHETYPES[id];
              const copy = t.archetypes[id];
              const selected = activeArchetype === id;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveArchetype(id)}
                  className={`relative z-10 flex flex-1 items-center justify-center gap-2 rounded-2xl px-3 py-2.5 text-xs font-semibold transition-colors ${
                    selected ? 'text-studio-ceramic' : 'text-studio-slate hover:text-studio-ink'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="characters-tab-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 -z-10 rounded-2xl bg-studio-ink"
                    />
                  )}
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/20"
                    style={{ backgroundColor: cfg.arcColor }}
                  />
                  <span>{copy.name}</span>
                </button>
              );
            })}
          </div>

          {/* Identity Dossier Card */}
          <div className="rounded-[28px] border border-studio-ink/10 bg-studio-ceramic p-6 shadow-[0_14px_34px_-16px_rgba(20,20,19,0.12)] sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-studio-ink">
                  {activeCopy.name}
                </h2>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-studio-slate">
                  {activeCopy.role}
                </p>
              </div>
              <div
                className="chromatic-morph flex h-12 w-12 items-end justify-center overflow-hidden rounded-2xl border border-studio-ink/15 shadow-inner"
                style={{ backgroundColor: archetypeConfig.arcColor }}
                title={activeCopy.shortTag}
              >
                <img
                  src={archetypeConfig.characterSrc}
                  alt={activeCopy.fullLabel}
                  className="h-12 w-12 object-cover object-top"
                />
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-studio-ink/85 sm:text-base">
              {activeCopy.philosophy}
            </p>

            {/* Style, Tone, Best For Specs */}
            <dl className="mt-6 space-y-4 border-t border-studio-ink/10 pt-5 text-sm">
              <div>
                <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-studio-slate">
                  {t.characters.styleLabel}
                </dt>
                <dd className="mt-1 text-studio-ink">{activeCopy.styleNote}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-studio-slate">
                  {t.characters.toneLabel}
                </dt>
                <dd className="mt-1 text-studio-ink">{activeCopy.toneSummary}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-studio-slate">
                  {t.characters.bestForLabel}
                </dt>
                <dd className="mt-1 text-studio-ink">{activeCopy.bestFor}</dd>
              </div>
            </dl>

            {/* Intervention Frequency Meter */}
            <div className="mt-6 rounded-2xl border border-studio-ink/10 bg-studio-stone/75 p-4">
              <div className="flex items-center justify-between font-mono text-xs font-semibold text-studio-ink">
                <span>{t.characters.cadenceLabel}</span>
                <span>
                  {archetypeConfig.cadenceLabel[language]} ({archetypeConfig.interventionScore}%)
                </span>
              </div>
              <div className="mt-2.5 h-2.5 overflow-hidden rounded-full bg-studio-ceramic">
                <motion.div
                  animate={{ width: `${archetypeConfig.interventionScore}%` }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.05 }
                      : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="chromatic-morph h-full rounded-full"
                  style={{ backgroundColor: archetypeConfig.arcColor }}
                />
              </div>
            </div>
          </div>

          {/* Interactive Desktop Dialogue Scenarios */}
          <div className="rounded-[28px] border border-studio-ink/10 bg-studio-ceramic p-6 shadow-[0_14px_34px_-16px_rgba(20,20,19,0.1)]">
            <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-studio-slate">
              <MessageSquare className="h-3.5 w-3.5 text-studio-ink" />
              {t.characters.scenariosTitle}
            </h3>

            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {(['deepCode', 'tabDrift', 'lateBreak'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setScenario(key)}
                  aria-pressed={scenario === key}
                  className={`rounded-full border px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                    scenario === key
                      ? 'border-studio-ink bg-studio-ink text-studio-ceramic'
                      : 'border-studio-ink/12 bg-studio-stone/70 text-studio-ink hover:bg-studio-stone'
                  }`}
                >
                  {activeCopy.scenarios[key].label}
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-studio-ink/10 bg-studio-stone/75 p-4">
              <span className="block font-mono text-[11px] text-studio-slate">
                {currentScenario.context}
              </span>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-studio-ink">
                “{currentScenario.reply}”
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setIsOverlayOpen(true)}
                className="chromatic-morph inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-studio-ink/15 px-4 py-3 font-mono text-xs font-semibold transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
                style={{
                  backgroundColor: archetypeConfig.pillBg,
                  color: archetypeConfig.pillInk,
                }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t.characters.tryInOverlay}</span>
              </button>
              <Link
                to="/early-access"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-studio-ink px-4 py-3 font-mono text-xs font-semibold text-studio-ceramic transition-transform hover:-translate-y-0.5"
              >
                <span>{t.characters.joinWaitlist}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (7 cols): Dedicated Studio Stage with Sweeping Asymmetric Chromatic Arc */}
        <div className="lg:sticky lg:top-28 lg:col-span-7">
          <div
            ref={stageRef}
            onPointerMove={(e) => {
              if (prefersReducedMotion || isMobile || e.pointerType !== 'mouse') return;
              const rect = e.currentTarget.getBoundingClientRect();
              const nx = (e.clientX - rect.left) / rect.width - 0.5;
              const ny = (e.clientY - rect.top) / rect.height - 0.5;
              setPointerOffset({
                x: Math.max(-6, Math.min(6, nx * 12)),
                y: Math.max(-6, Math.min(6, ny * 12)),
              });
            }}
            onPointerLeave={() => setPointerOffset({ x: 0, y: 0 })}
            className="relative flex min-h-[500px] flex-col justify-between overflow-hidden rounded-[34px] border border-studio-ink/12 bg-studio-ceramic p-6 shadow-[0_24px_56px_-20px_rgba(20,20,19,0.16)] sm:min-h-[610px] sm:p-8"
          >
            {/* PLANE 1 (BACK): Sweeping Asymmetric Bottom-Right Chromatic Arc */}
            <motion.div
              style={{ y: arcY }}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-16 h-[62%] w-[124%]"
            >
              <div
                className="chromatic-morph h-full w-full rounded-tl-[72%_88%] rounded-tr-[35%_40%] border-t border-studio-ink/10 shadow-[inset_0_2px_0_rgba(255,255,255,0.4)]"
                style={{ backgroundColor: archetypeConfig.arcColor }}
              />
            </motion.div>

            {/* PLANE 3 (TOP-LEFT FOREGROUND HUD): Dedicated clear top corner */}
            <motion.div
              style={{
                y: hudY,
                x: isMobile ? 0 : pointerOffset.x,
              }}
              className="relative z-20 max-w-sm"
            >
              <AcrylicCard className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-studio-slate">
                    {t.characters.stageLiveHud}
                  </span>
                  <span
                    className="chromatic-morph whitespace-nowrap rounded-full border border-studio-ink/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold"
                    style={{
                      backgroundColor: archetypeConfig.pillBg,
                      color: archetypeConfig.pillInk,
                    }}
                  >
                    {activeCopy.name}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold leading-snug text-studio-ink">
                  “{currentScenario.reply}”
                </p>
              </AcrylicCard>
            </motion.div>

            {/* PLANE 2 (CENTER-RIGHT ANIME CHARACTER): Cross-Dissolve Swap with Micro-Scale Settle */}
            <motion.div
              style={{ y: characterY }}
              className="relative z-10 my-2 flex flex-1 flex-col items-center justify-end sm:items-end sm:pr-8"
            >
              <div className="relative flex flex-col items-center">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeArchetype}
                    src={archetypeConfig.characterSrc}
                    alt={activeCopy.fullLabel}
                    width={480}
                    height={1120}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.06 }
                        : { type: 'spring', stiffness: 310, damping: 28 }
                    }
                    className="relative z-10 h-[330px] w-auto select-none object-contain object-bottom sm:h-[430px]"
                    draggable={false}
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="chromatic-morph -mt-3 h-7 w-44 rounded-[100%] blur-md sm:w-56"
                  style={{ backgroundColor: archetypeConfig.shadowTint }}
                />
              </div>
            </motion.div>

            {/* Bottom Stage Caption */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 pt-2">
              <span
                className="chromatic-morph rounded-full bg-white/40 px-3 py-1 font-mono text-[11px] font-semibold"
                style={{ color: archetypeConfig.arcInk }}
              >
                {activeCopy.shortTag}
              </span>
              <span
                className="chromatic-morph rounded-full bg-white/25 px-3 py-1 text-xs font-semibold"
                style={{ color: archetypeConfig.arcInk }}
              >
                {t.characters.stageSwitchHint}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
