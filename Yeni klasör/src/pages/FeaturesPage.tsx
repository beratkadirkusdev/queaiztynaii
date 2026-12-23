import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Cpu,
  Layers,
  Lock,
  Monitor,
  MousePointerClick,
  ShieldBan,
  SlidersHorizontal,
} from 'lucide-react';
import { ARCHETYPES, ARCHETYPE_ORDER } from '../config/archetypes';
import { useApp } from '../context/AppContext';
import { AcrylicCard } from '../components/ui/AcrylicCard';

export default function FeaturesPage() {
  const { t, activeArchetype, setActiveArchetype, archetypeConfig, language, prefersReducedMotion } =
    useApp();

  // Section 1 interactive Click-Through sandbox
  const [sandboxClickThrough, setSandboxClickThrough] = useState(true);
  const [sandboxOpacity, setSandboxOpacity] = useState(64);
  const [underClicks, setUnderClicks] = useState(0);
  const [blockedFlash, setBlockedFlash] = useState(false);

  // Section 2 interactive distraction timeline (1 to 10 min)
  const [offTaskMinutes, setOffTaskMinutes] = useState(3);

  // Section 3 interactive dual-monitor active focus
  const [activeDisplay, setActiveDisplay] = useState<1 | 2>(1);

  const getTimelineCue = () => {
    if (activeArchetype === 'sera') {
      if (offTaskMinutes <= 1) {
        return language === 'tr'
          ? '60 sn doldu: Sera hemen dikkat işareti veriyor ve görev dışı sekmeyi vurguluyor.'
          : '60s mark: Sera flags the off-task tab immediately and nudges you back.';
      }
      return language === 'tr'
        ? `${offTaskMinutes} dk sapma: Kesin uyarı — "Hedef pencereye şimdi dön."`
        : `${offTaskMinutes}m drift: Direct prompt — "Return to your active workspace now."`;
    }
    if (activeArchetype === 'mio') {
      if (offTaskMinutes < 3) {
        return language === 'tr'
          ? 'Mio bunu kısa bir nefes molası olarak görüyor; henüz müdahale etmiyor.'
          : 'Mio treats this as a brief breather — no interruption yet.';
      }
      return language === 'tr'
        ? `${offTaskMinutes} dk geçti: Sakin bir hatırlatma — "Hazırsan ana görevine yumuşakça dönelim mi?"`
        : `${offTaskMinutes}m elapsed: Cozy nudge — "Ready to ease back into your main task?"`;
    }
    if (offTaskMinutes < 5) {
      return language === 'tr'
        ? 'Ren sessiz eşliği koruyor; seni bölmeden yalnızca köşede bekliyor.'
        : 'Ren holds quiet presence — waiting calmly without interrupting.';
    }
    return language === 'tr'
      ? `${offTaskMinutes} dk geçti: Tek satırlık dingin işaret — "Hazır olduğunda ana pencerene dönebilirsin."`
      : `${offTaskMinutes}m elapsed: Single quiet cue — "Your main workspace is ready whenever you return."`;
  };

  return (
    <div className="mx-auto max-w-[1320px] px-4 pb-24 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      {/* Page Header */}
      <header className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-studio-slate">
          {t.features.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-studio-ink sm:text-5xl lg:text-6xl">
          {t.features.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-studio-slate sm:text-base lg:text-lg">
          {t.features.subtitle}
        </p>
      </header>

      <div className="mt-14 space-y-12 lg:space-y-16">
        {/* SECTION 01: Adaptive Transparent Overlay & Interactive Click-Through Sandbox */}
        <section className="grid items-center gap-8 rounded-[32px] border border-studio-ink/10 bg-studio-ceramic p-6 shadow-[0_18px_40px_-20px_rgba(20,20,19,0.12)] sm:p-9 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-studio-slate">
              {t.features.sec1.tag}
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-studio-ink sm:text-3xl">
              {t.features.sec1.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-studio-slate sm:text-base">
              {t.features.sec1.desc}
            </p>
            <ul className="mt-5 space-y-2.5 text-sm font-medium text-studio-ink">
              {t.features.sec1.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span
                    className="chromatic-morph mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: archetypeConfig.arcColor,
                      color: archetypeConfig.arcInk,
                    }}
                  >
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Click-Through Layer Diagram */}
          <div className="rounded-[26px] border border-studio-ink/12 bg-studio-stone p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-studio-ink">
                <Layers className="h-4 w-4" />
                {t.features.sec1.sandboxTitle}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSandboxClickThrough((prev) => !prev);
                  setBlockedFlash(false);
                }}
                aria-pressed={sandboxClickThrough}
                className="chromatic-morph inline-flex items-center gap-1.5 rounded-full border border-studio-ink/15 px-3.5 py-1.5 font-mono text-[11px] font-semibold"
                style={
                  sandboxClickThrough
                    ? { backgroundColor: archetypeConfig.pillBg, color: archetypeConfig.pillInk }
                    : { backgroundColor: '#141413', color: '#F5F4F0' }
                }
              >
                <MousePointerClick className="h-3.5 w-3.5" />
                <span>
                  {t.features.sec1.toggleLabel}: {sandboxClickThrough ? 'ON' : 'OFF'}
                </span>
              </button>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-xl border border-studio-ink/10 bg-studio-ceramic px-3.5 py-2.5">
              <SlidersHorizontal className="h-3.5 w-3.5 text-studio-slate" />
              <span className="font-mono text-[11px] font-semibold text-studio-ink">
                {t.features.sec1.opacityLabel}
              </span>
              <input
                type="range"
                min={25}
                max={95}
                value={sandboxOpacity}
                onChange={(e) => setSandboxOpacity(Number(e.target.value))}
                aria-label={t.features.sec1.opacityLabel}
                className="flex-1 cursor-pointer accent-studio-ink"
              />
              <span className="font-mono text-xs font-semibold tabular-nums">{sandboxOpacity}%</span>
            </div>

            {/* Layered Target Stage */}
            <div className="relative mt-4 flex min-h-[220px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-studio-ink/12 bg-[#1D1E21] p-6 text-center">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 font-mono text-[11px] font-semibold text-white">
                {t.features.sec1.clicksLabel}:{' '}
                <strong className="tabular-nums" style={{ color: archetypeConfig.arcColor }}>
                  {underClicks}
                </strong>
              </span>

              {/* REAL underlying workspace button */}
              <button
                type="button"
                onClick={() => setUnderClicks((c) => c + 1)}
                className="rounded-full border border-white/25 bg-white px-5 py-2.5 font-mono text-xs font-semibold text-studio-ink shadow-md transition-transform active:scale-95"
              >
                {t.features.sec1.underTargetBtn}
              </button>

              {/* Translucent Acrylic Overlay sitting DIRECTLY on top of the underlying button */}
              <div
                onClick={() => {
                  if (!sandboxClickThrough) {
                    setBlockedFlash(true);
                    window.setTimeout(() => setBlockedFlash(false), 600);
                  }
                }}
                style={{ opacity: sandboxOpacity / 100 }}
                className={`refractive-acrylic absolute inset-5 flex flex-col items-center justify-between rounded-2xl p-4 transition-all duration-200 ${
                  sandboxClickThrough
                    ? 'pointer-events-none'
                    : 'pointer-events-auto cursor-not-allowed'
                } ${blockedFlash ? 'ring-2 ring-studio-ink' : ''}`}
              >
                <div className="flex w-full items-center justify-between font-mono text-[10px] font-semibold text-studio-ink">
                  <span>QUEE OVERLAY LAYER</span>
                  <span>{sandboxClickThrough ? 'HIT-TEST: PASS' : 'HIT-TEST: CAPTURE'}</span>
                </div>
                <span className="rounded-full bg-studio-ink/90 px-3 py-1 font-mono text-[10px] text-studio-ceramic">
                  {sandboxClickThrough ? t.features.sec1.passHint : t.features.sec1.blockedHint}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: Character & Tone System */}
        <section className="grid items-center gap-8 rounded-[32px] border border-studio-ink/10 bg-studio-ceramic p-6 shadow-[0_18px_40px_-20px_rgba(20,20,19,0.12)] sm:p-9 lg:grid-cols-12">
          <div className="order-2 rounded-[26px] border border-studio-ink/12 bg-studio-stone p-5 sm:p-6 lg:order-1 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-studio-ink">
                {t.features.sec2.timelineTitle}
              </span>
              <div className="flex gap-1.5">
                {ARCHETYPE_ORDER.map((id) => {
                  const cfg = ARCHETYPES[id];
                  const selected = activeArchetype === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveArchetype(id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${
                        selected
                          ? 'border-studio-ink bg-studio-ink text-studio-ceramic'
                          : 'border-studio-ink/12 bg-studio-ceramic text-studio-ink'
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: cfg.arcColor }}
                      />
                      {t.archetypes[id].name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-studio-ink/10 bg-studio-ceramic p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-studio-ink">
                <span>{t.features.sec2.minutesLabel}</span>
                <span className="font-mono tabular-nums">{offTaskMinutes} min</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={offTaskMinutes}
                onChange={(e) => setOffTaskMinutes(Number(e.target.value))}
                aria-label={t.features.sec2.minutesLabel}
                className="mt-2.5 w-full cursor-pointer accent-studio-ink"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-studio-slate">
                <span>1m</span>
                <span>3m</span>
                <span>6m</span>
                <span>10m</span>
              </div>
            </div>

            <AcrylicCard className="mt-4 p-4">
              <div className="flex items-center gap-4">
                <div
                  className="chromatic-morph flex h-16 w-16 shrink-0 items-end justify-center overflow-hidden rounded-2xl border border-studio-ink/12"
                  style={{ backgroundColor: archetypeConfig.arcColor }}
                >
                  <img
                    src={archetypeConfig.characterSrc}
                    alt={t.archetypes[activeArchetype].fullLabel}
                    className="h-16 w-16 object-cover object-top"
                  />
                </div>
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-studio-slate">
                    {t.features.sec2.reactionLabel} • {t.archetypes[activeArchetype].fullLabel}
                  </span>
                  <p className="mt-1 text-sm font-semibold leading-snug text-studio-ink">
                    {getTimelineCue()}
                  </p>
                </div>
              </div>
            </AcrylicCard>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-studio-slate">
              {t.features.sec2.tag}
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-studio-ink sm:text-3xl">
              {t.features.sec2.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-studio-slate sm:text-base">
              {t.features.sec2.desc}
            </p>
            <div className="mt-6 space-y-3">
              {ARCHETYPE_ORDER.map((id) => {
                const cfg = ARCHETYPES[id];
                return (
                  <div key={id} className="space-y-1">
                    <div className="flex justify-between font-mono text-[11px] font-semibold text-studio-ink">
                      <span>{t.archetypes[id].fullLabel}</span>
                      <span>{cfg.interventionScore}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-studio-stone">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${cfg.interventionScore}%`,
                          backgroundColor: cfg.arcColor,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 03: Multi-Monitor Companion Handoff */}
        <section className="grid items-center gap-8 rounded-[32px] border border-studio-ink/10 bg-studio-ceramic p-6 shadow-[0_18px_40px_-20px_rgba(20,20,19,0.12)] sm:p-9 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-studio-slate">
              {t.features.sec3.tag}
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-studio-ink sm:text-3xl">
              {t.features.sec3.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-studio-slate sm:text-base">
              {t.features.sec3.desc}
            </p>

            <div className="mt-6">
              <span className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-wider text-studio-slate">
                {t.features.sec3.activeMonitorLabel}
              </span>
              <div className="inline-flex rounded-full border border-studio-ink/12 bg-studio-stone p-1">
                {([1, 2] as const).map((disp) => (
                  <button
                    key={disp}
                    type="button"
                    onClick={() => setActiveDisplay(disp)}
                    className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                      activeDisplay === disp
                        ? 'bg-studio-ink text-studio-ceramic'
                        : 'text-studio-slate hover:text-studio-ink'
                    }`}
                  >
                    Display {disp}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-studio-slate">{t.features.sec3.handoffNote}</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {([1, 2] as const).map((disp) => {
              const isWorkScreen = activeDisplay === disp;
              const hasQuee = !isWorkScreen;
              return (
                <div
                  key={disp}
                  className={`relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-[24px] border p-5 transition-colors ${
                    isWorkScreen
                      ? 'border-studio-ink/20 bg-[#1E2023] text-white'
                      : 'border-studio-ink/12 bg-studio-stone text-studio-ink'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <Monitor className="h-3.5 w-3.5" />
                      {disp === 1 ? t.features.sec3.display1 : t.features.sec3.display2}
                    </span>
                  </div>

                  {hasQuee ? (
                    <motion.div
                      layoutId={prefersReducedMotion ? undefined : 'monitor-quee-companion'}
                      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                      className="mt-4 flex flex-col items-center"
                    >
                      <div
                        className="chromatic-morph flex h-28 w-24 items-end justify-center overflow-hidden rounded-2xl border border-studio-ink/15"
                        style={{ backgroundColor: archetypeConfig.arcColor }}
                      >
                        <img
                          src={archetypeConfig.characterSrc}
                          alt={t.archetypes[activeArchetype].fullLabel}
                          className="h-28 w-24 object-cover object-top"
                        />
                      </div>
                      <span className="mt-2.5 rounded-full bg-studio-ceramic px-3 py-1 font-mono text-[10px] font-semibold text-studio-ink">
                        {t.features.sec3.queeHere}
                      </span>
                    </motion.div>
                  ) : (
                    <div className="mt-6 space-y-2.5">
                      <div className="h-3 w-3/4 rounded bg-white/20" />
                      <div className="h-3 w-1/2 rounded bg-white/15" />
                      <div className="h-14 rounded-xl border border-white/10 bg-white/5" />
                      <span className="inline-block font-mono text-[10px] text-emerald-300">
                        {t.features.sec3.workspaceActive}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 04: Low Resource & Local-First Privacy */}
        <section className="rounded-[32px] border border-studio-ink/12 bg-studio-ink p-6 text-studio-ceramic sm:p-10">
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-studio-ceramic/65">
              {t.features.sec4.tag}
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
              {t.features.sec4.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-studio-ceramic/75 sm:text-base">
              {t.features.sec4.desc}
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold">
                <Lock className="h-4 w-4 text-emerald-300" />
                <span>{t.features.sec4.localZone}</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-studio-ceramic/85">
                {t.features.sec4.localItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold">
                <ShieldBan className="h-4 w-4 text-rose-300" />
                <span>{t.features.sec4.cloudZone}</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-studio-ceramic/85">
                {t.features.sec4.blockedItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-6 font-mono text-xs text-studio-ceramic/65">
            {t.features.sec4.footprintNote}
          </p>
        </section>
      </div>
    </div>
  );
}
