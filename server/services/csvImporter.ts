import type {
  GovernmentLevel,
  SchemeCategory,
  SchemeInput,
  VerificationStatus,
} from '../../src/types/scheme.ts';
import type { JanSahayakDB } from '../db/database.ts';

const VALID_LEVELS: GovernmentLevel[] = ['Central', 'Karnataka State'];
const VALID_CATEGORIES: SchemeCategory[] = [
  'Agriculture',
  'Education',
  'Healthcare',
  'Women & Child Welfare',
  'Employment',
  'Financial Assistance',
  'Housing',
  'Social Welfare',
];
const VALID_STATUSES: VerificationStatus[] = ['verified', 'partial', 'needs_review'];

export interface CsvImportSummary {
  imported_count: number;
  skipped_count: number;
  errors: Array<{ row: number; message: string }>;
}

// RFC-4180 compliant CSV parser handling quoted fields and embedded commas/newlines
export function parseCsvRecords(csvText: string): Array<Record<string, string>> {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  const normalized = csvText.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  for (let i = 0; i < normalized.length; i++) {
    const ch = normalized[i];
    if (inQuotes) {
      if (ch === '"') {
        if (normalized[i + 1] === '"') {
          currentField += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        currentField += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      currentRow.push(currentField.trim());
      currentField = '';
    } else if (ch === '\n') {
      currentRow.push(currentField.trim());
      if (currentRow.some((cell) => cell.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentField = '';
    } else {
      currentField += ch;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField.trim());
    if (currentRow.some((cell) => cell.length > 0)) {
      rows.push(currentRow);
    }
  }

  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim().toLowerCase());
  const records: Array<Record<string, string>> = [];

  for (let r = 1; r < rows.length; r++) {
    const obj: Record<string, string> = {};
    for (let c = 0; c < headers.length; c++) {
      obj[headers[c]] = rows[r][c] ?? '';
    }
    records.push(obj);
  }
  return records;
}

function splitPipeList(val: string | undefined): string[] {
  if (!val) return [];
  return val
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);
}

function isValidHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateSchemeInput(raw: Partial<SchemeInput>): string | null {
  if (!raw.name_en || raw.name_en.trim().length < 3) {
    return 'English scheme name (name_en) is required.';
  }
  if (!raw.description_en || raw.description_en.trim().length < 10) {
    return 'English description (description_en) must be at least 10 characters.';
  }
  if (!raw.government_level || !VALID_LEVELS.includes(raw.government_level)) {
    return 'government_level must be "Central" or "Karnataka State". Other state schemes are not permitted.';
  }
  if (!raw.category || !VALID_CATEGORIES.includes(raw.category)) {
    return `category must be one of: ${VALID_CATEGORIES.join(', ')}.`;
  }
  if (!raw.department_en || !raw.department_en.trim()) {
    return 'department_en is required.';
  }
  if (!raw.eligibility_summary_en || !raw.eligibility_summary_en.trim()) {
    return 'eligibility_summary_en is required.';
  }
  if (!raw.benefits_en || !raw.benefits_en.trim()) {
    return 'benefits_en is required.';
  }
  if (!raw.official_application_url || !isValidHttpUrl(raw.official_application_url)) {
    return 'official_application_url must be a valid http(s) URL.';
  }
  if (!raw.official_source_url || !isValidHttpUrl(raw.official_source_url)) {
    return 'official_source_url must be a valid http(s) URL.';
  }
  if (raw.verification_status && !VALID_STATUSES.includes(raw.verification_status)) {
    return 'verification_status must be verified, partial, or needs_review.';
  }
  return null;
}

export function importSchemesFromCsv(db: JanSahayakDB, csvText: string): CsvImportSummary {
  const records = parseCsvRecords(csvText);
  if (records.length === 0) {
    return {
      imported_count: 0,
      skipped_count: 0,
      errors: [{ row: 0, message: 'CSV file is empty or missing header/data rows.' }],
    };
  }

  let imported_count = 0;
  let skipped_count = 0;
  const errors: Array<{ row: number; message: string }> = [];

  records.forEach((rec, index) => {
    const rowNum = index + 2;
    const minAge = rec.min_age ? Number(rec.min_age) : null;
    const maxAge = rec.max_age ? Number(rec.max_age) : null;
    const incomeLimit = rec.income_limit ? Number(rec.income_limit) : null;

    if ((rec.min_age && Number.isNaN(minAge)) || (rec.max_age && Number.isNaN(maxAge)) || (rec.income_limit && Number.isNaN(incomeLimit))) {
      skipped_count++;
      errors.push({ row: rowNum, message: 'min_age, max_age, and income_limit must be numeric when provided.' });
      return;
    }

    const input: SchemeInput = {
      slug: rec.slug || undefined,
      name_en: rec.name_en || '',
      name_kn: rec.name_kn || null,
      description_en: rec.description_en || '',
      description_kn: rec.description_kn || null,
      government_level: rec.government_level as GovernmentLevel,
      department_en: rec.department_en || '',
      department_kn: rec.department_kn || null,
      category: rec.category as SchemeCategory,
      eligibility_summary_en: rec.eligibility_summary_en || '',
      eligibility_summary_kn: rec.eligibility_summary_kn || null,
      min_age: minAge,
      max_age: maxAge,
      income_limit: incomeLimit,
      income_note_en: rec.income_note_en || null,
      income_note_kn: rec.income_note_kn || null,
      eligible_states: splitPipeList(rec.eligible_states).length
        ? splitPipeList(rec.eligible_states)
        : rec.government_level === 'Central'
          ? ['All India', 'Karnataka']
          : ['Karnataka'],
      occupations: splitPipeList(rec.occupations).length ? splitPipeList(rec.occupations) : ['any'],
      target_groups: splitPipeList(rec.target_groups).length ? splitPipeList(rec.target_groups) : ['general'],
      gender_restriction: (rec.gender_restriction as 'any' | 'female' | 'male') || 'any',
      required_documents_en: splitPipeList(rec.required_documents_en),
      required_documents_kn: splitPipeList(rec.required_documents_kn),
      benefits_en: rec.benefits_en || '',
      benefits_kn: rec.benefits_kn || null,
      application_steps_en: splitPipeList(rec.application_steps_en),
      application_steps_kn: splitPipeList(rec.application_steps_kn),
      warnings_en: rec.warnings_en || null,
      warnings_kn: rec.warnings_kn || null,
      official_application_url: rec.official_application_url || '',
      official_source_url: rec.official_source_url || '',
      last_verified_date: rec.last_verified_date || new Date().toISOString().slice(0, 10),
      verification_status: (rec.verification_status as VerificationStatus) || 'needs_review',
      missing_fields_note:
        rec.missing_fields_note ||
        (!rec.name_kn || !rec.description_kn ? 'Kannada translation unavailable or pending verification.' : null),
      keywords: rec.keywords || '',
    };

    const validationError = validateSchemeInput(input);
    if (validationError) {
      skipped_count++;
      errors.push({ row: rowNum, message: validationError });
      return;
    }

    try {
      db.createScheme(input);
      imported_count++;
    } catch (err) {
      skipped_count++;
      errors.push({ row: rowNum, message: err instanceof Error ? err.message : 'Failed to insert row.' });
    }
  });

  return { imported_count, skipped_count, errors };
}
