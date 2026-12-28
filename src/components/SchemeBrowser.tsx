import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Search, X } from 'lucide-react';
import { t } from '../i18n/translations.ts';
import type { Language, Scheme } from '../types/scheme.ts';
import { getSafeHttpUrl } from '../utils/url.ts';

interface SchemeBrowserProps {
  schemes: Scheme[];
  loading: boolean;
  language: Language;
  externalSearch?: string;
  onSelectScheme: (scheme: Scheme) => void;
}

const CATEGORIES = [
  'All',
  'Agriculture',
  'Education',
  'Healthcare',
  'Women & Child Welfare',
  'Employment',
  'Financial Assistance',
  'Housing',
  'Social Welfare',
];

const CATEGORY_KN: Record<string, string> = {
  All: 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
  Agriculture: 'ಕೃಷಿ',
  Education: 'ಶಿಕ್ಷಣ',
  Healthcare: 'ಆರೋಗ್ಯ',
  'Women & Child Welfare': 'ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಕಲ್ಯಾಣ',
  Employment: 'ಉದ್ಯೋಗ',
  'Financial Assistance': 'ಆರ್ಥಿಕ ನೆರವು',
  Housing: 'ವಸತಿ',
  'Social Welfare': 'ಸಾಮಾಜಿಕ ಕಲ್ಯಾಣ',
};

export const SchemeBrowser: React.FC<SchemeBrowserProps> = ({
  schemes,
  loading,
  language,
  externalSearch = '',
  onSelectScheme,
}) => {
  const copy = t(language);
  const [search, setSearch] = useState(externalSearch);
  const [levelFilter, setLevelFilter] = useState<'All' | 'Central' | 'Karnataka State'>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'verified' | 'partial' | 'needs_review'>('All');

  React.useEffect(() => {
    setSearch(externalSearch);
  }, [externalSearch]);

  const filteredSchemes = useMemo(() => {
    const tokens = search
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter((token) => token.length > 0);

    return schemes.filter((s) => {
      if (levelFilter !== 'All' && s.government_level !== levelFilter) return false;
      if (categoryFilter !== 'All' && s.category !== categoryFilter) return false;
      if (statusFilter !== 'All' && s.verification_status !== statusFilter) return false;
      if (tokens.length === 0) return true;

      const haystack = [
        s.slug,
        s.name_en,
        s.name_kn ?? '',
        s.description_en,
        s.description_kn ?? '',
        s.benefits_en,
        s.benefits_kn ?? '',
        s.department_en,
        s.department_kn ?? '',
        s.category,
        s.government_level,
        s.keywords,
      ]
        .join(' ')
        .toLowerCase();

      return tokens.every((token) => haystack.includes(token));
    });
  }, [schemes, search, levelFilter, categoryFilter, statusFilter]);

  return (
    <section aria-labelledby="schemes-heading" className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 id="schemes-heading" className="text-2xl lg:text-3xl font-semibold text-[#1A1A18]">
            {copy.schemesTitle}
          </h2>
          <p className="text-sm text-[#57534E] mt-1">{copy.schemesSubtitle}</p>
        </div>
        <div className="text-sm font-mono tabular-nums text-[#57534E]">
          {filteredSchemes.length} / {schemes.length}{' '}
          {language === 'kn' ? 'ಯೋಜನೆಗಳು' : 'schemes'}
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border border-[#E5E2DC] rounded-xl p-4 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <label htmlFor="scheme-filter-search" className="sr-only">
              {copy.searchPlaceholder}
            </label>
            <input
              id="scheme-filter-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full min-h-[44px] pl-10 pr-10 py-2 bg-[#F8F7F4] border border-[#D6D3CD] rounded-lg text-sm text-[#1A1A18]"
            />
            {search.length > 0 && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label={language === 'kn' ? 'ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ' : 'Clear search'}
                className="p-1.5 text-[#78716C] hover:text-[#1A1A18] absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Government Level Filter"
            className="flex flex-wrap sm:inline-flex items-center p-1 bg-[#F8F7F4] border border-[#E5E2DC] rounded-lg shrink-0"
          >
            {(['All', 'Karnataka State', 'Central'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  levelFilter === lvl
                    ? 'bg-white text-[#1E3A8A] shadow-xs border border-[#E5E2DC]'
                    : 'text-[#57534E] hover:text-[#1A1A18]'
                }`}
              >
                {lvl === 'All'
                  ? copy.levelAll
                  : lvl === 'Central'
                    ? copy.levelCentral
                    : copy.levelKarnataka}
              </button>
            ))}
          </div>

          <div className="shrink-0">
            <label htmlFor="scheme-status-filter" className="sr-only">
              {language === 'kn' ? 'ದೃಢೀಕರಣ ಸ್ಥಿತಿ ಫಿಲ್ಟರ್' : 'Verification Status Filter'}
            </label>
            <select
              id="scheme-status-filter"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'All' | 'verified' | 'partial' | 'needs_review')
              }
              className="min-h-[44px] px-3 py-2 bg-[#F8F7F4] border border-[#D6D3CD] rounded-lg text-xs font-medium text-[#1A1A18] cursor-pointer"
            >
              <option value="All">
                {language === 'kn' ? 'ಎಲ್ಲಾ ಸ್ಥಿತಿಗಳು' : 'All Verification Status'}
              </option>
              <option value="verified">
                {language === 'kn' ? 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ (Verified)' : 'Verified Only'}
              </option>
              <option value="partial">
                {language === 'kn' ? 'ಭಾಗಶಃ / ಪೋರ್ಟಲ್ ದೃಢೀಕರಣ (Partial)' : 'Partial / Portal-Dependent'}
              </option>
              <option value="needs_review">
                {language === 'kn' ? 'ಪರಿಶೀಲನೆ ಬಾಕಿ (Needs Review)' : 'Needs Review'}
              </option>
            </select>
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                categoryFilter === cat
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                  : 'bg-[#F8F7F4] text-[#57534E] border-[#E5E2DC] hover:text-[#1A1A18]'
              }`}
            >
              {language === 'kn' ? CATEGORY_KN[cat] || cat : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-56 bg-white border border-[#E5E2DC] rounded-xl p-5 animate-pulse" />
          ))}
        </div>
      ) : filteredSchemes.length === 0 ? (
        <div className="bg-white border border-[#E5E2DC] rounded-xl p-10 text-center space-y-3">
          <p className="text-base text-[#57534E]">{copy.noResults}</p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setLevelFilter('All');
              setCategoryFilter('All');
              setStatusFilter('All');
            }}
            className="px-4 py-2 text-sm font-medium text-[#1E3A8A] border border-[#1E3A8A] rounded-lg hover:bg-[#1E3A8A]/5 cursor-pointer"
          >
            {language === 'kn' ? 'ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSchemes.map((scheme) => {
            const missingKannada = language === 'kn' && (!scheme.name_kn || !scheme.description_kn);
            const title = language === 'kn' ? scheme.name_kn || scheme.name_en : scheme.name_en;
            const desc =
              language === 'kn' ? scheme.description_kn || scheme.description_en : scheme.description_en;
            const statusText =
              scheme.verification_status === 'verified'
                ? language === 'kn'
                  ? 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ'
                  : 'Verified'
                : scheme.verification_status === 'partial'
                  ? language === 'kn'
                    ? 'ಭಾಗಶಃ ಪರಿಶೀಲಿತ'
                    : 'Partial'
                  : language === 'kn'
                    ? 'ಪರಿಶೀಲನೆ ಬಾಕಿ'
                    : 'Needs Review';
            const statusColor =
              scheme.verification_status === 'verified' ? 'text-[#15803D]' : 'text-[#B45309]';
            const safeApplicationUrl = getSafeHttpUrl(scheme.official_application_url);
            const safeSourceUrl = getSafeHttpUrl(scheme.official_source_url);
            const showSeparateSource =
              Boolean(safeSourceUrl) && safeSourceUrl !== safeApplicationUrl;

            return (
              <article
                key={scheme.id}
                className="bg-white border border-[#E5E2DC] rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-[#1E3A8A]/40 transition-colors"
              >
                <div className="space-y-2.5">
                  {/* Unboxed zero-pill metadata line */}
                  <div className="text-xs text-[#57534E] font-medium leading-relaxed">
                    <span>
                      {language === 'kn'
                        ? scheme.government_level === 'Karnataka State'
                          ? 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ'
                          : 'ಕೇಂದ್ರ ಸರ್ಕಾರ'
                        : scheme.government_level}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>{language === 'kn' ? CATEGORY_KN[scheme.category] || scheme.category : scheme.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span className={`font-semibold ${statusColor}`}>{statusText}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono tabular-nums">{scheme.last_verified_date}</span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#1A1A18] leading-snug">{title}</h3>

                  {missingKannada && (
                    <p className="text-xs text-[#B45309]">{copy.englishFallbackNote}</p>
                  )}

                  <p className="text-sm text-[#57534E] leading-relaxed line-clamp-3">{desc}</p>

                  <div className="pt-2 border-t border-[#F1EFEA] text-xs text-[#1A1A18]">
                    <span className="font-semibold">
                      {language === 'kn' ? 'ಪ್ರಯೋಜನ: ' : 'Benefit: '}
                    </span>
                    <span className="text-[#57534E]">
                      {language === 'kn'
                        ? scheme.benefits_kn || scheme.benefits_en
                        : scheme.benefits_en}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E5E2DC]">
                  <button
                    type="button"
                    onClick={() => onSelectScheme(scheme)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{copy.viewDetails}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-3">
                    {safeApplicationUrl ? (
                      <a
                        href={safeApplicationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#57534E] hover:text-[#1A1A18] whitespace-nowrap shrink-0"
                      >
                        <span>{copy.officialPortal}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs text-[#78716C]">{copy.officialLinkUnavailable}</span>
                    )}
                    {showSeparateSource && safeSourceUrl && (
                      <a
                        href={safeSourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#57534E] hover:text-[#1A1A18] whitespace-nowrap shrink-0"
                      >
                        <span>{copy.officialSource}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
