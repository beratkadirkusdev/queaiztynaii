import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { ARCHETYPES, ARCHETYPE_ORDER, type ArchetypeId } from '../config/archetypes';
import { BRAND } from '../config/brand';
import { useApp } from '../context/AppContext';
import {
  isValidEmail,
  submitWaitlist,
  type TargetOS,
  type UsageProfile,
  type WaitlistResult,
} from '../services/waitlist';

export default function EarlyAccessPage() {
  const { t, language, activeArchetype, setActiveArchetype, archetypeConfig, prefersReducedMotion } =
    useApp();

  const [email, setEmail] = useState('');
  const [profile, setProfile] = useState<UsageProfile>('engineering');
  const [os, setOs] = useState<TargetOS>('windows');
  const [preferredArchetype, setPreferredArchetype] = useState<ArchetypeId>(activeArchetype);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<WaitlistResult | null>(null);

  const handleArchetypePick = (id: ArchetypeId) => {
    setPreferredArchetype(id);
    setActiveArchetype(id);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError(null);
    setResult(null);

    if (!isValidEmail(email)) {
      setValidationError(t.earlyAccess.invalidEmail);
      return;
    }

    setSubmitting(true);
    const res = await submitWaitlist({
      email,
      profile,
      os,
      preferredArchetype,
      language,
    });
    setSubmitting(false);
    setResult(res);
  };

  const profiles: { id: UsageProfile; label: string }[] = [
    { id: 'engineering', label: t.earlyAccess.profiles.engineering },
    { id: 'design3d', label: t.earlyAccess.profiles.design3d },
    { id: 'research', label: t.earlyAccess.profiles.research },
    { id: 'writing', label: t.earlyAccess.profiles.writing },
  ];

  const osOptions: { id: TargetOS; label: string }[] = [
    { id: 'windows', label: 'Windows' },
    { id: 'macos', label: 'macOS' },
    { id: 'linux', label: 'Linux' },
  ];

  return (
    <div className="mx-auto max-w-[1240px] px-4 pb-24 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <div className="grid items-start gap-10 lg:grid-cols-12">
        {/* Form Column — Calm, distraction-free */}
        <div className="lg:col-span-7">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-studio-slate">
            {t.earlyAccess.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-studio-ink sm:text-5xl">
            {t.earlyAccess.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-studio-slate sm:text-base">
            {t.earlyAccess.subtitle}
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 space-y-6 rounded-[30px] border border-studio-ink/10 bg-studio-ceramic p-6 shadow-[0_18px_40px_-18px_rgba(20,20,19,0.12)] sm:p-8"
          >
            {/* Email */}
            <div>
              <label
                htmlFor="waitlist-email"
                className="block font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink"
              >
                {t.earlyAccess.emailLabel}
              </label>
              <input
                id="waitlist-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                placeholder={t.earlyAccess.emailPlaceholder}
                className="mt-2 w-full rounded-2xl border border-studio-ink/15 bg-white px-4 py-3.5 text-sm font-medium text-studio-ink placeholder:text-studio-slate/60 focus:border-studio-ink focus:outline-none"
              />
              {validationError && (
                <p role="alert" className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{validationError}</span>
                </p>
              )}
            </div>

            {/* Workflow Profile */}
            <div>
              <span className="block font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink">
                {t.earlyAccess.profileLabel}
              </span>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {profiles.map((item) => {
                  const selected = profile === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setProfile(item.id)}
                      aria-pressed={selected}
                      className={`rounded-2xl border px-4 py-3 text-left text-xs font-semibold transition-colors ${
                        selected
                          ? 'border-studio-ink bg-studio-ink text-studio-ceramic'
                          : 'border-studio-ink/12 bg-studio-stone/70 text-studio-ink hover:bg-studio-stone'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* OS Selector with Shared-Layout Pill Indicator */}
            <div>
              <span className="block font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink">
                {t.earlyAccess.osLabel}
              </span>
              <div
                role="radiogroup"
                aria-label={t.earlyAccess.osLabel}
                className="mt-2.5 inline-flex w-full rounded-2xl border border-studio-ink/12 bg-studio-stone/75 p-1"
              >
                {osOptions.map((item) => {
                  const selected = os === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setOs(item.id)}
                      className={`relative z-10 flex-1 rounded-xl px-3 py-2.5 font-mono text-xs font-semibold transition-colors ${
                        selected ? 'text-studio-ceramic' : 'text-studio-slate hover:text-studio-ink'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="early-access-os-pill"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 420, damping: 32 }
                          }
                          className="absolute inset-0 -z-10 rounded-xl bg-studio-ink"
                        />
                      )}
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preferred Character */}
            <div>
              <span className="block font-mono text-xs font-semibold uppercase tracking-wider text-studio-ink">
                {t.earlyAccess.characterLabel}
              </span>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {ARCHETYPE_ORDER.map((id) => {
                  const cfg = ARCHETYPES[id];
                  const selected = preferredArchetype === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleArchetypePick(id)}
                      aria-pressed={selected}
                      className={`flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-center transition-colors ${
                        selected
                          ? 'border-studio-ink bg-white shadow-sm'
                          : 'border-studio-ink/10 bg-studio-stone/60 hover:bg-studio-stone'
                      }`}
                    >
                      <span
                        className="flex h-12 w-12 items-end justify-center overflow-hidden rounded-xl border border-studio-ink/12"
                        style={{ backgroundColor: cfg.arcColor }}
                      >
                        <img
                          src={cfg.characterSrc}
                          alt={t.archetypes[id].fullLabel}
                          className="h-12 w-12 object-cover object-top"
                        />
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-studio-ink">
                        {t.archetypes[id].name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="chromatic-morph w-full rounded-full border border-studio-ink/15 px-6 py-4 font-mono text-xs font-semibold uppercase tracking-wider shadow-[0_14px_30px_-12px_rgba(20,20,19,0.28)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60"
              style={{
                backgroundColor: archetypeConfig.pillBg,
                color: archetypeConfig.pillInk,
              }}
            >
              {submitting ? t.earlyAccess.submitting : t.earlyAccess.submitBtn}
            </button>

            {/* Feedback States */}
            {result?.status === 'success' && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-2xl border border-emerald-800/20 bg-emerald-50 p-4 text-emerald-950"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <div>
                  <p className="font-display text-sm font-bold">{t.earlyAccess.successTitle}</p>
                  <p className="mt-1 text-xs leading-relaxed text-emerald-900/85">
                    {t.earlyAccess.successDesc}
                  </p>
                </div>
              </div>
            )}

            {result?.status === 'duplicate' && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-2xl border border-studio-ink/15 bg-studio-stone p-4 text-studio-ink"
              >
                <Info className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="font-display text-sm font-bold">{t.earlyAccess.duplicateTitle}</p>
                  <p className="mt-1 text-xs leading-relaxed text-studio-slate">
                    {t.earlyAccess.duplicateDesc}
                  </p>
                </div>
              </div>
            )}

            {result?.status === 'error' && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-2xl border border-rose-800/20 bg-rose-50 p-4 text-rose-950"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" />
                <div>
                  <p className="font-display text-sm font-bold">{t.earlyAccess.errorTitle}</p>
                  <p className="mt-1 font-mono text-xs">{result.message}</p>
                </div>
              </div>
            )}

            <p className="text-xs leading-relaxed text-studio-slate">
              {t.earlyAccess.privacyNote}{' '}
              <Link to="/legal/privacy" className="font-semibold text-studio-ink underline">
                {t.nav.privacy}
              </Link>
              .
            </p>
          </form>
        </div>

        {/* Studio Preview Sidebar */}
        <aside className="space-y-5 lg:col-span-5">
          <div className="relative overflow-hidden rounded-[30px] border border-studio-ink/12 bg-studio-ceramic p-7 shadow-[0_18px_40px_-20px_rgba(20,20,19,0.14)]">
            <div
              aria-hidden="true"
              className="chromatic-morph pointer-events-none absolute -bottom-16 -right-12 h-52 w-72 rounded-tl-[80%_90%]"
              style={{ backgroundColor: archetypeConfig.arcColor }}
            />
            <div className="relative z-10">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-studio-slate">
                {BRAND.fullTitle}
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-studio-ink">
                {t.earlyAccess.sideTitle}
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-studio-ink/90">
                {t.earlyAccess.sidePoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span
                      className="chromatic-morph mt-2 h-2 w-2 shrink-0 rounded-full border border-studio-ink/20"
                      style={{ backgroundColor: archetypeConfig.arcColor }}
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-end justify-between gap-4">
                <p className="font-mono text-[11px] font-semibold text-studio-slate">
                  {t.earlyAccess.studioNote}
                </p>
                <img
                  src={archetypeConfig.characterSrc}
                  alt={t.archetypes[activeArchetype].fullLabel}
                  className="h-44 w-auto object-contain object-bottom"
                />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
