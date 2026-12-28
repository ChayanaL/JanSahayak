import React, { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  XCircle,
} from 'lucide-react';
import { t } from '../i18n/translations.ts';
import { checkEligibility, fetchRecommendations } from '../services/api.ts';
import { getSafeHttpUrl } from '../utils/url.ts';
import type {
  CitizenProfile,
  EligibilityEvaluation,
  Language,
  Scheme,
  SchemeRecommendation,
} from '../types/scheme.ts';

interface EligibilityAndRecommendProps {
  language: Language;
  profile: CitizenProfile;
  onChangeProfile: (p: CitizenProfile) => void;
  onSelectScheme: (scheme: Scheme) => void;
}

const KARNATAKA_DISTRICTS = [
  '',
  'Bagalkot',
  'Ballari',
  'Belagavi',
  'Bengaluru Rural',
  'Bengaluru Urban',
  'Bidar',
  'Chamarajanagar',
  'Chikkaballapur',
  'Chikkamagaluru',
  'Chitradurga',
  'Dakshina Kannada',
  'Davanagere',
  'Dharwad',
  'Gadag',
  'Hassan',
  'Haveri',
  'Kalaburagi',
  'Kodagu',
  'Kolar',
  'Koppal',
  'Mandya',
  'Mysuru',
  'Raichur',
  'Ramanagara',
  'Shivamogga',
  'Tumakuru',
  'Udupi',
  'Uttara Kannada',
  'Vijayanagara',
  'Vijayapura',
  'Yadgir',
];

export const EligibilityAndRecommend: React.FC<EligibilityAndRecommendProps> = ({
  language,
  profile,
  onChangeProfile,
  onSelectScheme,
}) => {
  const copy = t(language);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [evaluations, setEvaluations] = useState<EligibilityEvaluation[] | null>(null);
  const [recommendations, setRecommendations] = useState<SchemeRecommendation[] | null>(null);
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'potentially_eligible' | 'needs_more_info' | 'not_matched'
  >('all');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const [evals, recs] = await Promise.all([
        checkEligibility(profile),
        fetchRecommendations(profile),
      ]);
      setEvaluations(evals);
      setRecommendations(recs);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to evaluate eligibility.');
    } finally {
      setLoading(false);
    }
  }

  const filteredEvals = (evaluations || []).filter((ev) =>
    statusFilter === 'all' ? true : ev.overall_status === statusFilter,
  );

  return (
    <section aria-labelledby="eligibility-heading" className="space-y-8">
      <div>
        <h2 id="eligibility-heading" className="text-2xl lg:text-3xl font-semibold text-[#1A1A18]">
          {copy.eligibilityTitle}
        </h2>
        <p className="text-sm text-[#57534E] mt-1 max-w-3xl">{copy.eligibilitySubtitle}</p>
      </div>

      {/* Input Profile Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#E5E2DC] rounded-xl p-6 space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="elig-state" className="block text-xs font-semibold text-[#1A1A18] mb-1.5">
              {language === 'kn' ? 'ರಾಜ್ಯ' : 'State'}
            </label>
            <select
              id="elig-state"
              value={profile.state || 'Karnataka'}
              onChange={(e) => onChangeProfile({ ...profile, state: e.target.value })}
              className="w-full min-h-[44px] px-3 py-2 bg-[#F8F7F4] border border-[#D6D3CD] rounded-lg text-sm"
            >
              <option value="Karnataka">Karnataka (ಕರ್ನಾಟಕ)</option>
              <option value="Other Indian State">Other Indian State (Central Schemes Only)</option>
            </select>
          </div>

          {profile.state === 'Karnataka' && (
            <div>
              <label htmlFor="elig-district" className="block text-xs font-semibold text-[#1A1A18] mb-1.5">
                {language === 'kn' ? 'ಜಿಲ್ಲೆ (ಐಚ್ಛಿಕ)' : 'District (Optional)'}
              </label>
              <select
                id="elig-district"
                value={profile.district || ''}
                onChange={(e) => onChangeProfile({ ...profile, district: e.target.value })}
                className="w-full min-h-[44px] px-3 py-2 bg-[#F8F7F4] border border-[#D6D3CD] rounded-lg text-sm"
              >
                <option value="">{language === 'kn' ? 'ಜಿಲ್ಲೆ ಆಯ್ಕೆಮಾಡಿ' : 'Select District'}</option>
                {KARNATAKA_DISTRICTS.filter(Boolean).map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label htmlFor="elig-age" className="block text-xs font-semibold text-[#1A1A18] mb-1.5">
              {language === 'kn' ? 'ವಯಸ್ಸು (ವರ್ಷಗಳು)' : 'Age (Years)'}
            </label>
            <input
              id="elig-age"
              type="number"
              min={0}
              max={120}
              value={profile.age ?? ''}
              onChange={(e) =>
                onChangeProfile({
                  ...profile,
                  age: e.target.value === '' ? null : Number(e.target.value),
                })
              }
              placeholder={language === 'kn' ? 'ಉದಾ: 35' : 'e.g., 35'}
              className="w-full min-h-[44px] px-3 py-2 bg-[#F8F7F4] border border-[#D6D3CD] rounded-lg text-sm tabular-nums"
            />
          </div>

          <div>
            <label htmlFor="elig-gender" className="block text-xs font-semibold text-[#1A1A18] mb-1.5">
              {language === 'kn' ? 'ಲಿಂಗ' : 'Gender'}
            </label>
            <select
              id="elig-gender"
              value={profile.gender || ''}
              onChange={(e) =>
                onChangeProfile({
                  ...profile,
                  gender: e.target.value as CitizenProfile['gender'],
                })
              }
              className="w-full min-h-[44px] px-3 py-2 bg-[#F8F7F4] border border-[#D6D3CD] rounded-lg text-sm"
            >
              <option value="">{language === 'kn' ? 'ಆಯ್ಕೆಮಾಡಿ' : 'Prefer not to say / Any'}</option>
              <option value="female">{language === 'kn' ? 'ಮಹಿಳೆ' : 'Female'}</option>
              <option value="male">{language === 'kn' ? 'ಪುರುಷ' : 'Male'}</option>
              <option value="other">{language === 'kn' ? 'ಇತರೆ' : 'Other'}</option>
            </select>
          </div>

          <div>
            <label htmlFor="elig-occupation" className="block text-xs font-semibold text-[#1A1A18] mb-1.5">
              {language === 'kn' ? 'ಪ್ರಾಥಮಿಕ ವೃತ್ತಿ' : 'Primary Occupation'}
            </label>
            <select
              id="elig-occupation"
              value={profile.occupation || ''}
              onChange={(e) => onChangeProfile({ ...profile, occupation: e.target.value })}
              className="w-full min-h-[44px] px-3 py-2 bg-[#F8F7F4] border border-[#D6D3CD] rounded-lg text-sm"
            >
              <option value="">{language === 'kn' ? 'ಆಯ್ಕೆಮಾಡಿ' : 'Select occupation'}</option>
              <option value="farmer">{language === 'kn' ? 'ರೈತ' : 'Farmer'}</option>
              <option value="student">{language === 'kn' ? 'ವಿದ್ಯಾರ್ಥಿ' : 'Student'}</option>
              <option value="homemaker">{language === 'kn' ? 'ಗೃಹಿಣಿ' : 'Homemaker'}</option>
              <option value="unemployed">{language === 'kn' ? 'ನಿರುದ್ಯೋಗಿ ಪದವೀಧರ / ಯುವಕ' : 'Unemployed Graduate / Youth'}</option>
              <option value="artisan">{language === 'kn' ? 'ಸಾಂಪ್ರದಾಯಿಕ ಕುಶಲಕರ್ಮಿ' : 'Traditional Artisan'}</option>
              <option value="self_employed">{language === 'kn' ? 'ಸ್ವಯಂ ಉದ್ಯೋಗಿ / ಸಣ್ಣ ವ್ಯಾಪಾರಿ' : 'Self-Employed / Small Business'}</option>
              <option value="daily_wage">{language === 'kn' ? 'ಕೂಲಿ ಕಾರ್ಮಿಕರು' : 'Daily Wage / Informal Worker'}</option>
              <option value="employed">{language === 'kn' ? 'ವೇತನದಾರ ಉದ್ಯೋಗಿ' : 'Salaried / Employed'}</option>
            </select>
          </div>

          <div>
            <label htmlFor="elig-income" className="block text-xs font-semibold text-[#1A1A18] mb-1.5">
              {language === 'kn' ? 'ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ (₹)' : 'Annual Household Income (₹)'}
            </label>
            <input
              id="elig-income"
              type="number"
              min={0}
              step={1000}
              value={profile.annual_income ?? ''}
              onChange={(e) =>
                onChangeProfile({
                  ...profile,
                  annual_income: e.target.value === '' ? null : Number(e.target.value),
                })
              }
              placeholder={language === 'kn' ? 'ಉದಾ: 80000' : 'e.g., 80000'}
              className="w-full min-h-[44px] px-3 py-2 bg-[#F8F7F4] border border-[#D6D3CD] rounded-lg text-sm tabular-nums"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="elig-needs" className="block text-xs font-semibold text-[#1A1A18] mb-1.5">
              {language === 'kn' ? 'ನೀವು ಯಾವ ರೀತಿಯ ನೆರವು ಹುಡುಕುತ್ತಿದ್ದೀರಿ?' : 'What support are you looking for?'}
            </label>
            <input
              id="elig-needs"
              type="text"
              value={profile.needs_text || ''}
              onChange={(e) => onChangeProfile({ ...profile, needs_text: e.target.value })}
              placeholder={
                language === 'kn'
                  ? 'ಉದಾ: ವಿದ್ಯಾರ್ಥಿವೇತನ, ಕೃಷಿ ನೆರವು, ಮಹಿಳಾ ಆರ್ಥಿಕ ನೆರವು, ಪಿಂಚಣಿ, ಉದ್ಯೋಗ'
                  : 'e.g., scholarship, agriculture support, women financial assistance, pension, employment'
              }
              className="w-full min-h-[44px] px-3 py-2 bg-[#F8F7F4] border border-[#D6D3CD] rounded-lg text-sm"
            />
          </div>
        </div>

        {/* Relevant Condition Toggles */}
        <div className="flex flex-wrap gap-4 pt-2 border-t border-[#F1EFEA]">
          {[
            { key: 'is_farmer', en: 'Landholding / Tenant Farmer', kn: 'ರೈತ ಕುಟುಂಬ' },
            { key: 'is_student', en: 'Enrolled Student', kn: 'ವಿದ್ಯಾರ್ಥಿ' },
            { key: 'is_bpl', en: 'BPL / Antyodaya Ration Card', kn: 'ಬಿಪಿಎಲ್ / ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿ' },
            { key: 'is_senior_citizen', en: 'Senior Citizen (65+)', kn: 'ಹಿರಿಯ ನಾಗರಿಕರು (65+)' },
            { key: 'is_unemployed', en: 'Unemployed Degree/Diploma', kn: 'ನಿರುದ್ಯೋಗಿ ಪದವಿ/ಡಿಪ್ಲೊಮಾ' },
            { key: 'has_girl_child', en: 'Parent of Girl Child (<10 yrs)', kn: '10 ವರ್ಷದೊಳಗಿನ ಹೆಣ್ಣು ಮಗುವಿನ ಪೋಷಕರು' },
          ].map((item) => (
            <label
              key={item.key}
              className="inline-flex items-center gap-2 text-sm text-[#1A1A18] cursor-pointer select-none"
            >
              <input
                type="checkbox"
                checked={Boolean(profile[item.key as keyof CitizenProfile])}
                onChange={(e) =>
                  onChangeProfile({
                    ...profile,
                    [item.key]: e.target.checked,
                  })
                }
                className="w-4 h-4 accent-[#1E3A8A]"
              />
              <span>{language === 'kn' ? item.kn : item.en}</span>
            </label>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 min-h-[48px] bg-[#1E3A8A] text-white text-sm font-semibold rounded-lg hover:bg-[#172D6B] cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            {loading ? (language === 'kn' ? 'ಪರಿಶೀಲಿಸುತ್ತಿದೆ...' : 'Evaluating...') : copy.checkEligibilityBtn}
          </button>

          <p className="text-xs text-[#57534E]">{copy.disclaimerBanner}</p>
        </div>
      </form>

      {error && (
        <div role="alert" className="p-4 bg-[#FEF2F2] border border-[#FECACA] rounded-lg text-sm text-[#991B1B]">
          {error}
        </div>
      )}

      {/* Recommendations Section */}
      {recommendations && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-semibold text-[#1A1A18]">
              {language === 'kn' ? 'ನಿಮಗೆ ಶಿಫಾರಸು ಮಾಡಲಾದ ಪ್ರಮುಖ ಯೋಜನೆಗಳು' : 'Top Recommended Schemes for Your Request'}
            </h3>
            {recommendations.length > 0 && (
              <span className="text-xs text-[#57534E]">
                {language === 'kn'
                  ? `${recommendations.length} ಸಂಬಂಧಿತ ಫಲಿತಾಂಶ(ಗಳು)`
                  : `Showing top ${recommendations.length} relevant ${recommendations.length === 1 ? 'match' : 'matches'}`}
              </span>
            )}
          </div>

          {recommendations.length > 0 &&
            (/scholarship|ವಿದ್ಯಾರ್ಥಿವೇತನ|ssp|vidya/i.test(profile.needs_text || '') ||
              recommendations.some((r) => r.scheme.slug === 'karnataka-ssp-scholarships')) && (
              <div
                role="note"
                className="p-3.5 bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg text-xs text-[#1E3A8A] leading-relaxed"
              >
                {copy.eligLimitedScholarshipNote}
              </div>
            )}

          {recommendations.length === 0 ? (
            <div className="text-sm text-[#57534E] bg-white border border-[#E5E2DC] rounded-xl p-6 space-y-2">
              <p className="font-medium text-[#1A1A18]">{copy.eligNoMatchingScheme}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recommendations.map((rec) => {
                const safeSourceUrl = getSafeHttpUrl(rec.scheme.official_source_url);
                const safeApplicationUrl = getSafeHttpUrl(rec.scheme.official_application_url);
                const deptName =
                  language === 'kn'
                    ? rec.scheme.department_kn || rec.scheme.department_en
                    : rec.scheme.department_en;
                const statusLabel =
                  rec.scheme.verification_status === 'verified'
                    ? copy.statusVerified
                    : rec.scheme.verification_status === 'partial'
                      ? copy.statusPartiallyVerified
                      : copy.statusNeedsReview;
                const statusColorClass =
                  rec.scheme.verification_status === 'verified'
                    ? 'text-[#15803D]'
                    : rec.scheme.verification_status === 'partial'
                      ? 'text-[#B45309]'
                      : 'text-[#991B1B]';
                const eligLabel =
                  rec.eligibility_status === 'potentially_eligible'
                    ? copy.eligPotentiallyEligible
                    : rec.eligibility_status === 'needs_more_info'
                      ? copy.eligNeedsMoreInfo
                      : copy.eligNotMatched;
                const eligColorClass =
                  rec.eligibility_status === 'potentially_eligible'
                    ? 'text-[#15803D] bg-[#F0FDF4] border-[#BBF7D0]'
                    : rec.eligibility_status === 'needs_more_info'
                      ? 'text-[#B45309] bg-[#FFFBEB] border-[#FDE68A]'
                      : 'text-[#991B1B] bg-[#FEF2F2] border-[#FECACA]';
                const missingList =
                  language === 'kn' ? rec.missing_details_kn || [] : rec.missing_details_en || [];
                const eligSummary =
                  language === 'kn'
                    ? rec.scheme.eligibility_summary_kn || rec.scheme.eligibility_summary_en
                    : rec.scheme.eligibility_summary_en;

                return (
                  <div
                    key={rec.scheme.id}
                    className="bg-white border border-[#E5E2DC] rounded-xl p-5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-3">
                      <div className="text-xs text-[#57534E] leading-relaxed">
                        <span>{rec.scheme.government_level}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{rec.scheme.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span className={`font-semibold ${statusColorClass}`}>{statusLabel}</span>
                      </div>

                      <div>
                        {rec.scheme.slug === 'karnataka-ssp-scholarships' && (
                          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#1E3A8A] mb-1">
                            {copy.eligPortalResourceLabel}
                          </div>
                        )}
                        <h4 className="text-base font-semibold text-[#1A1A18]">
                          {language === 'kn' ? rec.scheme.name_kn || rec.scheme.name_en : rec.scheme.name_en}
                        </h4>
                      </div>

                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-semibold ${eligColorClass}`}>
                        {rec.eligibility_status === 'potentially_eligible' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>{eligLabel}</span>
                      </div>

                      <div className="text-xs text-[#1A1A18] leading-relaxed">
                        <span className="font-semibold text-[#15803D]">
                          {language === 'kn' ? 'ಏಕೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ: ' : 'Why it matches: '}
                        </span>
                        <span>{language === 'kn' ? rec.reason_kn : rec.reason_en}</span>
                      </div>

                      <div className="text-xs text-[#44403C] leading-relaxed">
                        <span className="font-semibold text-[#1A1A18]">
                          {language === 'kn' ? 'ಪ್ರಮುಖ ಅರ್ಹತಾ ನಿಯಮಗಳು: ' : 'Key conditions: '}
                        </span>
                        <span>{eligSummary}</span>
                      </div>

                      {missingList.length > 0 && (
                        <div className="p-2.5 bg-[#FFFBEB] border border-[#FDE68A] rounded-lg space-y-1 text-xs text-[#92400E]">
                          <div className="font-semibold flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0 text-[#B45309]" />
                            <span>
                              {language === 'kn' ? 'ದೃಢೀಕರಿಸಬೇಕಾದ ಮಾಹಿತಿ:' : 'Missing / To Confirm:'}
                            </span>
                          </div>
                          {missingList.map((item, idx) => (
                            <p key={idx} className="leading-relaxed">
                              • {item}
                            </p>
                          ))}
                        </div>
                      )}

                      {rec.scheme.verification_status === 'partial' && (
                        <div
                          role="note"
                          className="flex items-start gap-2 p-2.5 bg-[#FFFBEB] border border-[#FDE68A] rounded-lg text-xs text-[#92400E] leading-relaxed"
                        >
                          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#B45309]" />
                          <span>
                            {copy.partialVerificationWarning} ({deptName})
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2.5 pt-3 border-t border-[#F1EFEA]">
                      <div className="flex flex-col gap-1.5">
                        {safeSourceUrl ? (
                          <a
                            href={safeSourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-between gap-2 text-xs font-medium text-[#1E3A8A] hover:underline"
                          >
                            <span>{copy.viewOfficialSchemeDetails}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          </a>
                        ) : (
                          <span className="text-xs text-[#78716C]">
                            {copy.viewOfficialSchemeDetails}: {copy.officialLinkUnavailable}
                          </span>
                        )}

                        {safeApplicationUrl ? (
                          <a
                            href={safeApplicationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-between gap-2 text-xs font-semibold text-[#1A1A18] hover:text-[#1E3A8A] hover:underline"
                          >
                            <span>{copy.applyOfficialPortal}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          </a>
                        ) : (
                          <span className="text-xs text-[#78716C]">
                            {copy.applyOfficialPortal}: {copy.officialLinkUnavailable}
                          </span>
                        )}
                      </div>

                      <div className="pt-2 border-t border-[#F1EFEA]">
                        <button
                          type="button"
                          onClick={() => onSelectScheme(rec.scheme)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
                        >
                          <span>{copy.viewDetails}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Detailed Rule-by-Rule Eligibility Evaluation (Focused Shortlist Only) */}
      {evaluations && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold text-[#1A1A18]">
                {language === 'kn' ? 'ನಿಯಮ-ಆಧಾರಿತ ಅರ್ಹತಾ ವಿಶ್ಲೇಷಣೆ' : 'Rule-by-Rule Eligibility Breakdown'}
              </h3>
              <p className="text-xs text-[#57534E] mt-0.5">
                {language === 'kn'
                  ? 'ನಿಮ್ಮ ಅಗತ್ಯಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಆಯ್ದ ಯೋಜನೆಗಳ ನಿಯಮಗಳನ್ನು ಮಾತ್ರ ಇಲ್ಲಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ.'
                  : 'Showing rule-by-rule verification only for schemes relevant to your requested support.'}
              </p>
            </div>
            {evaluations.length > 0 && (
              <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E5E2DC] rounded-lg max-w-full">
                {(
                  [
                    { id: 'all', en: 'All', kn: 'ಎಲ್ಲಾ' },
                    { id: 'potentially_eligible', en: copy.eligPotentiallyEligible, kn: copy.eligPotentiallyEligible },
                    { id: 'needs_more_info', en: copy.eligNeedsMoreInfo, kn: copy.eligNeedsMoreInfo },
                    { id: 'not_matched', en: copy.eligNotMatched, kn: copy.eligNotMatched },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap shrink-0 ${
                      statusFilter === tab.id
                        ? 'bg-[#1E3A8A] text-white'
                        : 'text-[#57534E] hover:text-[#1A1A18]'
                    }`}
                  >
                    {language === 'kn' ? tab.kn : tab.en}
                  </button>
                ))}
              </div>
            )}
          </div>

          {evaluations.length === 0 ? (
            <p className="text-sm text-[#57534E] bg-white border border-[#E5E2DC] rounded-xl p-6">
              {copy.eligNoMatchingScheme}
            </p>
          ) : filteredEvals.length === 0 ? (
            <p className="text-sm text-[#57534E] bg-white border border-[#E5E2DC] rounded-xl p-6">
              {language === 'kn'
                ? 'ಈ ಸ್ಥಿತಿಯ ಫಿಲ್ಟರ್‌ನಲ್ಲಿ ಯಾವುದೇ ಯೋಜನೆಗಳಿಲ್ಲ.'
                : 'No evaluated schemes under this status filter.'}
            </p>
          ) : (
            <div className="space-y-4">
              {filteredEvals.map((ev) => {
                const safeSourceUrl = getSafeHttpUrl(ev.scheme.official_source_url);
                const safeApplicationUrl = getSafeHttpUrl(ev.scheme.official_application_url);
                const verifLabel =
                  ev.scheme.verification_status === 'verified'
                    ? copy.statusVerified
                    : ev.scheme.verification_status === 'partial'
                      ? copy.statusPartiallyVerified
                      : copy.statusNeedsReview;

                return (
                  <div
                    key={ev.scheme.id}
                    className="bg-white border border-[#E5E2DC] rounded-xl p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                          {ev.overall_status === 'potentially_eligible' && (
                            <span className="inline-flex items-center gap-1 text-[#15803D]">
                              <CheckCircle2 className="w-4 h-4" />
                              {copy.eligPotentiallyEligible}
                            </span>
                          )}
                          {ev.overall_status === 'needs_more_info' && (
                            <span className="inline-flex items-center gap-1 text-[#B45309]">
                              <HelpCircle className="w-4 h-4" />
                              {copy.eligNeedsMoreInfo}
                            </span>
                          )}
                          {ev.overall_status === 'not_matched' && (
                            <span className="inline-flex items-center gap-1 text-[#991B1B]">
                              <XCircle className="w-4 h-4" />
                              {copy.eligNotMatched}
                            </span>
                          )}
                          <span className="text-[#78716C]" aria-hidden="true">·</span>
                          <span className="text-[#57534E]">{ev.scheme.government_level}</span>
                          <span className="text-[#78716C]" aria-hidden="true">·</span>
                          <span className="text-[#57534E]">{verifLabel}</span>
                        </div>

                        <h4 className="text-lg font-semibold text-[#1A1A18] mt-1">
                          {language === 'kn' ? ev.scheme.name_kn || ev.scheme.name_en : ev.scheme.name_en}
                        </h4>
                        <p className="text-sm text-[#57534E] mt-1">
                          {language === 'kn' ? ev.explanation_kn : ev.explanation_en}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {safeSourceUrl && (
                          <a
                            href={safeSourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] hover:underline whitespace-nowrap"
                          >
                            <span>{copy.viewOfficialSchemeDetails}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {safeApplicationUrl && (
                          <a
                            href={safeApplicationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A1A18] hover:text-[#1E3A8A] hover:underline whitespace-nowrap"
                          >
                            <span>{copy.applyOfficialPortal}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => onSelectScheme(ev.scheme)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>{copy.viewDetails}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-[#F1EFEA] text-xs">
                      <div className="space-y-1.5">
                        <div className="font-semibold text-[#15803D]">
                          {language === 'kn' ? 'ಹೊಂದಾಣಿಕೆಯಾದ ಅಂಶಗಳು' : 'Satisfied Conditions'}
                        </div>
                        {ev.satisfied.length === 0 ? (
                          <p className="text-[#78716C]">—</p>
                        ) : (
                          ev.satisfied.map((c) => (
                            <p key={c.field} className="text-[#44403C]">
                              • {language === 'kn' ? c.detail_kn : c.detail_en}
                            </p>
                          ))
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <div className="font-semibold text-[#991B1B]">
                          {language === 'kn' ? 'ಹೊಂದಾಣಿಕೆಯಾಗದ ಅಂಶಗಳು' : 'Not Satisfied'}
                        </div>
                        {ev.not_satisfied.length === 0 ? (
                          <p className="text-[#78716C]">—</p>
                        ) : (
                          ev.not_satisfied.map((c) => (
                            <p key={c.field} className="text-[#991B1B]">
                              • {language === 'kn' ? c.detail_kn : c.detail_en}
                            </p>
                          ))
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <div className="font-semibold text-[#B45309]">
                          {language === 'kn' ? 'ಬಾಕಿ ಇರುವ ಮಾಹಿತಿ / ಸೂಚನೆಗಳು' : 'Missing Info / Notes'}
                        </div>
                        {ev.missing.length === 0 && ev.notes.length === 0 ? (
                          <p className="text-[#78716C]">—</p>
                        ) : (
                          [...ev.missing, ...ev.notes].map((c) => (
                            <p key={c.field} className="text-[#57534E] flex items-start gap-1">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#B45309]" />
                              <span>{language === 'kn' ? c.detail_kn : c.detail_en}</span>
                            </p>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
