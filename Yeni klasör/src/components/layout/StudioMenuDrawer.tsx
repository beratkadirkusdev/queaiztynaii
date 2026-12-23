import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { ARCHETYPES, ARCHETYPE_ORDER } from '../../config/archetypes';
import { BRAND } from '../../config/brand';
import { useApp } from '../../context/AppContext';

export function StudioMenuDrawer() {
  const {
    t,
    isMenuOpen,
    setIsMenuOpen,
    activeArchetype,
    setActiveArchetype,
    setIsOverlayOpen,
    prefersReducedMotion,
  } = useApp();
  const location = useLocation();

  const navItems = [
    { path: '/', label: t.nav.home, index: '01' },
    { path: '/features', label: t.nav.features, index: '02' },
    { path: '/characters', label: t.nav.characters, index: '03' },
    { path: '/roadmap', label: t.nav.roadmap, index: '04' },
    { path: '/early-access', label: t.nav.earlyAccess, index: '05' },
  ];

  return (
    <AnimatePresence>
      {isMenuOpen && (
        <motion.div
          id="studio-menu-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menu}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-30 flex items-start justify-center bg-studio-ink/25 px-3 pb-6 pt-20 backdrop-blur-md sm:px-6 sm:pt-24"
          onClick={() => setIsMenuOpen(false)}
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.985 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.05 }
                : { type: 'spring', stiffness: 320, damping: 32, mass: 0.8 }
            }
            onClick={(e) => e.stopPropagation()}
            className="refractive-acrylic-strong max-h-[calc(100vh-7rem)] w-full max-w-4xl overflow-y-auto rounded-[28px] p-5 sm:p-8"
          >
            <div className="grid gap-8 md:grid-cols-12">
              {/* Primary Navigation Links */}
              <nav className="space-y-1.5 md:col-span-7" aria-label="Primary studio navigation">
                {navItems.map((item, idx) => {
                  const isCurrent = location.pathname === item.path;
                  return (
                    <motion.div
                      key={item.path}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: prefersReducedMotion ? 0 : idx * 0.035, duration: 0.22 }}
                    >
                      <Link
                        to={item.path}
                        onClick={() => setIsMenuOpen(false)}
                        className={`group flex items-center justify-between rounded-2xl px-4 py-3.5 transition-colors ${
                          isCurrent
                            ? 'bg-studio-ink text-studio-ceramic'
                            : 'text-studio-ink hover:bg-studio-ink/[0.06]'
                        }`}
                      >
                        <span className="flex items-baseline gap-3.5">
                          <span
                            className={`font-mono text-xs ${
                              isCurrent ? 'text-studio-ceramic/65' : 'text-studio-slate'
                            }`}
                          >
                            {item.index}
                          </span>
                          <span className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          className={`h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                            isCurrent ? 'text-studio-ceramic' : 'text-studio-slate'
                          }`}
                        />
                      </Link>
                    </motion.div>
                  );
                })}

                <div className="flex flex-wrap items-center gap-4 px-4 pt-4 text-xs font-medium text-studio-slate">
                  <Link
                    to="/legal/privacy"
                    onClick={() => setIsMenuOpen(false)}
                    className="hover:text-studio-ink hover:underline"
                  >
                    {t.nav.privacy}
                  </Link>
                  <span aria-hidden="true">•</span>
                  <Link
                    to="/legal/terms"
                    onClick={() => setIsMenuOpen(false)}
                    className="hover:text-studio-ink hover:underline"
                  >
                    {t.nav.terms}
                  </Link>
                </div>
              </nav>

              {/* Right Panel: Quick Character Switcher + Live Alt+Q Trigger */}
              <div className="flex flex-col justify-between gap-6 rounded-[22px] border border-studio-ink/10 bg-studio-stone/65 p-5 md:col-span-5">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-studio-slate">
                    {t.nav.quickModeTitle}
                  </p>
                  <div className="mt-3 space-y-2">
                    {ARCHETYPE_ORDER.map((id) => {
                      const cfg = ARCHETYPES[id];
                      const copy = t.archetypes[id];
                      const selected = activeArchetype === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setActiveArchetype(id)}
                          className={`flex w-full items-center gap-3 rounded-2xl border p-2.5 text-left transition-all ${
                            selected
                              ? 'border-studio-ink/25 bg-studio-ceramic shadow-sm'
                              : 'border-transparent bg-white/45 hover:bg-white/75'
                          }`}
                        >
                          <span
                            className="flex h-11 w-11 shrink-0 items-end justify-center overflow-hidden rounded-xl border border-studio-ink/10"
                            style={{ backgroundColor: cfg.arcColor }}
                          >
                            <img
                              src={cfg.characterSrc}
                              alt={copy.fullLabel}
                              className="h-11 w-11 object-cover object-top"
                            />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-display text-sm font-bold text-studio-ink">
                              {copy.name}
                            </span>
                            <span className="block truncate text-xs text-studio-slate">
                              {copy.role}
                            </span>
                          </span>
                          <span
                            className="h-3 w-3 shrink-0 rounded-full border border-studio-ink/20"
                            style={{ backgroundColor: cfg.arcColor }}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3 border-t border-studio-ink/10 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsOverlayOpen(true);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-studio-ink px-4 py-3 font-mono text-xs font-semibold text-studio-ceramic transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{t.nav.tryOverlay}</span>
                  </button>
                  <p className="text-[11px] leading-relaxed text-studio-slate">
                    {t.nav.drawerNote}{' '}
                    <strong className="font-semibold text-studio-ink">{BRAND.fullTitle}</strong>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
