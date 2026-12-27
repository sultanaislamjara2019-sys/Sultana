import { useState } from 'react';
import { Check, Copy, ShieldCheck } from 'lucide-react';
import heroWorkspaceImg from '../assets/images/hero_auth_workspace_1798361400495.jpg';
import studioWideImg from '../assets/images/studio_workspace_wide_1798361399918.jpg';
import { AuthForm, type AuthMode } from './AuthForm';
import { ExportCodePanel } from './ExportCodePanel';
import { copyTextSafely, type Lang } from '../lib/firebase';
import { copy } from '../lib/i18n';

interface PublicPortalProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  onAuthEvent: (label: string) => void;
}

export function PublicPortal({ lang, onLangChange, onAuthEvent }: PublicPortalProps) {
  const t = copy[lang];
  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [studioImgFailed, setStudioImgFailed] = useState(false);
  const [copiedHost, setCopiedHost] = useState(false);

  const currentHost =
    typeof window !== 'undefined' ? window.location.hostname : 'username.github.io';

  const handleCopyHost = async () => {
    const ok = await copyTextSafely(currentHost);
    if (ok) {
      setCopiedHost(true);
      setTimeout(() => setCopiedHost(false), 1800);
    }
  };

  const focusAuth = (mode: AuthMode = 'signin') => {
    setAuthMode(mode);
    const el = document.getElementById('auth-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      document.getElementById('auth-email')?.focus();
    }, 350);
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 sm:px-8 h-16">
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            {t.brand}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#overview"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.overview}
            </a>
            <a
              href="#security"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.security}
            </a>
            <a
              href="#deploy"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.deploy}
            </a>
            <a
              href="#export"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.export}
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => focusAuth('signin')}
              className="min-h-[40px] rounded-lg bg-slate-900 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.signIn}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Split */}
        <section
          id="overview"
          className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-stretch">
            <div id="auth-section" className="flex flex-col justify-center scroll-mt-24">
              <div className="mb-6 flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>Firebase Authentication</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">sultana-61ee6</span>
                </div>

                <div
                  role="group"
                  aria-label="Language selector"
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1"
                >
                  <button
                    type="button"
                    onClick={() => onLangChange('en')}
                    className={`min-h-[30px] px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      lang === 'en'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => onLangChange('bn')}
                    className={`min-h-[30px] px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      lang === 'bn'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    বাংলা
                  </button>
                </div>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-slate-900 text-balance"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)', lineHeight: 1.08 }}
              >
                {t.hero.headline}
              </h1>

              <p className="mt-4 mb-8 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[58ch]">
                {t.hero.subtitle}
              </p>

              <AuthForm
                lang={lang}
                mode={authMode}
                onModeChange={setAuthMode}
                onAuthEvent={onAuthEvent}
              />
            </div>

            {/* Right visual frame stretching cleanly with left column */}
            <div className="relative min-h-[360px] lg:min-h-full overflow-hidden rounded-xl border border-slate-200 bg-slate-200">
              {!heroImgFailed ? (
                <img
                  src={heroWorkspaceImg}
                  alt="Modern sunlit workspace desk with laptop and linen notebook"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-slate-600">
                  <ShieldCheck className="w-12 h-12 mb-3 text-blue-800" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-slate-900">{t.brand}</p>
                  <p className="text-sm text-slate-600">{t.hero.photoCaptionMeta}</p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-6 sm:p-8 text-white">
                <p className="text-xs font-medium text-slate-200">{t.hero.photoCaptionTitle}</p>
                <p className="mt-1 text-sm sm:text-base font-medium text-white">
                  {t.hero.photoCaptionMeta}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Band */}
        <section id="security" className="border-t border-slate-200 bg-white scroll-mt-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                {t.capabilities.heading}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {t.capabilities.subheading}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-slate-200 pt-10">
              {t.capabilities.items.map((item) => (
                <article key={item.index} className="space-y-3">
                  <p className="font-mono text-sm font-medium text-blue-800 tabular-nums">
                    {item.index}
                  </p>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* GitHub Pages Deployment Guide */}
        <section id="deploy" className="border-t border-slate-200 bg-slate-50 scroll-mt-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
            <div className="max-w-2xl mb-10">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                {t.deploy.heading}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {t.deploy.subheading}
              </p>
            </div>

            <div className="mb-12 overflow-hidden rounded-xl border border-slate-200 bg-slate-200">
              {!studioImgFailed ? (
                <img
                  src={studioWideImg}
                  alt={t.deploy.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setStudioImgFailed(true)}
                  className="w-full h-64 sm:h-80 lg:h-[380px] object-cover"
                />
              ) : (
                <div className="flex h-64 items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600">
                  <span className="font-display text-lg font-medium">{t.brand}</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.deploy.steps.map((step) => (
                <div key={step.number} className="border-t border-slate-300 pt-5 space-y-2.5">
                  <p className="font-mono text-sm font-medium text-blue-800 tabular-nums">
                    {step.number}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  {t.deploy.firebaseNoteTitle}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-4xl">
                  {t.deploy.firebaseNoteBody}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="font-mono text-xs text-slate-800 bg-slate-100 border border-slate-200 rounded-md px-3 py-2 break-all">
                  {currentHost}
                </span>
                <button
                  type="button"
                  onClick={handleCopyHost}
                  className="min-h-[36px] inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  {copiedHost ? (
                    <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copiedHost
                      ? lang === 'bn'
                        ? 'কপি হয়েছে'
                        : 'Copied'
                      : lang === 'bn'
                      ? 'ডোমেইন কপি করুন'
                      : 'Copy domain'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Export Standalone HTML / CSS / JS */}
        <section id="export" className="border-t border-slate-200 bg-white scroll-mt-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
            <ExportCodePanel lang={lang} />
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-slate-600">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display font-semibold text-slate-900">{t.footer.rights}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-xs">{t.footer.projectLabel}</span>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onLangChange(lang === 'en' ? 'bn' : 'en')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              {lang === 'en' ? 'বাংলা' : 'English'}
            </button>
            <a href="#top" className="hover:text-slate-900 transition-colors whitespace-nowrap">
              {t.footer.top}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
