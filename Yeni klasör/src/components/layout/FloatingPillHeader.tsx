import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BRAND } from '../../config/brand';
import { useApp } from '../../context/AppContext';

export function FloatingPillHeader() {
  const {
    language,
    setLanguage,
    t,
    archetypeConfig,
    isMenuOpen,
    toggleMenu,
    setIsMenuOpen,
    prefersReducedMotion,
  } = useApp();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-2.5 pt-3 sm:px-6 sm:pt-5">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-1.5 sm:gap-2">
        {/* LEFT: Quee Logo + single-line by Quezityn signature (uniform height on 390px) */}
        <Link
          to="/"
          onClick={() => setIsMenuOpen(false)}
          className="pointer-events-auto studio-ceramic group inline-flex h-[40px] items-center gap-1.5 rounded-full px-2.5 sm:h-auto sm:gap-2.5 sm:px-4 sm:py-2.5 transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
          aria-label={BRAND.fullTitle}
        >
          <span
            className="chromatic-morph flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-studio-ink/15 shadow-inner sm:h-7 sm:w-7"
            style={{ backgroundColor: archetypeConfig.arcColor }}
            aria-hidden="true"
          >
            <span
              className="h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2"
              style={{ backgroundColor: archetypeConfig.arcInk }}
            />
          </span>
          <span className="flex flex-col justify-center leading-none sm:flex-row sm:items-baseline sm:gap-1.5">
            <span className="font-display text-sm font-extrabold tracking-tight text-studio-ink sm:text-lg">
              {BRAND.productName}
            </span>
            <span className="whitespace-nowrap font-sans text-[9px] font-medium tracking-wide text-studio-slate sm:text-[11px]">
              {BRAND.attribution}
            </span>
          </span>
        </Link>

        {/* CENTER: Floating MENU :: pill button */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="studio-menu-drawer"
          className="pointer-events-auto studio-ceramic inline-flex h-[40px] items-center gap-1.5 rounded-full px-3.5 font-mono text-[11px] font-semibold tracking-wider text-studio-ink transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97] sm:h-auto sm:gap-2 sm:px-5 sm:py-2.5 sm:text-xs"
        >
          <span>{isMenuOpen ? t.nav.close : t.nav.menu}</span>
          <span aria-hidden="true" className="grid grid-cols-2 gap-[3px]">
            <span className="h-[3.5px] w-[3.5px] rounded-full bg-studio-ink" />
            <span className="h-[3.5px] w-[3.5px] rounded-full bg-studio-ink" />
            <span className="h-[3.5px] w-[3.5px] rounded-full bg-studio-ink" />
            <span className="h-[3.5px] w-[3.5px] rounded-full bg-studio-ink" />
          </span>
        </button>

        {/* RIGHT: TR / EN pill + dynamic high-contrast EARLY ACCESS pill */}
        <div className="pointer-events-auto flex items-center gap-1 sm:gap-2">
          <div
            role="group"
            aria-label="Language switcher"
            className="studio-ceramic relative inline-flex h-[40px] items-center rounded-full p-1 sm:h-auto"
          >
            {(['tr', 'en'] as const).map((langOption) => {
              const active = language === langOption;
              return (
                <button
                  key={langOption}
                  type="button"
                  onClick={() => setLanguage(langOption)}
                  aria-pressed={active}
                  className={`relative z-10 rounded-full px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors sm:px-2.5 sm:text-[11px] ${
                    active ? 'text-studio-ceramic' : 'text-studio-slate hover:text-studio-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="header-lang-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 -z-10 rounded-full bg-studio-ink"
                    />
                  )}
                  {langOption.toUpperCase()}
                </button>
              );
            })}
          </div>

          <Link
            to="/early-access"
            onClick={() => setIsMenuOpen(false)}
            className="chromatic-morph inline-flex h-[40px] items-center justify-center whitespace-nowrap rounded-full border border-studio-ink/15 px-3 font-mono text-[10px] font-semibold uppercase tracking-wider shadow-[0_10px_24px_-10px_rgba(20,20,19,0.28)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97] sm:h-auto sm:px-5 sm:py-2.5 sm:text-xs"
            style={{
              backgroundColor: archetypeConfig.pillBg,
              color: archetypeConfig.pillInk,
            }}
          >
            <span className="hidden sm:inline">{t.nav.earlyAccess}</span>
            <span className="sm:hidden">{t.nav.earlyAccessShort}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
