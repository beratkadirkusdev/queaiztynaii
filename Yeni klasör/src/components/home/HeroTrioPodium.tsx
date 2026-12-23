import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Layers, Monitor, Sparkles, Timer } from 'lucide-react';
import { ARCHETYPES, ARCHETYPE_ORDER, type ArchetypeId } from '../../config/archetypes';
import { useApp } from '../../context/AppContext';
import { AcrylicCard } from '../ui/AcrylicCard';

type PodiumSlot = 'left' | 'center' | 'right';

function getPodiumSlot(id: ArchetypeId, active: ArchetypeId): PodiumSlot {
  if (id === active) return 'center';
  const orderMap: Record<ArchetypeId, { left: ArchetypeId; right: ArchetypeId }> = {
    mio: { left: 'ren', right: 'sera' },
    sera: { left: 'mio', right: 'ren' },
    ren: { left: 'sera', right: 'mio' },
  };
  return orderMap[active].left === id ? 'left' : 'right';
}

export function HeroTrioPodium() {
  const {
    t,
    activeArchetype,
    setActiveArchetype,
    archetypeConfig,
    setIsOverlayOpen,
    prefersReducedMotion,
  } = useApp();

  const stageRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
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

  // Clamped pixel parallax bounds: max 16px (back), 32px (center), 20px (wings), 48px (front acrylic cards)
  const factor = prefersReducedMotion ? 0 : isMobile ? 0.6 : 1;
  const arcY = useTransform(smoothProgress, [0, 1], [8 * factor, -8 * factor]);
  const centerY = useTransform(smoothProgress, [0, 1], [16 * factor, -16 * factor]);
  const wingY = useTransform(smoothProgress, [0, 1], [10 * factor, -10 * factor]);
  const frontCardsY = useTransform(smoothProgress, [0, 1], [24 * factor, -24 * factor]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || isMobile || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({
      x: Math.max(-6, Math.min(6, nx * 12)),
      y: Math.max(-6, Math.min(6, ny * 12)),
    });
  };

  const handlePointerLeave = () => {
    setPointerOffset({ x: 0, y: 0 });
  };

  const activeCopy = t.archetypes[activeArchetype];

  return (
    <section
      className="relative overflow-hidden pt-20 sm:pt-24 lg:pt-[92px]"
      aria-labelledby="hero-heading"
    >
      {/* DEDICATED TYPOGRAPHY & CONTROLS SAFE-ZONE (calibrated so podium + arc appear cleanly in 1440x900 fold) */}
      <div className="relative z-20 mx-auto max-w-[1160px] px-4 text-center sm:px-6">
        <div className="studio-ceramic inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wide text-studio-ink">
          <span
            className="chromatic-morph h-2 w-2 rounded-full border border-studio-ink/20"
            style={{ backgroundColor: archetypeConfig.arcColor }}
            aria-hidden="true"
          />
          <span>{t.home.badge}</span>
        </div>

        <h1
          id="hero-heading"
          className="mx-auto mt-3.5 max-w-4xl font-display text-[2.2rem] font-extrabold leading-[1.03] tracking-[-0.035em] text-studio-ink sm:text-5xl lg:text-[3.75rem]"
        >
          {t.home.headlineLine1}
          <br />
          <span>{t.home.headlineLine2}</span>
        </h1>

        <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-studio-slate sm:text-base">
          {t.home.subtitle}
        </p>

        {/* Primary CTA Pair */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <Link
            to="/early-access"
            className="chromatic-morph inline-flex items-center gap-2 rounded-full border border-studio-ink/15 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider shadow-[0_14px_30px_-12px_rgba(20,20,19,0.28)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97] sm:px-7"
            style={{
              backgroundColor: archetypeConfig.pillBg,
              color: archetypeConfig.pillInk,
            }}
          >
            <span>{t.home.ctaPrimary}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setIsOverlayOpen(true)}
            className="studio-ceramic inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono text-xs font-semibold tracking-wide text-studio-ink transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.home.ctaTryOverlay}</span>
          </button>
        </div>

        {/* Shared-Layout 3-Character Pill Switcher */}
        <div
          role="tablist"
          aria-label={t.nav.quickModeTitle}
          className="studio-ceramic mx-auto mt-5 inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full p-1.5"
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
                className={`relative z-10 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 ${
                  selected ? 'text-studio-ceramic' : 'text-studio-slate hover:text-studio-ink'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="hero-mode-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 -z-10 rounded-full bg-studio-ink"
                  />
                )}
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/20"
                  style={{ backgroundColor: cfg.arcColor }}
                  aria-hidden="true"
                />
                <span>{copy.name}</span>
                <span
                  className={`hidden font-normal sm:inline ${
                    selected ? 'text-studio-ceramic/70' : 'text-studio-slate/80'
                  }`}
                >
                  — {copy.role}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* DEDICATED 3-PLANE PARALLAX TRIO ANIME PODIUM STAGE (CONCEPT C) */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative mx-auto mt-6 min-h-[390px] max-w-[1440px] px-2 pt-4 sm:mt-8 sm:min-h-[450px] sm:px-6 lg:min-h-[485px]"
      >
        {/* PLANE 1 (BACK): Giant Single-Piece Convex Chromatic Arc (max 16px parallax) */}
        <motion.div
          style={{ y: arcY }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 bottom-0 top-[46%] sm:inset-x-6 sm:top-[44%] lg:inset-x-10 lg:top-[43%]"
        >
          <div
            className="chromatic-morph h-full w-full rounded-b-[28px] rounded-t-[50%_110px] border border-studio-ink/10 shadow-[inset_0_2px_0_rgba(255,255,255,0.45)] sm:rounded-t-[50%_170px] lg:rounded-t-[50%_215px]"
            style={{ backgroundColor: archetypeConfig.arcColor }}
          />
        </motion.div>

        {/* PLANE 2 (MIDDLE): Three True-Alpha Human Anime Characters Standing on the Horizon */}
        <div className="relative z-10 mx-auto flex h-[310px] max-w-[920px] items-end justify-center sm:h-[375px] lg:h-[415px]">
          {ARCHETYPE_ORDER.map((id) => {
            const cfg = ARCHETYPES[id];
            const copy = t.archetypes[id];
            const slot = getPodiumSlot(id, activeArchetype);
            const isCenter = slot === 'center';

            const xOffset = isCenter
              ? 0
              : isMobile
                ? slot === 'left'
                  ? -112
                  : 112
                : slot === 'left'
                  ? -245
                  : 245;
            const yOffset = isCenter ? 0 : isMobile ? 16 : 20;
            const scaleVal = isCenter ? 1 : isMobile ? 0.56 : 0.76;

            return (
              <motion.div
                key={id}
                style={{ y: isCenter ? centerY : wingY }}
                animate={{
                  x: xOffset,
                  scale: scaleVal,
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.08 }
                    : { type: 'spring', stiffness: 250, damping: 28, mass: 0.9 }
                }
                className={`absolute bottom-5 flex flex-col items-center sm:bottom-7 ${
                  isCenter ? 'z-20' : 'z-10'
                }`}
              >
                <div
                  style={{ transform: `translate3d(0, ${yOffset}px, 0)` }}
                  className="relative flex flex-col items-center"
                >
                  {isCenter ? (
                    <div className="relative flex flex-col items-center">
                      <img
                        src={cfg.characterSrc}
                        alt={copy.fullLabel}
                        width={480}
                        height={1120}
                        className="relative z-10 h-[272px] w-auto select-none object-contain object-bottom sm:h-[345px] lg:h-[395px]"
                        draggable={false}
                      />
                      <div
                        aria-hidden="true"
                        className="chromatic-morph -mt-3 h-6 w-36 rounded-[100%] blur-md sm:h-7 sm:w-48"
                        style={{ backgroundColor: archetypeConfig.shadowTint }}
                      />
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveArchetype(id)}
                      aria-label={`${copy.fullLabel} — ${t.home.clickToSelect}`}
                      className="group relative flex flex-col items-center rounded-[28px] p-1 transition-transform duration-200 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-studio-ink"
                    >
                      {/* Solid opacity: 1 so bold colored arc NEVER bleeds through the character */}
                      <img
                        src={cfg.characterSrc}
                        alt={copy.fullLabel}
                        width={480}
                        height={1120}
                        className="relative z-10 h-[272px] w-auto select-none object-contain object-bottom brightness-[0.95] transition-[filter] duration-200 group-hover:brightness-100 sm:h-[345px] lg:h-[395px]"
                        draggable={false}
                      />
                      <div
                        aria-hidden="true"
                        className="chromatic-morph -mt-3 h-5 w-28 rounded-[100%] blur-md sm:w-40"
                        style={{ backgroundColor: archetypeConfig.shadowTint }}
                      />
                      <span className="mt-1.5 hidden rounded-full border border-studio-ink/15 bg-studio-ceramic/95 px-3 py-0.5 font-mono text-[11px] font-semibold text-studio-ink shadow-sm sm:inline-flex">
                        {copy.name}
                      </span>
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* PLANE 3 (FOREGROUND): 3 Orbiting Refractive Acrylic Cards on XL+ Desktop (zero wing overlap) */}
        <motion.div
          style={{
            y: frontCardsY,
            x: isMobile ? 0 : pointerOffset.x,
          }}
          className="pointer-events-none absolute inset-0 z-30 hidden xl:block"
        >
          {/* Card 1 (Left-front): Translucent Focus Overlay Window */}
          <div
            className="pointer-events-auto absolute left-8 top-[16%] w-[276px]"
            style={{
              transform: `translate3d(${pointerOffset.x * 0.5}px, ${pointerOffset.y * 0.8}px, 0)`,
            }}
          >
            <AcrylicCard className="p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-wider text-studio-ink">
                  <Layers className="h-3.5 w-3.5 shrink-0" />
                  {t.home.cardOverlayTitle}
                </span>
                <span
                  className="chromatic-morph shrink-0 whitespace-nowrap rounded-full border border-studio-ink/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold"
                  style={{
                    backgroundColor: archetypeConfig.pillBg,
                    color: archetypeConfig.pillInk,
                  }}
                >
                  {t.home.cardOverlayBadge}
                </span>
              </div>
              <p className="mt-2.5 text-xs font-medium leading-relaxed text-studio-ink">
                “{activeCopy.overlayQuote}”
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-studio-ink/10 pt-2 font-mono text-[10px] text-studio-slate">
                <span>{activeCopy.fullLabel}</span>
                <span>Alt + Q</span>
              </div>
            </AcrylicCard>
          </div>

          {/* Card 2 (Right-upper): Mini Acrylic Flow Timer Badge */}
          <div
            className="pointer-events-auto absolute right-10 top-[10%] w-[232px]"
            style={{
              transform: `translate3d(${pointerOffset.x * -0.4}px, ${pointerOffset.y * 0.7}px, 0)`,
            }}
          >
            <AcrylicCard className="p-3.5">
              <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-studio-slate">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono">
                  <Timer className="h-3.5 w-3.5 text-studio-ink" />
                  {t.home.cardTimerTitle}
                </span>
                <span
                  className="chromatic-morph h-2 w-2 rounded-full"
                  style={{ backgroundColor: archetypeConfig.accentHex }}
                />
              </div>
              <div className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-studio-ink tabular-nums">
                24:18
              </div>
              <p className="mt-0.5 text-[11px] font-medium text-studio-slate">
                {t.home.cardTimerSub}
              </p>
            </AcrylicCard>
          </div>

          {/* Card 3 (Right-lower): Secondary Monitor Companion Status */}
          <div
            className="pointer-events-auto absolute bottom-8 right-10 w-[262px]"
            style={{
              transform: `translate3d(${pointerOffset.x * 0.6}px, ${pointerOffset.y * -0.6}px, 0)`,
            }}
          >
            <AcrylicCard className="p-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-studio-ink/10 bg-studio-ceramic text-studio-ink">
                  <Monitor className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold text-studio-ink">
                    {t.home.cardMonitorTitle}
                  </p>
                  <p className="truncate text-[11px] text-studio-slate">
                    {t.home.cardMonitorStatus}
                  </p>
                </div>
              </div>
            </AcrylicCard>
          </div>
        </motion.div>

        {/* MOBILE & TABLET (<1280px) ANTI-CROWDING: Strictly ONE compact refractive acrylic status card */}
        <div className="relative z-30 mx-auto max-w-[360px] pb-5 pt-2 xl:hidden">
          <AcrylicCard className="px-4 py-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-studio-ink">
                {activeCopy.fullLabel}
              </span>
              <span className="font-mono text-xs font-semibold text-studio-ink tabular-nums">
                24:18
              </span>
            </div>
            <p className="mt-1.5 text-xs font-medium leading-snug text-studio-ink/90">
              “{activeCopy.overlayQuote}”
            </p>
          </AcrylicCard>
        </div>

        {/* Subtle interaction prompt anchored cleanly on the bottom arc on XL desktop */}
        <div className="relative z-20 hidden pb-5 pt-1 text-center xl:block">
          <p
            className="chromatic-morph inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold"
            style={{
              color: archetypeConfig.arcInk,
              backgroundColor: 'rgba(255,255,255,0.25)',
            }}
          >
            <span>{t.home.podiumHint}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
