import { useEffect, useState } from 'react';
import { BRAND } from '../../config/brand';
import { useApp } from '../../context/AppContext';

export interface LegalSection {
  id: string;
  title: string;
  body: string[];
}

interface LegalDocumentLayoutProps {
  title: string;
  subtitle: string;
  sections: LegalSection[];
}

export function LegalDocumentLayout({ title, subtitle, sections }: LegalDocumentLayoutProps) {
  const { t } = useApp();
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    setActiveId(sections[0]?.id ?? '');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-22% 0px -65% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 pb-24 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <header className="max-w-3xl border-b border-studio-ink/12 pb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-studio-slate">
          {BRAND.fullTitle} • {t.legal.updatedLabel}: {t.legal.updatedDate}
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-studio-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-studio-slate sm:text-base">{subtitle}</p>
        <p className="mt-3 font-mono text-xs font-semibold text-studio-ink">
          {t.legal.controllerLabel}
        </p>
      </header>

      {/* Motion-free calm reading layout with Sticky TOC */}
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
        <aside className="lg:sticky lg:top-28 lg:col-span-4">
          <nav
            aria-label={t.legal.tocTitle}
            className="rounded-[24px] border border-studio-ink/10 bg-studio-ceramic p-5"
          >
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-studio-slate">
              {t.legal.tocTitle}
            </h2>
            <ul className="mt-3 space-y-1.5">
              {sections.map((sec) => {
                const isActive = activeId === sec.id;
                return (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className={`block rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-studio-ink text-studio-ceramic'
                          : 'text-studio-slate hover:bg-studio-stone hover:text-studio-ink'
                      }`}
                    >
                      {sec.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <article className="space-y-8 rounded-[28px] border border-studio-ink/10 bg-studio-ceramic p-6 sm:p-9 lg:col-span-8">
          {sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-28 space-y-3">
              <h2 className="font-display text-xl font-bold tracking-tight text-studio-ink sm:text-2xl">
                {sec.title}
              </h2>
              {sec.body.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-7 text-studio-slate sm:text-[15px]">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
