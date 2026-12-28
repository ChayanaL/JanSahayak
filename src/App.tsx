import React, { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Mic, Search, ShieldCheck } from 'lucide-react';
import { AdminDashboard } from './components/AdminDashboard.tsx';
import { EligibilityAndRecommend } from './components/EligibilityAndRecommend.tsx';
import { GuidanceAndGraph } from './components/GuidanceAndGraph.tsx';
import { SchemeBrowser } from './components/SchemeBrowser.tsx';
import { SchemeDetailModal } from './components/SchemeDetailModal.tsx';
import { VoiceAssistant } from './components/VoiceAssistant.tsx';
import { t } from './i18n/translations.ts';
import { fetchSchemes } from './services/api.ts';
import type { CitizenProfile, Language, Scheme } from './types/scheme.ts';

type ActiveTab = 'home' | 'schemes' | 'eligibility' | 'guidance' | 'admin';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [loadingSchemes, setLoadingSchemes] = useState(true);
  const [schemesError, setSchemesError] = useState<string | null>(null);
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);

  const [heroSearch, setHeroSearch] = useState('');
  const [browserSearch, setBrowserSearch] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const [profile, setProfile] = useState<CitizenProfile>({
    state: 'Karnataka',
    district: '',
    age: null,
    annual_income: null,
    occupation: '',
    gender: '',
    is_farmer: false,
    is_student: false,
    is_bpl: false,
    is_senior_citizen: false,
    is_unemployed: false,
    has_girl_child: false,
    needs_text: '',
  });

  const copy = t(language);

  const loadSchemes = useCallback(async () => {
    setLoadingSchemes(true);
    setSchemesError(null);
    try {
      const list = await fetchSchemes();
      setSchemes(list);
    } catch (err) {
      setSchemesError(err instanceof Error ? err.message : 'Unable to load scheme database.');
    } finally {
      setLoadingSchemes(false);
    }
  }, []);

  useEffect(() => {
    void loadSchemes();
  }, [loadSchemes]);

  function handleHeroSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBrowserSearch(heroSearch);
    setActiveTab('schemes');
  }

  function jumpToVoiceAssistant() {
    setActiveTab('home');
    setTimeout(() => {
      const el = document.getElementById('voice-assistant');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  const navItems: Array<{ id: ActiveTab; label: string }> = [
    { id: 'home', label: copy.navHome },
    { id: 'schemes', label: copy.navSchemes },
    { id: 'eligibility', label: copy.navEligibility },
    { id: 'guidance', label: copy.navGuidance },
    { id: 'admin', label: copy.navAdmin },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#1A1A18]">
      {/* Strict 1-row, 3-zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#F8F7F4]/95 backdrop-blur-xs border-b border-[#E5E2DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="text-xl font-display font-bold tracking-tight text-[#1A1A18] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.brand}
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-[#57534E]">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  activeTab === item.id
                    ? 'text-[#1E3A8A] border-[#1E3A8A] font-semibold'
                    : 'border-transparent hover:text-[#1A1A18]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (Visible English / Kannada Language Selector) */}
          <div className="shrink-0">
            <div
              role="group"
              aria-label="Language Selector"
              className="inline-flex items-center p-0.5 bg-white border border-[#D6D3CD] rounded-lg"
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  language === 'en' ? 'bg-[#1E3A8A] text-white' : 'text-[#57534E] hover:text-[#1A1A18]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('kn')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  language === 'kn' ? 'bg-[#1E3A8A] text-white' : 'text-[#57534E] hover:text-[#1A1A18]'
                }`}
              >
                ಕನ್ನಡ
              </button>
            </div>
          </div>
        </div>

        {/* Compact mobile navigation row */}
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#E5E2DC] px-4 py-2 flex items-center justify-between gap-2 overflow-x-auto"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === item.id
                  ? 'bg-[#1E3A8A] text-white'
                  : 'text-[#57534E] hover:text-[#1A1A18]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-10">
        {schemesError && (
          <div role="alert" className="p-4 bg-[#FEF2F2] border border-[#FECACA] rounded-xl text-sm text-[#991B1B]">
            {schemesError}
          </div>
        )}

        {activeTab === 'home' && (
          <>
            {/* Hero Section */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 bg-white border border-[#E5E2DC] rounded-xl p-6 lg:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <p className="text-xs font-semibold tracking-wide text-[#1E3A8A] uppercase">
                    {copy.heroKicker}
                  </p>
                  <h1 className="text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.12] tracking-tight text-[#1A1A18] [text-wrap:balance]">
                    {copy.heroTitle}
                  </h1>
                  <p className="text-base text-[#57534E] leading-relaxed max-w-2xl">
                    {copy.heroSubtitle}
                  </p>
                </div>

                {/* Search Field + Primary Voice CTA */}
                <div className="space-y-4">
                  <form onSubmit={handleHeroSearchSubmit} className="flex flex-col sm:flex-row gap-2.5">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <label htmlFor="hero-search-input" className="sr-only">
                        {copy.searchPlaceholder}
                      </label>
                      <input
                        id="hero-search-input"
                        type="text"
                        value={heroSearch}
                        onChange={(e) => setHeroSearch(e.target.value)}
                        placeholder={copy.searchPlaceholder}
                        className="w-full min-h-[48px] pl-10 pr-4 py-2.5 bg-[#F8F7F4] border border-[#D6D3CD] rounded-lg text-sm text-[#1A1A18]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 min-h-[48px] bg-[#1A1A18] text-white text-sm font-medium rounded-lg hover:bg-[#33332F] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copy.searchBtn}
                    </button>
                  </form>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={jumpToVoiceAssistant}
                      className="inline-flex items-center gap-2.5 px-5 py-3 min-h-[48px] bg-[#1E3A8A] text-white text-sm font-semibold rounded-lg hover:bg-[#172D6B] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Mic className="w-4 h-4" />
                      <span>{copy.startVoiceCta}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('schemes')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A1A18] hover:text-[#1E3A8A] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>{copy.browseAllCta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 overflow-hidden rounded-xl border border-[#E5E2DC] bg-white">
                {!heroImgFailed ? (
                  <img
                    src="/src/assets/images/hero_civic_karnataka_1796924987077.jpg"
                    alt="Rural farmer and student in Karnataka reviewing government scheme details on a smartphone outside a village panchayat office"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-64 lg:h-full flex flex-col justify-center p-8 bg-[#EFECE6] text-[#1A1A18]">
                    <p className="text-lg font-display font-semibold">Janasahayaka — ಜನಸಹಾಯಕ</p>
                    <p className="text-sm text-[#57534E] mt-2">
                      Central Government & Karnataka State Scheme Discovery
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Primary Bilingual Voice & Citizen Assistant (1-click / zero-scroll away) */}
            <VoiceAssistant
              language={language}
              profile={profile}
              onSelectScheme={setSelectedScheme}
              onNavigateEligibility={() => setActiveTab('eligibility')}
            />

            {/* Quick Citizen Modules Row */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <button
                type="button"
                onClick={() => setActiveTab('schemes')}
                className="text-left bg-white border border-[#E5E2DC] hover:border-[#1E3A8A] rounded-xl p-6 space-y-2 transition-colors cursor-pointer"
              >
                <div className="text-xs font-mono tabular-nums text-[#57534E]">
                  01 · {schemes.length} {language === 'kn' ? 'ದಾಖಲೆಗಳು' : 'VERIFIED RECORDS'}
                </div>
                <h3 className="text-lg font-semibold text-[#1A1A18]">{copy.navSchemes}</h3>
                <p className="text-sm text-[#57534E]">
                  {language === 'kn'
                    ? 'ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕ ಯೋಜನೆಗಳನ್ನು ವರ್ಗಗಳ ಪ್ರಕಾರ ಹುಡುಕಿ.'
                    : 'Browse Central & Karnataka schemes by agriculture, education, healthcare, women welfare, and housing.'}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('eligibility')}
                className="text-left bg-white border border-[#E5E2DC] hover:border-[#1E3A8A] rounded-xl p-6 space-y-2 transition-colors cursor-pointer"
              >
                <div className="text-xs font-mono tabular-nums text-[#57534E]">
                  02 · {language === 'kn' ? 'ನಿಯಮ ಆಧಾರಿತ' : 'RULE-BASED CHECK'}
                </div>
                <h3 className="text-lg font-semibold text-[#1A1A18]">{copy.eligibilityTitle}</h3>
                <p className="text-sm text-[#57534E]">
                  {language === 'kn'
                    ? 'ನಿಮ್ಮ ವಯಸ್ಸು, ವೃತ್ತಿ ಮತ್ತು ಆದಾಯದ ಆಧಾರದ ಮೇಲೆ ಸೂಕ್ತ ಯೋಜನೆಗಳನ್ನು ಕಂಡುಕೊಳ್ಳಿ.'
                    : 'Check satisfied, unmet, and missing conditions transparently and get tailored recommendations.'}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('guidance')}
                className="text-left bg-white border border-[#E5E2DC] hover:border-[#1E3A8A] rounded-xl p-6 space-y-2 transition-colors cursor-pointer"
              >
                <div className="text-xs font-mono tabular-nums text-[#57534E]">
                  03 · {language === 'kn' ? 'ದಾಖಲೆ ಪಟ್ಟಿ' : 'CHECKLISTS & STEPS'}
                </div>
                <h3 className="text-lg font-semibold text-[#1A1A18]">{copy.navGuidance}</h3>
                <p className="text-sm text-[#57534E]">
                  {language === 'kn'
                    ? 'ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಬೇಕಾದ ದಾಖಲೆಗಳು ಮತ್ತು ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಕೊಂಡಿಗಳನ್ನು ಪಡೆಯಿರಿ.'
                    : 'Prepare required documents with interactive checklists and follow verified portal steps.'}
                </p>
              </button>
            </section>

            {/* About JanSahayak & Trust Guarantees */}
            <section className="bg-white border border-[#E5E2DC] rounded-xl p-6 lg:p-8 flex flex-col md:flex-row items-start justify-between gap-6">
              <div className="space-y-2 max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#15803D]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{copy.aboutTitle}</span>
                </div>
                <p className="text-sm text-[#57534E] leading-relaxed">{copy.aboutText}</p>
                <p className="text-xs text-[#57534E] leading-relaxed">{copy.disclaimerBanner}</p>
              </div>
              <div className="text-xs text-[#57534E] space-y-1 shrink-0 md:text-right">
                <div className="font-semibold text-[#1A1A18]">
                  {language === 'kn' ? 'ವ್ಯಾಪ್ತಿ' : 'Geographical Scope'}
                </div>
                <div>Central Government (All India)</div>
                <div>Karnataka State Government</div>
              </div>
            </section>
          </>
        )}

        {activeTab === 'schemes' && (
          <SchemeBrowser
            schemes={schemes}
            loading={loadingSchemes}
            language={language}
            externalSearch={browserSearch}
            onSelectScheme={setSelectedScheme}
          />
        )}

        {activeTab === 'eligibility' && (
          <EligibilityAndRecommend
            language={language}
            profile={profile}
            onChangeProfile={setProfile}
            onSelectScheme={setSelectedScheme}
          />
        )}

        {activeTab === 'guidance' && (
          <GuidanceAndGraph
            schemes={schemes}
            language={language}
            onSelectScheme={setSelectedScheme}
          />
        )}

        {activeTab === 'admin' && (
          <AdminDashboard
            language={language}
            schemes={schemes}
            onRefreshSchemes={loadSchemes}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E5E2DC] bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <div>
            <span className="font-semibold text-[#1A1A18]">{copy.brand}</span>
            {' · '}
            <span>{copy.disclaimerBanner}</span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('schemes')}
              className="hover:text-[#1A1A18] cursor-pointer"
            >
              {copy.navSchemes}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('eligibility')}
              className="hover:text-[#1A1A18] cursor-pointer"
            >
              {copy.navEligibility}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('admin')}
              className="hover:text-[#1A1A18] cursor-pointer"
            >
              {copy.navAdmin}
            </button>
          </div>
        </div>
      </footer>

      {selectedScheme && (
        <SchemeDetailModal
          scheme={selectedScheme}
          language={language}
          onClose={() => setSelectedScheme(null)}
          onSelectRelated={(rel) => setSelectedScheme(rel)}
        />
      )}
    </div>
  );
}
