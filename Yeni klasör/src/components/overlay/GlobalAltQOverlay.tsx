import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MousePointerClick,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  X,
  MoveHorizontal,
} from 'lucide-react';
import { ARCHETYPES, ARCHETYPE_ORDER } from '../../config/archetypes';
import { useApp } from '../../context/AppContext';

type DockCorner = 'bottom-right' | 'top-right' | 'bottom-left';

function formatSeconds(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function GlobalAltQOverlay() {
  const {
    t,
    isMenuOpen,
    isOverlayOpen,
    toggleOverlay,
    setIsOverlayOpen,
    activeArchetype,
    setActiveArchetype,
    archetypeConfig,
    prefersReducedMotion,
  } = useApp();

  const [opacityPct, setOpacityPct] = useState(74);
  const [clickThrough, setClickThrough] = useState(false);
  const [presetMinutes, setPresetMinutes] = useState<25 | 50>(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(true);
  const [dock, setDock] = useState<DockCorner>('bottom-right');

  useEffect(() => {
    if (!isOverlayOpen || !isRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [isOverlayOpen, isRunning]);

  const handlePreset = (mins: 25 | 50) => {
    setPresetMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const cycleDock = () => {
    setDock((prev) =>
      prev === 'bottom-right'
        ? 'top-right'
        : prev === 'top-right'
          ? 'bottom-left'
          : 'bottom-right'
    );
  };

  const dockPositionClass =
    dock === 'bottom-right'
      ? 'bottom-20 right-3 sm:right-6'
      : dock === 'top-right'
        ? 'top-20 right-3 sm:right-6'
        : 'bottom-20 left-3 sm:left-6';

  const activeCopy = t.archetypes[activeArchetype];
  const bodyAlpha = opacityPct / 100;

  return (
    <>
      {/* Persistent bottom-right subtle Alt + Q pill trigger (hidden while MENU drawer is open on mobile) */}
      {!isMenuOpen && (
        <button
          type="button"
          onClick={toggleOverlay}
          aria-pressed={isOverlayOpen}
          className="studio-ceramic fixed bottom-4 right-3 z-50 inline-flex items-center gap-2 rounded-full px-3.5 py-2.5 font-mono text-xs font-semibold text-studio-ink transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97] sm:bottom-5 sm:right-6 sm:px-4"
        >
          <span
            className="chromatic-morph h-2.5 w-2.5 rounded-full border border-studio-ink/20"
            style={{ backgroundColor: archetypeConfig.arcColor }}
            aria-hidden="true"
          />
          <span>{t.overlay.pillTrigger}</span>
        </button>
      )}

      {/* Live Transparent Glass Focus Window */}
      <AnimatePresence>
        {isOverlayOpen && (
          <motion.aside
            aria-label={t.overlay.title}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.05 }
                : { type: 'spring', stiffness: 380, damping: 30 }
            }
            className={`fixed z-50 w-[min(352px,calc(100vw-24px))] ${dockPositionClass} ${
              clickThrough ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            {/* PERSISTENT TOP CONTROL BAR — ALWAYS pointer-events-auto & crisp high contrast */}
            <div className="pointer-events-auto rounded-t-[20px] border border-studio-ink/20 bg-studio-ink text-studio-ceramic shadow-[0_10px_26px_-10px_rgba(20,20,19,0.45)]">
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="chromatic-morph h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: archetypeConfig.arcColor }}
                  />
                  <span className="truncate font-mono text-[11px] font-semibold tracking-wide">
                    {t.overlay.title}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setClickThrough((prev) => !prev)}
                    aria-pressed={clickThrough}
                    title={t.overlay.clickThrough}
                    className="chromatic-morph inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide transition-transform active:scale-95"
                    style={
                      clickThrough
                        ? {
                            backgroundColor: archetypeConfig.pillBg,
                            color: archetypeConfig.pillInk,
                          }
                        : {
                            backgroundColor: 'rgba(255,255,255,0.14)',
                            color: '#F5F4F0',
                          }
                    }
                  >
                    <MousePointerClick className="h-3 w-3" />
                    <span>{clickThrough ? 'ON' : 'OFF'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={cycleDock}
                    aria-label={t.overlay.dock}
                    title={t.overlay.dock}
                    className="rounded-full p-1.5 text-studio-ceramic/75 transition-colors hover:bg-white/15 hover:text-studio-ceramic"
                  >
                    <MoveHorizontal className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsOverlayOpen(false)}
                    aria-label={t.overlay.close}
                    className="rounded-full p-1.5 text-studio-ceramic/75 transition-colors hover:bg-white/15 hover:text-studio-ceramic"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* High-contrast Click-Through notice stays inside the always-opaque top bar */}
              {clickThrough && (
                <div className="border-t border-white/15 bg-white/[0.08] px-3.5 py-2 text-[11px] leading-snug text-studio-ceramic/90">
                  <strong
                    className="mr-1 font-mono uppercase"
                    style={{ color: archetypeConfig.arcColor }}
                  >
                    {t.overlay.clickThroughOn}:
                  </strong>
                  {t.overlay.clickThroughHint}
                </div>
              )}
            </div>

            {/* GLASS OVERLAY BODY — turns pointer-events-none when Click-Through is active */}
            <div
              className={`rounded-b-[20px] border-x border-b border-studio-ink/15 p-4 backdrop-blur-xl transition-opacity duration-200 ${
                clickThrough ? 'pointer-events-none select-none' : 'pointer-events-auto'
              }`}
              style={{
                backgroundColor: `rgba(248, 247, 243, ${Math.max(0.22, bodyAlpha * 0.88)})`,
                opacity: Math.max(0.32, bodyAlpha),
                boxShadow:
                  'inset 0 1px 0 rgba(255,255,255,0.9), 0 24px 48px -18px rgba(20,20,19,0.22)',
              }}
            >
              {/* Character Portrait & Timer Row */}
              <div className="flex items-center gap-3.5">
                <div
                  className="chromatic-morph relative flex h-16 w-16 shrink-0 items-end justify-center overflow-hidden rounded-2xl border border-studio-ink/12"
                  style={{ backgroundColor: archetypeConfig.arcColor }}
                >
                  <img
                    src={archetypeConfig.characterSrc}
                    alt={activeCopy.fullLabel}
                    className="h-16 w-16 object-cover object-top"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-3xl font-semibold tracking-tight text-studio-ink tabular-nums">
                      {formatSeconds(secondsLeft)}
                    </span>
                    <div className="flex gap-1">
                      {([25, 50] as const).map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handlePreset(preset)}
                          className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                            presetMinutes === preset
                              ? 'bg-studio-ink text-studio-ceramic'
                              : 'bg-studio-ink/10 text-studio-ink hover:bg-studio-ink/15'
                          }`}
                        >
                          {preset === 25 ? t.overlay.preset25 : t.overlay.preset50}
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className="mt-1 text-xs font-medium leading-snug text-studio-ink/85">
                    {activeCopy.overlayQuote}
                  </p>
                </div>
              </div>

              {/* Timer Action Buttons */}
              <div className="mt-3.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsRunning((prev) => !prev)}
                  className="chromatic-morph flex flex-1 items-center justify-center gap-1.5 rounded-full border border-studio-ink/15 px-3 py-2 font-mono text-xs font-semibold transition-transform active:scale-[0.98]"
                  style={{
                    backgroundColor: archetypeConfig.pillBg,
                    color: archetypeConfig.pillInk,
                  }}
                >
                  {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{isRunning ? t.overlay.pause : t.overlay.start}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsRunning(false);
                    setSecondsLeft(presetMinutes * 60);
                  }}
                  aria-label={t.overlay.reset}
                  className="inline-flex items-center gap-1 rounded-full border border-studio-ink/12 bg-white/75 px-3 py-2 font-mono text-xs font-semibold text-studio-ink hover:bg-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t.overlay.reset}</span>
                </button>
              </div>

              {/* Opacity Slider */}
              <div className="mt-3.5 rounded-2xl border border-studio-ink/10 bg-white/60 px-3 py-2.5">
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-studio-ink">
                  <span className="inline-flex items-center gap-1.5">
                    <SlidersHorizontal className="h-3 w-3 text-studio-slate" />
                    {t.overlay.opacityLabel}
                  </span>
                  <span className="font-mono tabular-nums">{opacityPct}%</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={95}
                  value={opacityPct}
                  onChange={(e) => setOpacityPct(Number(e.target.value))}
                  aria-label={t.overlay.opacityLabel}
                  className="h-1.5 w-full cursor-pointer accent-studio-ink"
                />
              </div>

              {/* Archetype Quick Switcher */}
              <div className="mt-3">
                <span className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-wider text-studio-slate">
                  {t.overlay.modeSwitchLabel}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {ARCHETYPE_ORDER.map((id) => {
                    const cfg = ARCHETYPES[id];
                    const selected = activeArchetype === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setActiveArchetype(id)}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                          selected
                            ? 'border-studio-ink/30 bg-studio-ink text-studio-ceramic'
                            : 'border-studio-ink/10 bg-white/70 text-studio-ink hover:bg-white'
                        }`}
                      >
                        <span
                          className="h-2 w-2 shrink-0 rounded-full border border-black/15"
                          style={{ backgroundColor: cfg.arcColor }}
                        />
                        <span className="truncate">{t.archetypes[id].name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
