import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Globe, Layers, CornerDownRight, Maximize2, Monitor, Columns2 } from 'lucide-react';
import { ARCHETYPES, ARCHETYPE_ORDER } from '../../config/archetypes';
import { useApp } from '../../context/AppContext';
import { AcrylicCard } from '../ui/AcrylicCard';

type AppContextMode = 'code' | 'design3d' | 'distraction';
type WindowMode = 'overlay' | 'corner' | 'fullscreen';
type DisplayMode = 'single' | 'dual';

export function DesktopSimulator() {
  const { t, activeArchetype, setActiveArchetype, archetypeConfig, prefersReducedMotion } = useApp();
  const [activeApp, setActiveApp] = useState<AppContextMode>('code');
  const [windowMode, setWindowMode] = useState<WindowMode>('overlay');
  const [displayMode, setDisplayMode] = useState<DisplayMode>('single');

  const activeCopy = t.archetypes[activeArchetype];
  const liveMessage = activeCopy.simulatorResponses[activeApp];

  const appOptions: { id: AppContextMode; label: string; icon: typeof Code2 }[] = [
    { id: 'code', label: t.home.simControls.apps.code, icon: Code2 },
    { id: 'design3d', label: t.home.simControls.apps.design3d, icon: Palette },
    { id: 'distraction', label: t.home.simControls.apps.distraction, icon: Globe },
  ];

  const windowOptions: { id: WindowMode; label: string; icon: typeof Layers }[] = [
    { id: 'overlay', label: t.home.simControls.windows.overlay, icon: Layers },
    { id: 'corner', label: t.home.simControls.windows.corner, icon: CornerDownRight },
    { id: 'fullscreen', label: t.home.simControls.windows.fullscreen, icon: Maximize2 },
  ];

  const displayOptions: { id: DisplayMode; label: string; icon: typeof Monitor }[] = [
    { id: 'single', label: t.home.simControls.displays.single, icon: Monitor },
    { id: 'dual', label: t.home.simControls.displays.dual, icon: Columns2 },
  ];

  const queeOnSecondary = displayMode === 'dual' && windowMode !== 'fullscreen';

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-studio-slate">
          {t.home.simEyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-studio-ink sm:text-4xl lg:text-5xl">
          {t.home.simTitle}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-studio-slate sm:text-base">
          {t.home.simSubtitle}
        </p>
      </div>

      {/* Control Matrix */}
      <div className="mt-9 grid gap-4 rounded-[26px] border border-studio-ink/10 bg-studio-ceramic p-4 shadow-[0_14px_34px_-16px_rgba(20,20,19,0.12)] sm:p-6 lg:grid-cols-12">
        {/* Active App */}
        <div className="lg:col-span-4">
          <span className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-wider text-studio-slate">
            {t.home.simControls.appLabel}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {appOptions.map((opt) => {
              const Icon = opt.icon;
              const selected = activeApp === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveApp(opt.id)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-all ${
                    selected
                      ? 'border-studio-ink bg-studio-ink text-studio-ceramic'
                      : 'border-studio-ink/12 bg-studio-stone/70 text-studio-ink hover:bg-studio-stone'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Window Mode */}
        <div className="lg:col-span-3">
          <span className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-wider text-studio-slate">
            {t.home.simControls.windowLabel}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {windowOptions.map((opt) => {
              const Icon = opt.icon;
              const selected = windowMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWindowMode(opt.id)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-all ${
                    selected
                      ? 'border-studio-ink bg-studio-ink text-studio-ceramic'
                      : 'border-studio-ink/12 bg-studio-stone/70 text-studio-ink hover:bg-studio-stone'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Character Selector */}
        <div className="lg:col-span-3">
          <span className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-wider text-studio-slate">
            {t.home.simControls.characterLabel}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {ARCHETYPE_ORDER.map((id) => {
              const cfg = ARCHETYPES[id];
              const selected = activeArchetype === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveArchetype(id)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-all ${
                    selected
                      ? 'border-studio-ink bg-studio-ink text-studio-ceramic'
                      : 'border-studio-ink/12 bg-studio-stone/70 text-studio-ink hover:bg-studio-stone'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: cfg.arcColor }}
                  />
                  <span>{t.archetypes[id].name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Display Setup */}
        <div className="lg:col-span-2">
          <span className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-wider text-studio-slate">
            {t.home.simControls.displayLabel}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {displayOptions.map((opt) => {
              const Icon = opt.icon;
              const selected = displayMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDisplayMode(opt.id)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-all ${
                    selected
                      ? 'border-studio-ink bg-studio-ink text-studio-ceramic'
                      : 'border-studio-ink/12 bg-studio-stone/70 text-studio-ink hover:bg-studio-stone'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Simulated Studio Monitor Canvas */}
      <div
        className={`mt-6 grid gap-5 ${
          displayMode === 'dual' ? 'lg:grid-cols-12' : 'grid-cols-1'
        }`}
      >
        {/* DISPLAY 1 (Primary Workspace) */}
        <div
          className={`relative overflow-hidden rounded-[28px] border border-studio-ink/15 bg-[#1B1C1E] p-4 shadow-[0_24px_54px_-20px_rgba(20,20,19,0.28)] sm:p-5 ${
            displayMode === 'dual' ? 'lg:col-span-8' : ''
          }`}
        >
          {/* Window Chrome */}
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="ml-2 font-mono text-[11px] text-white/70">
                {t.home.simDisplay1}
              </span>
            </div>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-white/80">
              {appOptions.find((a) => a.id === activeApp)?.label}
            </span>
          </div>

          {/* Simulated App Workspace Content */}
          <div className="relative min-h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-[#232528] p-4 sm:min-h-[340px] sm:p-6">
            {activeApp === 'code' && (
              <div className="space-y-2.5 font-mono text-xs leading-relaxed text-white/70">
                <p className="text-emerald-300/80">// src/overlay/clickThroughEngine.ts</p>
                <p>
                  <span className="text-amber-300">export function</span>{' '}
                  <span className="text-sky-300">syncOverlaySurface</span>(opacity: number) &#123;
                </p>
                <p className="pl-4">
                  <span className="text-white/50">const</span> passThrough = windowState.clickThrough;
                </p>
                <p className="pl-4">
                  surface.<span className="text-lime-300">setHitTestTransparent</span>(passThrough);
                </p>
                <p className="pl-4">
                  surface.<span className="text-lime-300">setCompositorAlpha</span>(clamp(opacity, 0.25, 0.95));
                </p>
                <p className="pl-4 text-white/45">// Zero frame drops • Local compositor thread</p>
                <p>&#125;</p>
              </div>
            )}

            {activeApp === 'design3d' && (
              <div className="flex h-full min-h-[240px] flex-col justify-between">
                <div className="flex items-center justify-between font-mono text-[11px] text-white/60">
                  <span>CANVAS • 2400 × 1600 PX</span>
                  <span>LAYERS: 14 • SOFT CEL SHADING</span>
                </div>
                <div className="my-4 grid grid-cols-3 gap-3">
                  <div className="h-28 rounded-xl border border-white/15 bg-gradient-to-br from-white/10 to-transparent p-3">
                    <span className="font-mono text-[10px] text-white/50">LINEWORK</span>
                    <div className="mt-4 h-12 rounded-lg border border-dashed border-white/25" />
                  </div>
                  <div className="h-28 rounded-xl border border-white/15 bg-gradient-to-br from-white/15 to-transparent p-3">
                    <span className="font-mono text-[10px] text-white/50">PALETTE</span>
                    <div className="mt-3 font-mono text-lg text-white/85">LO-FI</div>
                  </div>
                  <div className="h-28 rounded-xl border border-white/15 bg-gradient-to-br from-white/10 to-transparent p-3">
                    <span className="font-mono text-[10px] text-white/50">KEY LIGHT</span>
                    <div className="mt-3 font-mono text-lg text-white/85">5400K</div>
                  </div>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="chromatic-morph h-full w-2/3 rounded-full"
                    style={{ backgroundColor: archetypeConfig.arcColor }}
                  />
                </div>
              </div>
            )}

            {activeApp === 'distraction' && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 font-mono text-[11px] text-white/75">
                  <span className="h-2 w-2 rounded-full bg-rose-400" />
                  <span>social-feed.example / trending-clips (3m 48s)</span>
                </div>
                <div className="grid grid-cols-2 gap-3 opacity-80">
                  <div className="h-24 rounded-xl bg-white/10 p-3">
                    <div className="h-3 w-2/3 rounded bg-white/20" />
                    <div className="mt-2 h-2 w-1/2 rounded bg-white/10" />
                  </div>
                  <div className="h-24 rounded-xl bg-white/10 p-3">
                    <div className="h-3 w-3/4 rounded bg-white/20" />
                    <div className="mt-2 h-2 w-1/3 rounded bg-white/10" />
                  </div>
                </div>
                <div className="h-16 rounded-xl bg-white/[0.07] p-3">
                  <div className="h-2.5 w-1/2 rounded bg-white/15" />
                </div>
              </div>
            )}

            {/* QUEE PLACEMENT INSIDE DISPLAY 1 */}
            {!queeOnSecondary && (
              <motion.div
                layout={!prefersReducedMotion}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.05 }
                    : { type: 'spring', stiffness: 320, damping: 28 }
                }
                className={
                  windowMode === 'fullscreen'
                    ? 'absolute inset-0 z-20 flex flex-col items-center justify-center bg-studio-stone/95 p-6 text-center backdrop-blur-md'
                    : windowMode === 'corner'
                      ? 'absolute bottom-3 right-3 z-20 w-[245px] sm:bottom-4 sm:right-4 sm:w-[270px]'
                      : 'absolute left-1/2 top-1/2 z-20 w-[min(330px,92%)] -translate-x-1/2 -translate-y-1/2'
                }
              >
                {windowMode === 'fullscreen' ? (
                  <div className="relative flex max-w-md flex-col items-center">
                    <div
                      className="chromatic-morph mb-3 flex h-32 w-28 items-end justify-center overflow-hidden rounded-[26px] border border-studio-ink/15 shadow-md"
                      style={{ backgroundColor: archetypeConfig.arcColor }}
                    >
                      <img
                        src={archetypeConfig.characterSrc}
                        alt={activeCopy.fullLabel}
                        className="h-32 w-28 object-cover object-top"
                      />
                    </div>
                    <span className="font-mono text-3xl font-semibold text-studio-ink tabular-nums">
                      24:18
                    </span>
                    <p className="mt-2 text-sm font-semibold text-studio-ink">{liveMessage}</p>
                    <p className="mt-1.5 font-mono text-[11px] text-studio-slate">
                      {t.home.simFullscreenNote}
                    </p>
                  </div>
                ) : (
                  <AcrylicCard
                    className={`p-3.5 ${
                      windowMode === 'overlay' ? 'bg-white/60' : 'bg-white/85'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="chromatic-morph flex h-12 w-12 shrink-0 items-end justify-center overflow-hidden rounded-xl border border-studio-ink/12"
                        style={{ backgroundColor: archetypeConfig.arcColor }}
                      >
                        <img
                          src={archetypeConfig.characterSrc}
                          alt={activeCopy.fullLabel}
                          className="h-12 w-12 object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="font-mono text-[10px] font-semibold uppercase text-studio-ink">
                            {activeCopy.name}
                          </span>
                          {windowMode === 'overlay' && (
                            <span
                              className="chromatic-morph whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold"
                              style={{
                                backgroundColor: archetypeConfig.pillBg,
                                color: archetypeConfig.pillInk,
                              }}
                            >
                              {t.home.simClickThroughBadge}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs font-medium leading-snug text-studio-ink">
                          {liveMessage}
                        </p>
                      </div>
                    </div>
                  </AcrylicCard>
                )}
              </motion.div>
            )}
          </div>
        </div>

        {/* DISPLAY 2 (Secondary Monitor — shown in Dual Screen mode) */}
        {displayMode === 'dual' && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.28 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-studio-ink/15 bg-studio-ceramic p-5 shadow-[0_20px_44px_-18px_rgba(20,20,19,0.18)] lg:col-span-4"
          >
            <div className="flex items-center justify-between border-b border-studio-ink/10 pb-3">
              <span className="font-mono text-[11px] font-semibold text-studio-ink">
                {t.home.simDisplay2}
              </span>
              <span
                className="chromatic-morph h-2.5 w-2.5 rounded-full border border-studio-ink/20"
                style={{ backgroundColor: archetypeConfig.arcColor }}
              />
            </div>

            <div className="relative my-5 flex flex-1 flex-col items-center justify-end overflow-hidden rounded-2xl bg-studio-stone/80 px-4 pb-4 pt-5 text-center">
              <div
                className="chromatic-morph absolute inset-x-0 bottom-0 h-24 rounded-t-[50%_40px]"
                style={{ backgroundColor: archetypeConfig.arcColor }}
                aria-hidden="true"
              />
              <img
                src={archetypeConfig.characterSrc}
                alt={activeCopy.fullLabel}
                className="relative z-10 h-44 w-auto object-contain object-bottom"
              />
              <AcrylicCard className="relative z-10 mt-2 w-full p-3 text-left">
                <div className="flex items-center justify-between font-mono text-[10px] font-semibold text-studio-ink">
                  <span>{activeCopy.fullLabel}</span>
                  <span className="tabular-nums">24:18</span>
                </div>
                <p className="mt-1 text-xs font-medium text-studio-ink">{liveMessage}</p>
              </AcrylicCard>
            </div>

            <p className="text-xs leading-relaxed text-studio-slate">
              {t.home.simPeripheralNote}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
