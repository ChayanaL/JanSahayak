import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Download,
  Edit3,
  ExternalLink,
  Globe,
  Loader2,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  bootstrapAdmin,
  checkMonitorSources,
  createAdminScheme,
  deleteAdminScheme,
  fetchAdminAuthStatus,
  fetchMonitorSources,
  fetchMonitorUpdates,
  importSchemesCsv,
  loginAdmin,
  logoutAdmin,
  registerMonitorSource,
  reviewMonitorUpdate,
  updateAdminScheme,
} from '../services/api.ts';
import type {
  GovernmentLevel,
  Language,
  MonitorCheckResultItem,
  MonitorSource,
  MonitorUpdateCandidate,
  Scheme,
  SchemeCategory,
  SchemeInput,
  VerificationStatus,
} from '../types/scheme.ts';
import { getSafeHttpUrl } from '../utils/url.ts';

interface AdminDashboardProps {
  language: Language;
  schemes: Scheme[];
  onRefreshSchemes: () => Promise<void>;
}

const CATEGORIES: SchemeCategory[] = [
  'Agriculture',
  'Education',
  'Healthcare',
  'Women & Child Welfare',
  'Employment',
  'Financial Assistance',
  'Housing',
  'Social Welfare',
];

const SAMPLE_CSV = `slug,name_en,name_kn,description_en,description_kn,government_level,department_en,department_kn,category,eligibility_summary_en,eligibility_summary_kn,min_age,max_age,income_limit,eligible_states,occupations,target_groups,gender_restriction,required_documents_en,required_documents_kn,benefits_en,benefits_kn,application_steps_en,application_steps_kn,official_application_url,official_source_url,last_verified_date,verification_status,missing_fields_note,keywords
karnataka-vidyasiri-check,Example Format — Karnataka Post-Matric Food & Accommodation Scheme,,Template row showing exact CSV column headers without inventing real claims. Replace with verified department details before importing., ,Karnataka State,Backward Classes Welfare Department,,Education,Verified eligibility criteria from official department notification.,,16,35,100000,Karnataka,student,student,any,Aadhaar Card|Caste and Income Certificate|College Registration,,Verified benefit amount from official notification,,Visit SSP portal|Submit application,,https://ssp.postmatric.karnataka.gov.in/,https://bcwd.karnataka.gov.in/,2026-01-15,needs_review,Template row pending verification,student scholarship`;

const EMPTY_FORM: SchemeInput = {
  name_en: '',
  name_kn: '',
  description_en: '',
  description_kn: '',
  government_level: 'Karnataka State',
  department_en: '',
  department_kn: '',
  category: 'Social Welfare',
  eligibility_summary_en: '',
  eligibility_summary_kn: '',
  min_age: null,
  max_age: null,
  income_limit: null,
  income_note_en: '',
  income_note_kn: '',
  eligible_states: ['Karnataka'],
  occupations: ['any'],
  target_groups: ['general'],
  gender_restriction: 'any',
  required_documents_en: [],
  required_documents_kn: [],
  benefits_en: '',
  benefits_kn: '',
  application_steps_en: [],
  application_steps_kn: [],
  warnings_en: '',
  warnings_kn: '',
  official_application_url: 'https://',
  official_source_url: 'https://',
  last_verified_date: new Date().toISOString().slice(0, 10),
  verification_status: 'needs_review',
  missing_fields_note: '',
  keywords: '',
};

const SOURCE_STATUS_CONFIG: Record<
  string,
  { labelEn: string; labelKn: string; badgeClass: string }
> = {
  changed: {
    labelEn: 'Changed',
    labelKn: 'ಬದಲಾಗಿದೆ',
    badgeClass: 'bg-[#FFFBEB] border-[#FDE68A] text-[#B45309]',
  },
  unchanged: {
    labelEn: 'Unchanged',
    labelKn: 'ಬದಲಾವಣೆ ಇಲ್ಲ',
    badgeClass: 'bg-[#F0FDF4] border-[#BBF7D0] text-[#15803D]',
  },
  error: {
    labelEn: 'Error',
    labelKn: 'ದೋಷ',
    badgeClass: 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]',
  },
  never_checked: {
    labelEn: 'Never Checked',
    labelKn: 'ಪರಿಶೀಲಿಸಿಲ್ಲ',
    badgeClass: 'bg-[#F8F7F4] border-[#D6D3CD] text-[#57534E]',
  },
};

function formatMonitorTimestamp(value: string | null | undefined, emptyLabel = '—'): string {
  if (!value) return emptyLabel;
  const isoValue = value.includes('T') ? value : `${value.replace(' ', 'T')}Z`;
  const parsed = new Date(isoValue);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function isOfficialGovernmentHttpsUrl(rawUrl: string): { valid: boolean; normalized?: string } {
  try {
    const parsed = new URL(rawUrl.trim());
    const host = parsed.hostname.toLowerCase();
    const isGovDomain =
      host === 'gov.in' ||
      host.endsWith('.gov.in') ||
      host === 'nic.in' ||
      host.endsWith('.nic.in');
    if (parsed.protocol !== 'https:' || !isGovDomain) {
      return { valid: false };
    }
    return { valid: true, normalized: parsed.toString() };
  } catch {
    return { valid: false };
  }
}

function summarizeMonitorCheck(
  results: MonitorCheckResultItem[],
  language: Language,
): { type: 'ok' | 'err'; text: string } {
  if (results.length === 0) {
    return {
      type: 'ok',
      text:
        language === 'kn'
          ? 'ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಂಡಿದೆ: ಯಾವುದೇ ಅಧಿಕೃತ ಮೂಲಗಳು ನೋಂದಾಯಿಸಲಾಗಿಲ್ಲ.'
          : 'Check complete: no official sources are registered yet.',
    };
  }
  const changed = results.filter((r) => r.status === 'changed').length;
  const unchanged = results.filter((r) => r.status === 'unchanged').length;
  const errors = results.filter((r) => r.status === 'error');
  const errorDetail = errors
    .map((e) => (e.message ? `${e.source} (${e.message})` : e.source))
    .join('; ');

  if (errors.length === results.length) {
    return {
      type: 'err',
      text:
        language === 'kn'
          ? `ಅಧಿಕೃತ ಮೂಲಗಳ ಪರಿಶೀಲನೆ ವಿಫಲವಾಗಿದೆ: ${errorDetail}`
          : `Failed to check official sources: ${errorDetail}`,
    };
  }
  if (errors.length > 0) {
    return {
      type: 'err',
      text:
        language === 'kn'
          ? `${results.length} ಮೂಲಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ (${changed} ಬದಲಾಗಿದೆ, ${unchanged} ಬದಲಾಗಿಲ್ಲ). ವಿಫಲಗೊಂಡವು: ${errorDetail}`
          : `Checked ${results.length} source(s) (${changed} changed, ${unchanged} unchanged). Failed: ${errorDetail}`,
    };
  }
  return {
    type: 'ok',
    text:
      language === 'kn'
        ? `${results.length} ಅಧಿಕೃತ ಮೂಲಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ: ${changed} ಬದಲಾಗಿದೆ, ${unchanged} ಬದಲಾಗಿಲ್ಲ.`
        : `Checked ${results.length} official source(s): ${changed} changed, ${unchanged} unchanged.`,
  };
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  language,
  schemes,
  onRefreshSchemes,
}) => {
  // Keep admin bearer token strictly in React memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<{
    configured: boolean;
    needs_bootstrap: boolean;
    env_override: boolean;
  } | null>(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [filterMissing, setFilterMissing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<SchemeInput>(EMPTY_FORM);
  const [docsEnText, setDocsEnText] = useState('');
  const [docsKnText, setDocsKnText] = useState('');
  const [stepsEnText, setStepsEnText] = useState('');
  const [stepsKnText, setStepsKnText] = useState('');
  const [formMsg, setFormMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [csvText, setCsvText] = useState('');
  const [csvResult, setCsvResult] = useState<{
    imported_count: number;
    skipped_count: number;
    errors: Array<{ row: number; message: string }>;
  } | null>(null);

  const [monitorSources, setMonitorSources] = useState<MonitorSource[]>([]);
  const [monitorUpdates, setMonitorUpdates] = useState<MonitorUpdateCandidate[]>([]);
  const [monitorLoading, setMonitorLoading] = useState(false);
  const [monitorChecking, setMonitorChecking] = useState(false);
  const [monitorRegistering, setMonitorRegistering] = useState(false);
  const [newSourceName, setNewSourceName] = useState('');
  const [newSourceUrl, setNewSourceUrl] = useState('');
  const [reviewingUpdateId, setReviewingUpdateId] = useState<number | null>(null);
  const [monitorMsg, setMonitorMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    fetchAdminAuthStatus()
      .then(setAuthStatus)
      .catch(() => setAuthStatus({ configured: true, needs_bootstrap: false, env_override: false }));
  }, []);

  const loadMonitorData = useCallback(
    async (authToken: string, options?: { silent?: boolean }) => {
      if (!options?.silent) {
        setMonitorLoading(true);
      }
      try {
        const [sourcesRes, updatesRes] = await Promise.all([
          fetchMonitorSources(authToken),
          fetchMonitorUpdates(authToken),
        ]);
        setMonitorSources(sourcesRes.sources);
        setMonitorUpdates(updatesRes.updates);
      } catch (err) {
        setMonitorMsg({
          type: 'err',
          text: err instanceof Error ? err.message : 'Unable to load monitor data.',
        });
      } finally {
        if (!options?.silent) {
          setMonitorLoading(false);
        }
      }
    },
    [],
  );

  useEffect(() => {
    if (!token) return;
    void loadMonitorData(token);
  }, [token, loadMonitorData]);

  async function handleAuthSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);
    setAuthBusy(true);
    try {
      if (authStatus?.needs_bootstrap) {
        if (password.length < 8) {
          throw new Error('Choose a password with at least 8 characters.');
        }
        if (password !== confirmPassword) {
          throw new Error('Passwords do not match.');
        }
        const res = await bootstrapAdmin(password);
        setToken(res.token);
        setAuthStatus({ configured: true, needs_bootstrap: false, env_override: false });
      } else {
        const res = await loginAdmin(password);
        setToken(res.token);
      }
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleLogout() {
    if (token) {
      await logoutAdmin(token).catch(() => {});
    }
    setToken(null);
    setMonitorSources([]);
    setMonitorUpdates([]);
    setMonitorMsg(null);
    setMonitorLoading(false);
    setMonitorChecking(false);
    setMonitorRegistering(false);
    setNewSourceName('');
    setNewSourceUrl('');
    setReviewingUpdateId(null);
  }

  async function handleRegisterMonitorSource(e: React.FormEvent) {
    e.preventDefault();
    if (!token || monitorRegistering) return;
    setMonitorMsg(null);

    const trimmedName = newSourceName.trim();
    if (!trimmedName) {
      setMonitorMsg({
        type: 'err',
        text:
          language === 'kn'
            ? 'ದಯವಿಟ್ಟು ಅಧಿಕೃತ ಮೂಲದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.'
            : 'Please enter a source name.',
      });
      return;
    }

    const urlCheck = isOfficialGovernmentHttpsUrl(newSourceUrl);
    if (!urlCheck.valid || !urlCheck.normalized) {
      setMonitorMsg({
        type: 'err',
        text:
          language === 'kn'
            ? 'ಕೇವಲ ಮಾನ್ಯವಾದ HTTPS ಸರ್ಕಾರಿ ಡೊಮೇನ್‌ಗಳಿಗೆ (.gov.in ಅಥವಾ .nic.in) ಮಾತ್ರ ಅನುಮತಿ ಇದೆ.'
            : 'Only official HTTPS government domains (.gov.in or .nic.in) are allowed.',
      });
      return;
    }

    const alreadyRegistered = monitorSources.some((src) => {
      try {
        return new URL(src.source_url).toString() === urlCheck.normalized;
      } catch {
        return src.source_url.trim() === urlCheck.normalized;
      }
    });
    if (alreadyRegistered) {
      setMonitorMsg({
        type: 'err',
        text:
          language === 'kn'
            ? 'ಈ ಅಧಿಕೃತ ಮೂಲ URL ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಲ್ಪಟ್ಟಿದೆ.'
            : 'This official source URL is already registered.',
      });
      return;
    }

    setMonitorRegistering(true);
    try {
      await registerMonitorSource(token, {
        source_name: trimmedName,
        source_url: urlCheck.normalized,
      });
      setNewSourceName('');
      setNewSourceUrl('');
      await loadMonitorData(token, { silent: true });
      setMonitorMsg({
        type: 'ok',
        text:
          language === 'kn'
            ? `ಅಧಿಕೃತ ಮೂಲ "${trimmedName}" ಅನ್ನು ಯಶಸ್ವಿಯಾಗಿ ನೋಂದಾಯಿಸಲಾಗಿದೆ.`
            : `Official source "${trimmedName}" registered successfully.`,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to register official source.';
      const friendlyMessage = message.includes('UNIQUE constraint failed')
        ? language === 'kn'
          ? 'ಈ ಅಧಿಕೃತ ಮೂಲ URL ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಲ್ಪಟ್ಟಿದೆ.'
          : 'This official source URL is already registered.'
        : message;
      setMonitorMsg({ type: 'err', text: friendlyMessage });
    } finally {
      setMonitorRegistering(false);
    }
  }

  async function handleCheckMonitorUpdates() {
    if (!token || monitorChecking) return;
    setMonitorChecking(true);
    setMonitorMsg(null);
    try {
      const res = await checkMonitorSources(token);
      const results = res.results;
      setMonitorMsg(summarizeMonitorCheck(results, language));
      await loadMonitorData(token, { silent: true });
    } catch (err) {
      setMonitorMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to check official sources.',
      });
    } finally {
      setMonitorChecking(false);
    }
  }

  async function handleReviewMonitorCandidate(id: number, status: 'reviewed' | 'dismissed') {
    if (!token || reviewingUpdateId !== null) return;
    setReviewingUpdateId(id);
    setMonitorMsg(null);
    try {
      await reviewMonitorUpdate(token, id, status);
      await loadMonitorData(token, { silent: true });
      setMonitorMsg({
        type: 'ok',
        text:
          status === 'reviewed'
            ? language === 'kn'
              ? 'ನವೀಕರಣವನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ.'
              : 'Update candidate marked as reviewed.'
            : language === 'kn'
              ? 'ನವೀಕರಣವನ್ನು ತಿರಸ್ಕರಿಸಲಾಗಿದೆ.'
              : 'Update candidate dismissed.',
      });
    } catch (err) {
      setMonitorMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to update review status.',
      });
    } finally {
      setReviewingUpdateId(null);
    }
  }

  function openNewForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setDocsEnText('');
    setDocsKnText('');
    setStepsEnText('');
    setStepsKnText('');
    setFormMsg(null);
    setShowForm(true);
  }

  function openEditForm(s: Scheme) {
    setEditingId(s.id);
    setForm({
      slug: s.slug,
      name_en: s.name_en,
      name_kn: s.name_kn || '',
      description_en: s.description_en,
      description_kn: s.description_kn || '',
      government_level: s.government_level,
      department_en: s.department_en,
      department_kn: s.department_kn || '',
      category: s.category,
      eligibility_summary_en: s.eligibility_summary_en,
      eligibility_summary_kn: s.eligibility_summary_kn || '',
      min_age: s.min_age,
      max_age: s.max_age,
      income_limit: s.income_limit,
      income_note_en: s.income_note_en || '',
      income_note_kn: s.income_note_kn || '',
      eligible_states: s.eligible_states,
      occupations: s.occupations,
      target_groups: s.target_groups,
      gender_restriction: s.gender_restriction,
      required_documents_en: s.required_documents_en,
      required_documents_kn: s.required_documents_kn,
      benefits_en: s.benefits_en,
      benefits_kn: s.benefits_kn || '',
      application_steps_en: s.application_steps_en,
      application_steps_kn: s.application_steps_kn,
      warnings_en: s.warnings_en || '',
      warnings_kn: s.warnings_kn || '',
      official_application_url: s.official_application_url,
      official_source_url: s.official_source_url,
      last_verified_date: s.last_verified_date,
      verification_status: s.verification_status,
      missing_fields_note: s.missing_fields_note || '',
      keywords: s.keywords,
    });
    setDocsEnText(s.required_documents_en.join('\n'));
    setDocsKnText(s.required_documents_kn.join('\n'));
    setStepsEnText(s.application_steps_en.join('\n'));
    setStepsKnText(s.application_steps_kn.join('\n'));
    setFormMsg(null);
    setShowForm(true);
  }

  async function handleSaveScheme(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setFormMsg(null);

    const payload: SchemeInput = {
      ...form,
      required_documents_en: docsEnText
        .split('\n')
        .map((x) => x.trim())
        .filter(Boolean),
      required_documents_kn: docsKnText
        .split('\n')
        .map((x) => x.trim())
        .filter(Boolean),
      application_steps_en: stepsEnText
        .split('\n')
        .map((x) => x.trim())
        .filter(Boolean),
      application_steps_kn: stepsKnText
        .split('\n')
        .map((x) => x.trim())
        .filter(Boolean),
      eligible_states:
        form.government_level === 'Central' ? ['All India', 'Karnataka'] : ['Karnataka'],
    };

    try {
      if (editingId !== null) {
        await updateAdminScheme(token, editingId, payload);
        setFormMsg({ type: 'ok', text: 'Scheme record updated.' });
      } else {
        await createAdminScheme(token, payload);
        setFormMsg({ type: 'ok', text: 'New scheme record saved.' });
      }
      await onRefreshSchemes();
      setShowForm(false);
    } catch (err) {
      setFormMsg({ type: 'err', text: err instanceof Error ? err.message : 'Save failed.' });
    }
  }

  async function handleDelete(id: number) {
    if (!token) return;
    try {
      await deleteAdminScheme(token, id);
      setConfirmDeleteId(null);
      await onRefreshSchemes();
    } catch (err) {
      setFormMsg({ type: 'err', text: err instanceof Error ? err.message : 'Delete failed.' });
    }
  }

  async function handleCsvImport(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !csvText.trim()) return;
    setCsvResult(null);
    try {
      const res = await importSchemesCsv(token, csvText);
      setCsvResult(res);
      if (res.imported_count > 0) {
        await onRefreshSchemes();
      }
    } catch (err) {
      setCsvResult({
        imported_count: 0,
        skipped_count: 0,
        errors: [{ row: 0, message: err instanceof Error ? err.message : 'Import failed.' }],
      });
    }
  }

  function downloadSampleCsv() {
    const blob = new Blob([SAMPLE_CSV], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jansahayak_scheme_template.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  const missingOrPartial = schemes.filter(
    (s) =>
      s.verification_status !== 'verified' ||
      !s.name_kn ||
      !s.description_kn ||
      Boolean(s.missing_fields_note),
  );
  const displayedSchemes = filterMissing ? missingOrPartial : schemes;

  if (!token) {
    return (
      <section className="max-w-md mx-auto bg-white border border-[#E5E2DC] rounded-xl p-6 lg:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-[#F8F7F4] border border-[#E5E2DC]">
            <Lock className="w-5 h-5 text-[#1E3A8A]" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#1A1A18]">
              {authStatus?.needs_bootstrap
                ? 'First-Run Admin Setup'
                : language === 'kn'
                  ? 'ನಿರ್ವಾಹಕ ಲಾಗಿನ್'
                  : 'Administrator Sign In'}
            </h2>
            <p className="text-xs text-[#57534E]">
              {authStatus?.needs_bootstrap
                ? 'Set an administrator password to secure scheme management routes.'
                : 'Sign in to add, edit, verify, or import government schemes.'}
            </p>
          </div>
        </div>

        <form onSubmit={handleAuthSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-password" className="block text-xs font-semibold text-[#1A1A18] mb-1.5">
              {authStatus?.needs_bootstrap ? 'Create Admin Password (min 8 chars)' : 'Admin Password'}
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 bg-[#F8F7F4] border border-[#D6D3CD] rounded-lg text-sm"
            />
          </div>

          {authStatus?.needs_bootstrap && (
            <div>
              <label htmlFor="admin-password-confirm" className="block text-xs font-semibold text-[#1A1A18] mb-1.5">
                Confirm Admin Password
              </label>
              <input
                id="admin-password-confirm"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 bg-[#F8F7F4] border border-[#D6D3CD] rounded-lg text-sm"
              />
            </div>
          )}

          {authError && (
            <div role="alert" className="p-3 bg-[#FEF2F2] border border-[#FECACA] rounded-lg text-xs text-[#991B1B]">
              {authError}
            </div>
          )}

          <button
            type="submit"
            disabled={authBusy}
            className="w-full min-h-[44px] bg-[#1E3A8A] text-white text-sm font-semibold rounded-lg hover:bg-[#172D6B] cursor-pointer disabled:opacity-50"
          >
            {authBusy
              ? 'Verifying...'
              : authStatus?.needs_bootstrap
                ? 'Claim Admin Password & Enter'
                : 'Sign In'}
          </button>
        </form>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-[#1A1A18]">
            {language === 'kn' ? 'ನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' : 'Scheme Administration Console'}
          </h2>
          <p className="text-sm text-[#57534E]">
            Manage verified Central & Karnataka scheme records, Kannada fields, and CSV imports.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={openNewForm}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1E3A8A] text-white text-xs font-semibold rounded-lg hover:bg-[#172D6B] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Scheme</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#D6D3CD] text-[#1A1A18] text-xs font-medium rounded-lg hover:bg-[#F8F7F4] cursor-pointer whitespace-nowrap shrink-0"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Verification Health Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E5E2DC] rounded-xl p-4">
          <div className="text-xs text-[#57534E]">Total Records</div>
          <div className="text-2xl font-semibold font-mono tabular-nums text-[#1A1A18] mt-1">
            {schemes.length}
          </div>
        </div>
        <div className="bg-white border border-[#E5E2DC] rounded-xl p-4">
          <div className="text-xs text-[#57534E]">Fully Verified</div>
          <div className="text-2xl font-semibold font-mono tabular-nums text-[#15803D] mt-1">
            {schemes.filter((s) => s.verification_status === 'verified').length}
          </div>
        </div>
        <div className="bg-white border border-[#E5E2DC] rounded-xl p-4">
          <div className="text-xs text-[#57534E]">Partial / Needs Review</div>
          <div className="text-2xl font-semibold font-mono tabular-nums text-[#B45309] mt-1">
            {schemes.filter((s) => s.verification_status !== 'verified').length}
          </div>
        </div>
        <div className="bg-white border border-[#E5E2DC] rounded-xl p-4">
          <div className="text-xs text-[#57534E]">Missing Kannada Fields</div>
          <div className="text-2xl font-semibold font-mono tabular-nums text-[#1A1A18] mt-1">
            {schemes.filter((s) => !s.name_kn || !s.description_kn).length}
          </div>
        </div>
      </div>

      {formMsg && (
        <div
          className={`flex items-center gap-2 p-3.5 rounded-lg border text-sm ${
            formMsg.type === 'ok'
              ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#166534]'
              : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
          }`}
        >
          {formMsg.type === 'ok' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          <span>{formMsg.text}</span>
        </div>
      )}

      {/* Add / Edit Form */}
      {showForm && (
        <form onSubmit={handleSaveScheme} className="bg-white border border-[#E5E2DC] rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-3">
            <h3 className="text-lg font-semibold text-[#1A1A18]">
              {editingId !== null ? 'Edit Scheme Record' : 'Add Verified Scheme'}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs text-[#57534E] hover:text-[#1A1A18] cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <label className="block text-xs font-semibold mb-1">English Name *</label>
              <input
                required
                value={form.name_en}
                onChange={(e) => setForm({ ...form, name_en: e.target.value })}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Kannada Name (ಕನ್ನಡ ಹೆಸರು)</label>
              <input
                value={form.name_kn || ''}
                onChange={(e) => setForm({ ...form, name_kn: e.target.value })}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Government Level *</label>
              <select
                value={form.government_level}
                onChange={(e) =>
                  setForm({ ...form, government_level: e.target.value as GovernmentLevel })
                }
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              >
                <option value="Karnataka State">Karnataka State</option>
                <option value="Central">Central</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Category *</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as SchemeCategory })}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Department (English) *</label>
              <input
                required
                value={form.department_en}
                onChange={(e) => setForm({ ...form, department_en: e.target.value })}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Department (Kannada)</label>
              <input
                value={form.department_kn || ''}
                onChange={(e) => setForm({ ...form, department_kn: e.target.value })}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Description (English) *</label>
              <textarea
                required
                rows={3}
                value={form.description_en}
                onChange={(e) => setForm({ ...form, description_en: e.target.value })}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Description (Kannada)</label>
              <textarea
                rows={3}
                value={form.description_kn || ''}
                onChange={(e) => setForm({ ...form, description_kn: e.target.value })}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Benefits (English) *</label>
              <textarea
                required
                rows={2}
                value={form.benefits_en}
                onChange={(e) => setForm({ ...form, benefits_en: e.target.value })}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Benefits (Kannada)</label>
              <textarea
                rows={2}
                value={form.benefits_kn || ''}
                onChange={(e) => setForm({ ...form, benefits_kn: e.target.value })}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Eligibility Summary (English) *</label>
              <textarea
                required
                rows={2}
                value={form.eligibility_summary_en}
                onChange={(e) => setForm({ ...form, eligibility_summary_en: e.target.value })}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Eligibility Summary (Kannada)</label>
              <textarea
                rows={2}
                value={form.eligibility_summary_kn || ''}
                onChange={(e) => setForm({ ...form, eligibility_summary_kn: e.target.value })}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Required Documents (EN, one per line)</label>
              <textarea
                rows={3}
                value={docsEnText}
                onChange={(e) => setDocsEnText(e.target.value)}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Required Documents (KN, one per line)</label>
              <textarea
                rows={3}
                value={docsKnText}
                onChange={(e) => setDocsKnText(e.target.value)}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Application Steps (EN, one per line)</label>
              <textarea
                rows={3}
                value={stepsEnText}
                onChange={(e) => setStepsEnText(e.target.value)}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Application Steps (KN, one per line)</label>
              <textarea
                rows={3}
                value={stepsKnText}
                onChange={(e) => setStepsKnText(e.target.value)}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Official Application URL *</label>
              <input
                required
                type="url"
                value={form.official_application_url}
                onChange={(e) => setForm({ ...form, official_application_url: e.target.value })}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Official Source URL *</label>
              <input
                required
                type="url"
                value={form.official_source_url}
                onChange={(e) => setForm({ ...form, official_source_url: e.target.value })}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Verification Status</label>
              <select
                value={form.verification_status}
                onChange={(e) =>
                  setForm({ ...form, verification_status: e.target.value as VerificationStatus })
                }
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              >
                <option value="verified">verified</option>
                <option value="partial">partial</option>
                <option value="needs_review">needs_review</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Missing / Unverified Fields Note</label>
              <input
                value={form.missing_fields_note || ''}
                onChange={(e) => setForm({ ...form, missing_fields_note: e.target.value })}
                className="w-full px-3 py-2 border border-[#D6D3CD] rounded-lg bg-[#F8F7F4]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-xs font-medium border border-[#D6D3CD] rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold bg-[#1E3A8A] text-white rounded-lg hover:bg-[#172D6B] cursor-pointer"
            >
              {editingId !== null ? 'Save Changes' : 'Create Scheme'}
            </button>
          </div>
        </form>
      )}

      {/* Scheme Update Monitor */}
      <div className="bg-white border border-[#E5E2DC] rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E2DC] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#1E3A8A]" />
              <h3 className="text-base font-semibold text-[#1A1A18]">
                {language === 'kn'
                  ? 'ಯೋಜನೆ ನವೀಕರಣ ಮೇಲ್ವಿಚಾರಣೆ (Scheme Update Monitor)'
                  : 'Scheme Update Monitor'}
              </h3>
            </div>
            <p className="text-xs text-[#57534E]">
              {language === 'kn'
                ? 'ನೋಂದಾಯಿತ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಮೂಲಗಳಲ್ಲಿ ಬದಲಾವಣೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಬಾಕಿ ಇರುವ ನವೀಕರಣಗಳನ್ನು ವಿಮರ್ಶಿಸಿ.'
                : 'Check registered official government sources for updates and review pending update candidates.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => token && void loadMonitorData(token)}
              disabled={monitorLoading || monitorChecking || monitorRegistering}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-[#D6D3CD] text-[#1A1A18] text-xs font-medium rounded-lg hover:bg-[#F8F7F4] cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${monitorLoading ? 'animate-spin' : ''}`} />
              <span>{language === 'kn' ? 'ರಿಫ್ರೆಶ್' : 'Refresh'}</span>
            </button>

            <button
              type="button"
              onClick={() => void handleCheckMonitorUpdates()}
              disabled={monitorChecking || monitorLoading || monitorRegistering}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1E3A8A] text-white text-xs font-semibold rounded-lg hover:bg-[#172D6B] cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              {monitorChecking ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5" />
              )}
              <span>
                {monitorChecking
                  ? language === 'kn'
                    ? 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...'
                    : 'Checking for Updates...'
                  : language === 'kn'
                    ? 'ನವೀಕರಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ'
                    : 'Check for Updates'}
              </span>
            </button>
          </div>
        </div>

        {monitorMsg && (
          <div
            role={monitorMsg.type === 'err' ? 'alert' : 'status'}
            className={`flex items-center gap-2 p-3.5 rounded-lg border text-xs ${
              monitorMsg.type === 'ok'
                ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#166534]'
                : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
            }`}
          >
            {monitorMsg.type === 'ok' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{monitorMsg.text}</span>
          </div>
        )}

        {monitorLoading ? (
          <div className="flex items-center gap-2 py-6 text-xs text-[#57534E]">
            <Loader2 className="w-4 h-4 animate-spin text-[#1E3A8A]" />
            <span>
              {language === 'kn'
                ? 'ಅಧಿಕೃತ ಮೂಲಗಳು ಮತ್ತು ನವೀಕರಣಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...'
                : 'Loading registered sources and pending updates...'}
            </span>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Register Official Source Form */}
            <form
              onSubmit={(e) => void handleRegisterMonitorSource(e)}
              className="p-4 bg-[#F8F7F4]/70 border border-[#E5E2DC] rounded-lg space-y-3"
            >
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-[#1A1A18]">
                  {language === 'kn'
                    ? 'ಅಧಿಕೃತ ಮೂಲವನ್ನು ನೋಂದಾಯಿಸಿ (Register Official Source)'
                    : 'Register Official Source'}
                </h4>
                <p className="text-[11px] text-[#57534E] mt-0.5">
                  {language === 'kn'
                    ? 'ಕೇವಲ ಅಧಿಕೃತ HTTPS ಸರ್ಕಾರಿ ಜಾಲತಾಣಗಳಿಗೆ (.gov.in ಅಥವಾ .nic.in) ಮಾತ್ರ ಅನುಮತಿ ಇದೆ.'
                    : 'Only official HTTPS government URLs (.gov.in or .nic.in) are accepted.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                <div className="md:col-span-5">
                  <label
                    htmlFor="monitor-source-name"
                    className="block text-xs font-semibold text-[#1A1A18] mb-1"
                  >
                    {language === 'kn' ? 'ಮೂಲದ ಹೆಸರು *' : 'Source Name *'}
                  </label>
                  <input
                    id="monitor-source-name"
                    type="text"
                    required
                    value={newSourceName}
                    onChange={(e) => setNewSourceName(e.target.value)}
                    placeholder={
                      language === 'kn'
                        ? 'ಉದಾ: Press Information Bureau (PIB)'
                        : 'e.g., Press Information Bureau (PIB)'
                    }
                    className="w-full min-h-[38px] px-3 py-1.5 bg-white border border-[#D6D3CD] rounded-lg text-xs"
                  />
                </div>

                <div className="md:col-span-5">
                  <label
                    htmlFor="monitor-source-url"
                    className="block text-xs font-semibold text-[#1A1A18] mb-1"
                  >
                    {language === 'kn' ? 'ಅಧಿಕೃತ HTTPS URL *' : 'Official HTTPS URL *'}
                  </label>
                  <input
                    id="monitor-source-url"
                    type="url"
                    required
                    value={newSourceUrl}
                    onChange={(e) => setNewSourceUrl(e.target.value)}
                    placeholder="https://pib.gov.in/"
                    className="w-full min-h-[38px] px-3 py-1.5 bg-white border border-[#D6D3CD] rounded-lg text-xs font-mono"
                  />
                </div>

                <div className="md:col-span-2">
                  <button
                    type="submit"
                    disabled={monitorRegistering || monitorChecking}
                    className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#1A1A18] text-white text-xs font-semibold rounded-lg hover:bg-[#33332F] disabled:opacity-50 cursor-pointer whitespace-nowrap"
                  >
                    {monitorRegistering ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {monitorRegistering
                        ? language === 'kn'
                          ? 'ನೋಂದಾಯಿಸಲಾಗುತ್ತಿದೆ...'
                          : 'Registering...'
                        : language === 'kn'
                          ? 'ನೋಂದಾಯಿಸಿ'
                          : 'Register Source'}
                    </span>
                  </button>
                </div>
              </div>
            </form>

            {/* Registered Official Sources */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-[#57534E]">
                  {language === 'kn' ? 'ನೋಂದಾಯಿತ ಅಧಿಕೃತ ಮೂಲಗಳು' : 'Registered Official Sources'}
                </h4>
                <span className="text-xs font-mono tabular-nums text-[#57534E]">
                  {monitorSources.length}
                </span>
              </div>

              {monitorSources.length === 0 ? (
                <div className="p-4 bg-[#F8F7F4] border border-[#E5E2DC] rounded-lg text-xs text-[#57534E]">
                  {language === 'kn'
                    ? 'ಇನ್ನೂ ಯಾವುದೇ ಅಧಿಕೃತ ಮೂಲಗಳನ್ನು ನೋಂದಾಯಿಸಲಾಗಿಲ್ಲ.'
                    : 'No official sources registered.'}
                </div>
              ) : (
                <div className="border border-[#E5E2DC] rounded-lg overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F8F7F4] border-b border-[#E5E2DC] text-[#57534E]">
                      <tr>
                        <th className="px-4 py-2.5 font-semibold">
                          {language === 'kn' ? 'ಮೂಲದ ಹೆಸರು' : 'Source'}
                        </th>
                        <th className="px-4 py-2.5 font-semibold">
                          {language === 'kn' ? 'ಸ್ಥಿತಿ' : 'Status'}
                        </th>
                        <th className="px-4 py-2.5 font-semibold">
                          {language === 'kn' ? 'ಕೊನೆಯ ಪರಿಶೀಲನೆ' : 'Last Checked'}
                        </th>
                        <th className="px-4 py-2.5 font-semibold">
                          {language === 'kn' ? 'ಕೊನೆಯ ಬದಲಾವಣೆ' : 'Last Changed'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1EFEA]">
                      {monitorSources.map((src) => {
                        const statusCfg =
                          SOURCE_STATUS_CONFIG[src.last_status] ??
                          SOURCE_STATUS_CONFIG.never_checked;
                        const safeSourceUrl = getSafeHttpUrl(src.source_url);
                        return (
                          <tr key={src.id} className="hover:bg-[#F8F7F4]/60">
                            <td className="px-4 py-2.5">
                              <div className="font-medium text-[#1A1A18]">{src.source_name}</div>
                              {safeSourceUrl ? (
                                <a
                                  href={safeSourceUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[11px] text-[#1E3A8A] hover:underline break-all mt-0.5"
                                >
                                  <span>{safeSourceUrl}</span>
                                  <ExternalLink className="w-3 h-3 shrink-0" />
                                </a>
                              ) : (
                                <span className="text-[11px] text-[#57534E] break-all">
                                  {src.source_url}
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-2.5 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-medium ${statusCfg.badgeClass}`}
                              >
                                {language === 'kn' ? statusCfg.labelKn : statusCfg.labelEn}
                              </span>
                            </td>
                            <td className="px-4 py-2.5 font-mono tabular-nums text-[#57534E] whitespace-nowrap">
                              {formatMonitorTimestamp(
                                src.last_checked_at,
                                language === 'kn' ? 'ಇಲ್ಲ' : 'Never',
                              )}
                            </td>
                            <td className="px-4 py-2.5 font-mono tabular-nums text-[#57534E] whitespace-nowrap">
                              {formatMonitorTimestamp(src.last_changed_at)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Pending Update Candidates */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-[#57534E]">
                  {language === 'kn' ? 'ಬಾಕಿ ಇರುವ ನವೀಕರಣ ಅಭ್ಯರ್ಥಿಗಳು' : 'Pending Update Candidates'}
                </h4>
                <span className="text-xs font-mono tabular-nums text-[#57534E]">
                  {monitorUpdates.length}
                </span>
              </div>

              {monitorUpdates.length === 0 ? (
                <div className="p-4 bg-[#F8F7F4] border border-[#E5E2DC] rounded-lg text-xs text-[#57534E]">
                  {language === 'kn'
                    ? 'ವಿಮರ್ಶೆಗೆ ಬಾಕಿ ಇರುವ ನವೀಕರಣಗಳಿಲ್ಲ.'
                    : 'No pending update candidates to review.'}
                </div>
              ) : (
                <div className="space-y-3">
                  {monitorUpdates.map((candidate) => {
                    const safeUrl = getSafeHttpUrl(candidate.source_url);
                    const isBusy = reviewingUpdateId === candidate.id;
                    return (
                      <div
                        key={candidate.id}
                        className="p-4 bg-[#F8F7F4]/70 border border-[#E5E2DC] rounded-lg space-y-2.5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white border border-[#D6D3CD] text-[11px] font-medium text-[#1A1A18]">
                                {candidate.source_name}
                              </span>
                              <span className="text-[11px] font-mono tabular-nums text-[#57534E]">
                                {formatMonitorTimestamp(candidate.detected_at)}
                              </span>
                            </div>
                            <h5 className="text-sm font-semibold text-[#1A1A18]">
                              {candidate.source_title}
                            </h5>
                            {safeUrl && (
                              <a
                                href={safeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-[#1E3A8A] hover:underline break-all"
                              >
                                <span>{safeUrl}</span>
                                <ExternalLink className="w-3 h-3 shrink-0" />
                              </a>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              disabled={isBusy || monitorChecking}
                              onClick={() => void handleReviewMonitorCandidate(candidate.id, 'reviewed')}
                              className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#F0FDF4] border border-[#BBF7D0] text-[#15803D] text-xs font-semibold rounded-lg hover:bg-[#DCFCE7] cursor-pointer disabled:opacity-50 whitespace-nowrap"
                            >
                              {isBusy ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : (
                                <Check className="w-3.5 h-3.5" />
                              )}
                              <span>
                                {language === 'kn' ? 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ' : 'Mark Reviewed'}
                              </span>
                            </button>
                            <button
                              type="button"
                              disabled={isBusy || monitorChecking}
                              onClick={() => void handleReviewMonitorCandidate(candidate.id, 'dismissed')}
                              className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-[#D6D3CD] text-[#991B1B] text-xs font-semibold rounded-lg hover:bg-[#FEF2F2] hover:border-[#FECACA] cursor-pointer disabled:opacity-50 whitespace-nowrap"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>{language === 'kn' ? 'ತಿರಸ್ಕರಿಸಿ' : 'Dismiss'}</span>
                            </button>
                          </div>
                        </div>

                        {candidate.summary && (
                          <p className="text-xs text-[#57534E] leading-relaxed line-clamp-3">
                            {candidate.summary}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Scheme Records Table */}
      <div className="bg-white border border-[#E5E2DC] rounded-xl overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[#E5E2DC]">
          <h3 className="text-base font-semibold text-[#1A1A18]">Scheme Records</h3>
          <label className="inline-flex items-center gap-2 text-xs text-[#1A1A18] cursor-pointer">
            <input
              type="checkbox"
              checked={filterMissing}
              onChange={(e) => setFilterMissing(e.target.checked)}
              className="w-4 h-4 accent-[#1E3A8A]"
            />
            <span>Show only partial / unverified / missing Kannada fields ({missingOrPartial.length})</span>
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8F7F4] border-b border-[#E5E2DC] text-[#57534E]">
              <tr>
                <th className="px-4 py-3 font-semibold">Scheme Name</th>
                <th className="px-4 py-3 font-semibold">Level / Category</th>
                <th className="px-4 py-3 font-semibold">Kannada</th>
                <th className="px-4 py-3 font-semibold">Verification</th>
                <th className="px-4 py-3 font-semibold">Verified Date</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1EFEA]">
              {displayedSchemes.map((s) => (
                <tr key={s.id} className="hover:bg-[#F8F7F4]/60">
                  <td className="px-4 py-3 font-medium text-[#1A1A18]">
                    <div>{s.name_en}</div>
                    {s.missing_fields_note && (
                      <div className="text-[11px] text-[#B45309] mt-0.5">{s.missing_fields_note}</div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-[#57534E]">
                    {s.government_level} · {s.category}
                  </td>
                  <td className="px-4 py-3">
                    {s.name_kn && s.description_kn ? (
                      <span className="text-[#15803D] font-medium">Available</span>
                    ) : (
                      <span className="text-[#B45309] font-medium">Missing</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        s.verification_status === 'verified'
                          ? 'text-[#15803D] font-medium'
                          : 'text-[#B45309] font-medium'
                      }
                    >
                      {s.verification_status}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono tabular-nums text-[#57534E]">
                    {s.last_verified_date}
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    {confirmDeleteId === s.id ? (
                      <span className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleDelete(s.id)}
                          className="text-[#991B1B] font-semibold hover:underline cursor-pointer"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="text-[#57534E] hover:underline cursor-pointer"
                        >
                          Cancel
                        </button>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openEditForm(s)}
                          className="inline-flex items-center gap-1 text-[#1E3A8A] hover:underline cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(s.id)}
                          className="inline-flex items-center gap-1 text-[#991B1B] hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CSV Import Panel */}
      <div className="bg-white border border-[#E5E2DC] rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-[#1A1A18]">CSV Scheme Import</h3>
            <p className="text-xs text-[#57534E]">
              Bulk-import verified Central or Karnataka schemes. Other states, duplicate slugs/names, and invalid URLs are rejected automatically.
            </p>
          </div>
          <button
            type="button"
            onClick={downloadSampleCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#D6D3CD] rounded-lg hover:bg-[#F8F7F4] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Sample CSV Structure</span>
          </button>
        </div>

        <form onSubmit={handleCsvImport} className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-[#F8F7F4] border border-[#D6D3CD] rounded-lg cursor-pointer hover:bg-[#EFECE6]">
              <Upload className="w-3.5 h-3.5" />
              <span>Choose .csv File</span>
              <input
                type="file"
                accept=".csv,text/csv"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  file.text().then(setCsvText);
                }}
              />
            </label>
            <span className="text-xs text-[#57534E]">or paste CSV rows below:</span>
          </div>

          <textarea
            rows={5}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            placeholder="Paste CSV content with header row..."
            className="w-full p-3 font-mono text-xs bg-[#F8F7F4] border border-[#D6D3CD] rounded-lg"
          />

          <button
            type="submit"
            disabled={!csvText.trim()}
            className="px-4 py-2 bg-[#1A1A18] text-white text-xs font-semibold rounded-lg hover:bg-[#33332F] disabled:opacity-45 cursor-pointer"
          >
            Validate & Import CSV
          </button>
        </form>

        {csvResult && (
          <div className="p-4 bg-[#F8F7F4] border border-[#E5E2DC] rounded-lg text-xs space-y-1.5">
            <div className="font-semibold text-[#1A1A18]">
              Imported: {csvResult.imported_count} · Skipped: {csvResult.skipped_count}
            </div>
            {csvResult.errors.map((err, i) => (
              <div key={i} className="text-[#991B1B]">
                Row {err.row}: {err.message}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
