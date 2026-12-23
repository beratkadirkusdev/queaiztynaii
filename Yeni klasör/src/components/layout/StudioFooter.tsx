import { Link } from 'react-router-dom';
import { BRAND } from '../../config/brand';
import { useApp } from '../../context/AppContext';

export function StudioFooter() {
  const { t, archetypeConfig } = useApp();

  return (
    <footer className="relative z-10 border-t border-studio-ink/10 bg-studio-ceramic/90">
      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="chromatic-morph flex h-8 w-8 items-center justify-center rounded-full border border-studio-ink/15"
                style={{ backgroundColor: archetypeConfig.arcColor }}
                aria-hidden="true"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: archetypeConfig.arcInk }}
                />
              </span>
              <span className="font-display text-2xl font-extrabold tracking-tight text-studio-ink">
                {BRAND.productName}
              </span>
              <span className="rounded-full border border-studio-ink/10 bg-studio-stone px-2.5 py-0.5 font-mono text-[11px] font-medium text-studio-slate">
                {BRAND.attribution}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-studio-slate">
              {t.footer.tagline}
            </p>
            <p className="font-mono text-xs text-studio-slate">
              {BRAND.contactEmail}
            </p>
          </div>

          {/* Pages */}
          <div className="space-y-3 md:col-span-2">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-studio-slate">
              {t.footer.pagesTitle}
            </h2>
            <ul className="space-y-2 text-sm font-medium text-studio-ink">
              <li>
                <Link to="/" className="hover:underline">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:underline">
                  {t.nav.features}
                </Link>
              </li>
              <li>
                <Link to="/characters" className="hover:underline">
                  {t.nav.characters}
                </Link>
              </li>
              <li>
                <Link to="/roadmap" className="hover:underline">
                  {t.nav.roadmap}
                </Link>
              </li>
              <li>
                <Link to="/early-access" className="hover:underline">
                  {t.nav.earlyAccess}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3 md:col-span-2">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-studio-slate">
              {t.footer.legalTitle}
            </h2>
            <ul className="space-y-2 text-sm font-medium text-studio-ink">
              <li>
                <Link to="/legal/privacy" className="hover:underline">
                  {t.nav.privacy}
                </Link>
              </li>
              <li>
                <Link to="/legal/terms" className="hover:underline">
                  {t.nav.terms}
                </Link>
              </li>
            </ul>
          </div>

          {/* Status */}
          <div className="space-y-3 md:col-span-3">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-studio-slate">
              {t.footer.statusTitle}
            </h2>
            <div className="rounded-2xl border border-studio-ink/10 bg-studio-stone/75 p-4 text-xs leading-relaxed text-studio-slate">
              <div className="mb-1.5 inline-flex items-center gap-2 font-mono font-semibold text-studio-ink">
                <span
                  className="chromatic-morph h-2 w-2 rounded-full"
                  style={{ backgroundColor: archetypeConfig.arcColor }}
                />
                <span>{BRAND.fullTitle}</span>
              </div>
              <p>{t.footer.statusBody}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-studio-ink/10 pt-6 text-xs text-studio-slate sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <p className="font-mono text-[11px]">
            {BRAND.shortcutLabel} • {BRAND.studioName}
          </p>
        </div>
      </div>
    </footer>
  );
}
