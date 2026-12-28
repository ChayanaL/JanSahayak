import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckSquare, ExternalLink, Square, Volume2, X } from 'lucide-react';
import { t } from '../i18n/translations.ts';
import { fetchSchemeDetail } from '../services/api.ts';
import { speakText, stopSpeech } from '../services/voiceService.ts';
import type { Language, Scheme } from '../types/scheme.ts';
import { getSafeHttpUrl } from '../utils/url.ts';

interface SchemeDetailModalProps {
  scheme: Scheme;
  language: Language;
  onClose: () => void;
  onSelectRelated: (scheme: Scheme) => void;
}

export const SchemeDetailModal: React.FC<SchemeDetailModalProps> = ({
  scheme,
  language,
  onClose,
  onSelectRelated,
}) => {
  const copy = t(language);
  const [related, setRelated] = useState<Scheme[]>([]);
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [ttsError, setTtsError] = useState<string | null>(null);

  useEffect(() => {
    setCheckedDocs({});
    setTtsError(null);
    fetchSchemeDetail(scheme.id)
      .then((res) => setRelated(res.related))
      .catch(() => setRelated([]));
    return () => stopSpeech();
  }, [scheme.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const title = language === 'kn' ? scheme.name_kn || scheme.name_en : scheme.name_en;
  const desc = language === 'kn' ? scheme.description_kn || scheme.description_en : scheme.description_en;
  const dept = language === 'kn' ? scheme.department_kn || scheme.department_en : scheme.department_en;
  const benefits = language === 'kn' ? scheme.benefits_kn || scheme.benefits_en : scheme.benefits_en;
  const eligibility =
    language === 'kn'
      ? scheme.eligibility_summary_kn || scheme.eligibility_summary_en
      : scheme.eligibility_summary_en;
  const docs =
    language === 'kn' && scheme.required_documents_kn.length > 0
      ? scheme.required_documents_kn
      : scheme.required_documents_en;
  const steps =
    language === 'kn' && scheme.application_steps_kn.length > 0
      ? scheme.application_steps_kn
      : scheme.application_steps_en;
  const warnings = language === 'kn' ? scheme.warnings_kn || scheme.warnings_en : scheme.warnings_en;

  const missingKannada = language === 'kn' && (!scheme.name_kn || !scheme.description_kn);
  const safeApplicationUrl = getSafeHttpUrl(scheme.official_application_url);
  const safeSourceUrl = getSafeHttpUrl(scheme.official_source_url);

  function readSchemeSummaryAloud() {
    setTtsError(null);
    const text = `${title}. ${benefits}. ${eligibility}`;
    speakText({
      text,
      language,
      onError: (msg) => setTtsError(msg),
    });
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheme-detail-title"
      className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-white border border-[#E5E2DC] rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 lg:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E2DC] pb-4">
          <div className="space-y-1.5">
            <div className="text-xs text-[#57534E] font-medium">
              <span>{scheme.government_level}</span>
              <span aria-hidden="true"> · </span>
              <span>{scheme.category}</span>
              <span aria-hidden="true"> · </span>
              <span>
                {scheme.verification_status === 'verified'
                  ? language === 'kn'
                    ? 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ'
                    : 'Verified'
                  : language === 'kn'
                    ? 'ಪೋರ್ಟಲ್ ದೃಢೀಕರಣ ಅಗತ್ಯ'
                    : 'Partial — Verify Portal Details'}
              </span>
              <span aria-hidden="true"> · </span>
              <span className="font-mono tabular-nums">{scheme.last_verified_date}</span>
            </div>
            <h2 id="scheme-detail-title" className="text-2xl font-semibold text-[#1A1A18]">
              {title}
            </h2>
            <p className="text-sm text-[#57534E]">{dept}</p>
            {missingKannada && <p className="text-xs text-[#B45309]">{copy.englishFallbackNote}</p>}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={readSchemeSummaryAloud}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#F8F7F4] border border-[#D6D3CD] text-[#1A1A18] rounded-lg hover:bg-[#EFECE6] cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>{copy.playSpeech}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close scheme details"
              className="p-2 rounded-lg border border-[#E5E2DC] text-[#57534E] hover:text-[#1A1A18] hover:bg-[#F8F7F4] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {ttsError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-3.5 bg-[#FFFBEB] border border-[#FDE68A] rounded-lg text-xs text-[#92400E]"
          >
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{ttsError}</span>
          </div>
        )}

        {/* Overview & Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#1A1A18]">
              {language === 'kn' ? 'ಯೋಜನೆಯ ವಿವರ' : 'Overview'}
            </h3>
            <p className="text-sm text-[#57534E] leading-relaxed">{desc}</p>
          </div>
          <div className="bg-[#F8F7F4] border border-[#E5E2DC] rounded-lg p-4 space-y-2">
            <h3 className="text-sm font-semibold text-[#1A1A18]">
              {language === 'kn' ? 'ಪ್ರಮುಖ ಪ್ರಯೋಜನಗಳು' : 'Verified Benefits'}
            </h3>
            <p className="text-sm text-[#1A1A18] leading-relaxed">{benefits}</p>
          </div>
        </div>

        {/* Eligibility Summary */}
        <div className="border-t border-[#E5E2DC] pt-5 space-y-2">
          <h3 className="text-sm font-semibold text-[#1A1A18]">
            {language === 'kn' ? 'ಅರ್ಹತಾ ನಿಯಮಗಳು' : 'Eligibility Conditions'}
          </h3>
          <p className="text-sm text-[#57534E] leading-relaxed">{eligibility}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-[#57534E] pt-1 font-mono tabular-nums">
            <span>
              {language === 'kn' ? 'ವಯಸ್ಸು:' : 'Age:'}{' '}
              {scheme.min_age ?? (language === 'kn' ? 'ಕನಿಷ್ಠವಿಲ್ಲ' : 'No min')} –{' '}
              {scheme.max_age ?? (language === 'kn' ? 'ಗರಿಷ್ಠವಿಲ್ಲ' : 'No max')}
            </span>
            <span>
              {language === 'kn' ? 'ಆದಾಯ ಮಿತಿ:' : 'Income Limit:'}{' '}
              {scheme.income_limit
                ? `₹${scheme.income_limit.toLocaleString('en-IN')}/yr`
                : language === 'kn'
                  ? 'ಅಧಿಕೃತ ನಿಯಮಗಳನ್ನು ನೋಡಿ'
                  : 'See official exclusion criteria'}
            </span>
            <span>
              {language === 'kn' ? 'ರಾಜ್ಯಗಳು:' : 'States:'} {scheme.eligible_states.join(', ')}
            </span>
          </div>
          {(scheme.income_note_en || scheme.missing_fields_note) && (
            <p className="text-xs text-[#B45309] mt-1">
              {scheme.missing_fields_note || (language === 'kn' ? scheme.income_note_kn || scheme.income_note_en : scheme.income_note_en)}
            </p>
          )}
        </div>

        {/* Interactive Required Documents Checklist & Step-by-step Instructions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#E5E2DC] pt-5">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#1A1A18]">
              {language === 'kn'
                ? 'ಅಗತ್ಯ ದಾಖಲೆಗಳ ಪಟ್ಟಿ (ಪರಿಶೀಲಿಸಲು ಟಿಕ್ ಮಾಡಿ)'
                : 'Required Documents Checklist'}
            </h3>
            <ul className="space-y-2">
              {docs.map((doc, idx) => {
                const checked = Boolean(checkedDocs[idx]);
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                      className="w-full text-left flex items-start gap-2.5 p-2.5 rounded-lg border border-[#E5E2DC] hover:bg-[#F8F7F4] cursor-pointer"
                    >
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-[#78716C] shrink-0 mt-0.5" />
                      )}
                      <span className={`text-sm ${checked ? 'line-through text-[#78716C]' : 'text-[#1A1A18]'}`}>
                        {doc}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#1A1A18]">
              {language === 'kn' ? 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಹಂತಗಳು' : 'Official Application Steps'}
            </h3>
            <ol className="space-y-2.5">
              {steps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#1A1A18]">
                  <span className="font-mono tabular-nums text-xs font-semibold text-[#1E3A8A] bg-[#F8F7F4] border border-[#E5E2DC] rounded px-2 py-0.5 shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="leading-relaxed text-[#44403C]">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Warnings */}
        {warnings && (
          <div className="flex items-start gap-3 p-4 bg-[#FFFBEB] border border-[#FDE68A] rounded-lg text-sm text-[#92400E]">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>{warnings}</div>
          </div>
        )}

        {/* Official Links & Related Schemes */}
        <div className="border-t border-[#E5E2DC] pt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {safeApplicationUrl ? (
              <a
                href={safeApplicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1E3A8A] text-white text-sm font-medium rounded-lg hover:bg-[#172D6B]"
              >
                <span>{copy.officialPortal}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <span className="text-xs text-[#78716C]">{copy.officialLinkUnavailable}</span>
            )}
            {safeSourceUrl ? (
              <a
                href={safeSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#D6D3CD] text-[#1A1A18] text-sm font-medium rounded-lg hover:bg-[#F8F7F4]"
              >
                <span>{copy.officialSource}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <span className="text-xs text-[#78716C]">{copy.officialLinkUnavailable}</span>
            )}
          </div>

          <p className="text-xs text-[#57534E]">
            {language === 'kn'
              ? 'ಆಧಾರ್ ಸಂಖ್ಯೆ ಅಥವಾ ಬ್ಯಾಂಕ್ ಒಟಿಪಿಗಳನ್ನು ಯಾರಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.'
              : 'Never share Aadhaar OTPs or bank passwords with unofficial agents.'}
          </p>
        </div>

        {/* Related Schemes from Knowledge Graph */}
        {related.length > 0 && (
          <div className="border-t border-[#E5E2DC] pt-5 space-y-3">
            <h3 className="text-sm font-semibold text-[#1A1A18]">
              {language === 'kn' ? 'ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು' : 'Related Schemes'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {related.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectRelated(rel)}
                  className="text-left p-3 rounded-lg border border-[#E5E2DC] hover:border-[#1E3A8A] bg-[#F8F7F4] cursor-pointer"
                >
                  <div className="text-xs text-[#57534E]">{rel.category}</div>
                  <div className="text-sm font-medium text-[#1A1A18] mt-0.5">
                    {language === 'kn' ? rel.name_kn || rel.name_en : rel.name_en}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
