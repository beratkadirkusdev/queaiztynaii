import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function NotFoundPage() {
  const { t, archetypeConfig, setIsOverlayOpen } = useApp();

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-[920px] items-center justify-center px-4 pb-20 pt-28 sm:px-6">
      <div className="relative w-full overflow-hidden rounded-[34px] border border-studio-ink/12 bg-studio-ceramic px-6 py-14 text-center shadow-[0_24px_56px_-20px_rgba(20,20,19,0.16)] sm:px-12">
        <div
          aria-hidden="true"
          className="chromatic-morph pointer-events-none absolute inset-x-[-10%] bottom-[-52%] h-[78%] rounded-t-[50%_100%]"
          style={{ backgroundColor: archetypeConfig.arcColor }}
        />

        <div className="relative z-10 flex flex-col items-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-studio-slate">
            {t.notFound.code} • Quee — by Quezityn
          </span>
          <img
            src={archetypeConfig.characterSrc}
            alt="Quee"
            className="mt-4 h-52 w-auto object-contain object-bottom"
          />
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-studio-ink sm:text-4xl">
            {t.notFound.title}
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-studio-ink/80">
            {t.notFound.desc}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-studio-ink px-6 py-3 font-mono text-xs font-semibold text-studio-ceramic transition-transform hover:-translate-y-0.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t.notFound.backHome}</span>
            </Link>
            <button
              type="button"
              onClick={() => setIsOverlayOpen(true)}
              className="studio-ceramic inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono text-xs font-semibold text-studio-ink transition-transform hover:-translate-y-0.5"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.notFound.tryOverlay}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
