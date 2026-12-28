import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckSquare, ExternalLink, Network, Square } from 'lucide-react';
import { t } from '../i18n/translations.ts';
import { fetchKnowledgeGraph } from '../services/api.ts';
import type { KnowledgeGraphData, Language, Scheme } from '../types/scheme.ts';
import { getSafeHttpUrl } from '../utils/url.ts';

interface GuidanceAndGraphProps {
  schemes: Scheme[];
  language: Language;
  onSelectScheme: (scheme: Scheme) => void;
}

export const GuidanceAndGraph: React.FC<GuidanceAndGraphProps> = ({
  schemes,
  language,
  onSelectScheme,
}) => {
  const copy = t(language);
  const [selectedId, setSelectedId] = useState<number>(schemes[0]?.id || 0);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [graph, setGraph] = useState<KnowledgeGraphData | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<string>('farmer');

  useEffect(() => {
    if (!selectedId && schemes.length > 0) {
      setSelectedId(schemes[0].id);
    }
  }, [schemes, selectedId]);

  useEffect(() => {
    fetchKnowledgeGraph()
      .then(setGraph)
      .catch(() => setGraph(null));
  }, [schemes.length]);

  const activeScheme = schemes.find((s) => s.id === selectedId) || schemes[0];

  const beneficiaryNodes = (graph?.nodes || []).filter((n) => n.type === 'beneficiary');
  const connectedSchemeIds = new Set(
    (graph?.edges || [])
      .filter((e) => e.target === `group:${selectedGroup}`)
      .map((e) => e.source),
  );
  const connectedSchemes = schemes.filter((s) => connectedSchemeIds.has(`scheme:${s.slug}`));

  return (
    <section aria-labelledby="guidance-heading" className="space-y-8">
      <div>
        <h2 id="guidance-heading" className="text-2xl lg:text-3xl font-semibold text-[#1A1A18]">
          {copy.guidanceTitle}
        </h2>
        <p className="text-sm text-[#57534E] mt-1 max-w-3xl">{copy.guidanceSubtitle}</p>
      </div>

      {activeScheme && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Scheme Selector Sidebar */}
          <div className="lg:col-span-4 bg-white border border-[#E5E2DC] rounded-xl p-3 space-y-1 max-h-[540px] overflow-y-auto">
            {schemes.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedId(s.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer ${
                  s.id === activeScheme.id
                    ? 'bg-[#1E3A8A] text-white font-medium'
                    : 'text-[#1A1A18] hover:bg-[#F8F7F4]'
                }`}
              >
                <div className="truncate">{language === 'kn' ? s.name_kn || s.name_en : s.name_en}</div>
                <div
                  className={`text-xs mt-0.5 ${
                    s.id === activeScheme.id ? 'text-white/80' : 'text-[#57534E]'
                  }`}
                >
                  {s.government_level} · {s.category}
                </div>
              </button>
            ))}
          </div>

          {/* Step-by-Step Guidance & Document Checklist */}
          <div className="lg:col-span-8 bg-white border border-[#E5E2DC] rounded-xl p-6 space-y-6">
            <div className="border-b border-[#E5E2DC] pb-4 flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-xs text-[#57534E]">
                  {activeScheme.government_level} ·{' '}
                  {language === 'kn'
                    ? activeScheme.department_kn || activeScheme.department_en
                    : activeScheme.department_en}
                </div>
                <h3 className="text-xl font-semibold text-[#1A1A18] mt-1">
                  {language === 'kn'
                    ? activeScheme.name_kn || activeScheme.name_en
                    : activeScheme.name_en}
                </h3>
              </div>

              {getSafeHttpUrl(activeScheme.official_application_url) ? (
                <a
                  href={getSafeHttpUrl(activeScheme.official_application_url)!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1E3A8A] text-white text-xs font-semibold rounded-lg hover:bg-[#172D6B] whitespace-nowrap shrink-0"
                >
                  <span>{copy.officialPortal}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="text-xs text-[#78716C]">{copy.officialLinkUnavailable}</span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-[#1A1A18]">
                  {language === 'kn' ? 'ಅಗತ್ಯ ದಾಖಲೆಗಳ ಪಟ್ಟಿ' : 'Required Document Checklist'}
                </h4>
                <ul className="space-y-2">
                  {(language === 'kn' && activeScheme.required_documents_kn.length > 0
                    ? activeScheme.required_documents_kn
                    : activeScheme.required_documents_en
                  ).map((doc, idx) => {
                    const key = `${activeScheme.id}:${idx}`;
                    const checked = Boolean(checkedDocs[key]);
                    return (
                      <li key={key}>
                        <button
                          type="button"
                          onClick={() => setCheckedDocs((p) => ({ ...p, [key]: !p[key] }))}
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
                <h4 className="text-sm font-semibold text-[#1A1A18]">
                  {language === 'kn' ? 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಹಂತಗಳು' : 'Step-by-Step Instructions'}
                </h4>
                <ol className="space-y-2.5">
                  {(language === 'kn' && activeScheme.application_steps_kn.length > 0
                    ? activeScheme.application_steps_kn
                    : activeScheme.application_steps_en
                  ).map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#44403C]">
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#1E3A8A] bg-[#F8F7F4] border border-[#E5E2DC] rounded px-2 py-0.5 shrink-0 mt-0.5">
                        0{idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E2DC] flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E]">
              <span>
                {language === 'kn'
                  ? 'ಪರಿಶೀಲಿಸಿದ ಅಧಿಕೃತ ಸೂಚನೆಗಳು — ಆಧಾರ್/ಬ್ಯಾಂಕ್ ಒಟಿಪಿ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.'
                  : 'Verified official guidance — never share Aadhaar numbers, OTPs, or bank passwords.'}
              </span>
              {getSafeHttpUrl(activeScheme.official_source_url) ? (
                <a
                  href={getSafeHttpUrl(activeScheme.official_source_url)!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1E3A8A] font-medium hover:underline inline-flex items-center gap-1"
                >
                  <span>{copy.officialSource}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <span className="text-xs text-[#78716C]">{copy.officialLinkUnavailable}</span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Lightweight Knowledge Graph Explorer (Module H) */}
      {graph && beneficiaryNodes.length > 0 && (
        <div className="bg-white border border-[#E5E2DC] rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E2DC] pb-4">
            <div className="flex items-center gap-2.5">
              <Network className="w-5 h-5 text-[#1E3A8A]" />
              <div>
                <h3 className="text-lg font-semibold text-[#1A1A18]">
                  {language === 'kn'
                    ? 'ಯೋಜನೆ ಸಂಬಂಧ ಜಾಲ (Knowledge Graph)'
                    : 'Scheme Relationship Explorer (Knowledge Graph)'}
                </h3>
                <p className="text-xs text-[#57534E]">
                  {language === 'kn'
                    ? 'ಫಲಾನುಭವಿ ಗುಂಪನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಸಂಬಂಧಿತ ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕ ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.'
                    : 'Select a beneficiary group to inspect connected Central & Karnataka schemes and departments.'}
                </p>
              </div>
            </div>
            <div className="text-xs font-mono tabular-nums text-[#57534E]">
              {graph.nodes.length} nodes · {graph.edges.length} edges
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {beneficiaryNodes.map((node) => {
              const groupKey = node.id.replace('group:', '');
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedGroup(groupKey)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg border capitalize cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedGroup === groupKey
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-[#F8F7F4] text-[#1A1A18] border-[#E5E2DC] hover:bg-[#EFECE6]'
                  }`}
                >
                  {node.label_en}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {connectedSchemes.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelectScheme(s)}
                className="text-left p-4 rounded-lg border border-[#E5E2DC] bg-[#F8F7F4] hover:border-[#1E3A8A] cursor-pointer space-y-1"
              >
                <div className="flex items-center justify-between text-xs text-[#57534E]">
                  <span>{s.government_level}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#1E3A8A]" />
                </div>
                <div className="text-sm font-semibold text-[#1A1A18]">
                  {language === 'kn' ? s.name_kn || s.name_en : s.name_en}
                </div>
                <div className="text-xs text-[#57534E] truncate">
                  {language === 'kn' ? s.department_kn || s.department_en : s.department_en}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
