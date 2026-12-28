import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import type {
  GovernmentLevel,
  KnowledgeGraphData,
  Scheme,
  SchemeCategory,
  SchemeInput,
  VerificationStatus,
} from '../../src/types/scheme.ts';
import { VERIFIED_SCHEMES } from '../seed/schemesData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SCHEMA_PATH = path.resolve(__dirname, 'schema.sql');

export interface SchemeRow {
  id: number;
  slug: string;
  name_en: string;
  name_kn: string | null;
  description_en: string;
  description_kn: string | null;
  government_level: GovernmentLevel;
  department_en: string;
  department_kn: string | null;
  category: SchemeCategory;
  eligibility_summary_en: string;
  eligibility_summary_kn: string | null;
  min_age: number | null;
  max_age: number | null;
  income_limit: number | null;
  income_note_en: string | null;
  income_note_kn: string | null;
  eligible_states: string;
  occupations: string;
  target_groups: string;
  gender_restriction: 'any' | 'female' | 'male';
  required_documents_en: string;
  required_documents_kn: string;
  benefits_en: string;
  benefits_kn: string | null;
  application_steps_en: string;
  application_steps_kn: string;
  warnings_en: string | null;
  warnings_kn: string | null;
  official_application_url: string;
  official_source_url: string;
  last_verified_date: string;
  verification_status: VerificationStatus;
  missing_fields_note: string | null;
  keywords: string;
  created_at: string;
  updated_at: string;
}

function safeJsonArray(raw: string | null | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function rowToScheme(row: SchemeRow): Scheme {
  return {
    id: row.id,
    slug: row.slug,
    name_en: row.name_en,
    name_kn: row.name_kn ?? null,
    description_en: row.description_en,
    description_kn: row.description_kn ?? null,
    government_level: row.government_level,
    department_en: row.department_en,
    department_kn: row.department_kn ?? null,
    category: row.category,
    eligibility_summary_en: row.eligibility_summary_en,
    eligibility_summary_kn: row.eligibility_summary_kn ?? null,
    min_age: row.min_age ?? null,
    max_age: row.max_age ?? null,
    income_limit: row.income_limit ?? null,
    income_note_en: row.income_note_en ?? null,
    income_note_kn: row.income_note_kn ?? null,
    eligible_states: safeJsonArray(row.eligible_states),
    occupations: safeJsonArray(row.occupations),
    target_groups: safeJsonArray(row.target_groups),
    gender_restriction: row.gender_restriction || 'any',
    required_documents_en: safeJsonArray(row.required_documents_en),
    required_documents_kn: safeJsonArray(row.required_documents_kn),
    benefits_en: row.benefits_en,
    benefits_kn: row.benefits_kn ?? null,
    application_steps_en: safeJsonArray(row.application_steps_en),
    application_steps_kn: safeJsonArray(row.application_steps_kn),
    warnings_en: row.warnings_en ?? null,
    warnings_kn: row.warnings_kn ?? null,
    official_application_url: row.official_application_url,
    official_source_url: row.official_source_url,
    last_verified_date: row.last_verified_date,
    verification_status: row.verification_status,
    missing_fields_note: row.missing_fields_note ?? null,
    keywords: row.keywords || '',
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export class JanSahayakDB {
  public readonly db: DatabaseSync;

  constructor(dbPath?: string) {
    const targetPath = dbPath ?? path.resolve(process.cwd(), 'data', 'jansahayak.db');
    if (targetPath !== ':memory:') {
      fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    }
    this.db = new DatabaseSync(targetPath);
    this.db.exec('PRAGMA foreign_keys = ON;');
    const schemaSql = fs.readFileSync(SCHEMA_PATH, 'utf8');
    this.db.exec(schemaSql);
    this.db.exec(`
  CREATE TABLE IF NOT EXISTS scheme_monitor_candidates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source_id TEXT NOT NULL,
    source_name TEXT NOT NULL,
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    summary TEXT,
    published_at TEXT,
    government_level TEXT NOT NULL DEFAULT 'Central',
    content_hash TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL DEFAULT 'pending'
      CHECK(status IN ('pending', 'approved', 'rejected')),
    detected_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);
  }

  seedIfEmpty(): number {
    return this.syncSeedCatalog();
  }

  syncSeedCatalog(): number {
    // 1. Migrate legacy combined 'pmay-g-basava-vasati' entry into independent 'pmay-gramin' + 'basava-vasati-karnataka'
    const legacyCombined = this.getSchemeBySlug('pmay-g-basava-vasati');
    const seedPmayG = VERIFIED_SCHEMES.find((s) => s.slug === 'pmay-gramin');
    if (legacyCombined && seedPmayG) {
      const existingPmayG = this.getSchemeBySlug('pmay-gramin');
      if (existingPmayG) {
        this.deleteScheme(legacyCombined.id);
      } else {
        this.db
          .prepare(`
            UPDATE schemes SET
              slug = ?, name_en = ?, name_kn = ?, description_en = ?, description_kn = ?,
              government_level = ?, department_en = ?, department_kn = ?, category = ?,
              eligibility_summary_en = ?, eligibility_summary_kn = ?,
              min_age = ?, max_age = ?, income_limit = ?, income_note_en = ?, income_note_kn = ?,
              eligible_states = ?, occupations = ?, target_groups = ?, gender_restriction = ?,
              required_documents_en = ?, required_documents_kn = ?,
              benefits_en = ?, benefits_kn = ?,
              application_steps_en = ?, application_steps_kn = ?,
              warnings_en = ?, warnings_kn = ?,
              official_application_url = ?, official_source_url = ?,
              last_verified_date = ?, verification_status = ?, missing_fields_note = ?, keywords = ?,
              updated_at = datetime('now')
            WHERE id = ?
          `)
          .run(
            'pmay-gramin',
            seedPmayG.name_en.trim(),
            seedPmayG.name_kn?.trim() || null,
            seedPmayG.description_en.trim(),
            seedPmayG.description_kn?.trim() || null,
            seedPmayG.government_level,
            seedPmayG.department_en.trim(),
            seedPmayG.department_kn?.trim() || null,
            seedPmayG.category,
            seedPmayG.eligibility_summary_en.trim(),
            seedPmayG.eligibility_summary_kn?.trim() || null,
            seedPmayG.min_age ?? null,
            seedPmayG.max_age ?? null,
            seedPmayG.income_limit ?? null,
            seedPmayG.income_note_en?.trim() || null,
            seedPmayG.income_note_kn?.trim() || null,
            JSON.stringify(seedPmayG.eligible_states),
            JSON.stringify(seedPmayG.occupations),
            JSON.stringify(seedPmayG.target_groups),
            seedPmayG.gender_restriction ?? 'any',
            JSON.stringify(seedPmayG.required_documents_en),
            JSON.stringify(seedPmayG.required_documents_kn ?? []),
            seedPmayG.benefits_en.trim(),
            seedPmayG.benefits_kn?.trim() || null,
            JSON.stringify(seedPmayG.application_steps_en),
            JSON.stringify(seedPmayG.application_steps_kn ?? []),
            seedPmayG.warnings_en?.trim() || null,
            seedPmayG.warnings_kn?.trim() || null,
            seedPmayG.official_application_url.trim(),
            seedPmayG.official_source_url.trim(),
            seedPmayG.last_verified_date.trim(),
            seedPmayG.verification_status ?? 'partial',
            seedPmayG.missing_fields_note?.trim() || null,
            (seedPmayG.keywords ?? '').trim(),
            legacyCombined.id,
          );
      }
    }

    // 2. Refresh Karnataka SSP record so it explicitly reflects unified multi-department portal/resource status
    const existingSsp = this.getSchemeBySlug('karnataka-ssp-scholarships');
    const seedSsp = VERIFIED_SCHEMES.find((s) => s.slug === 'karnataka-ssp-scholarships');
    if (
      existingSsp &&
      seedSsp &&
      (existingSsp.last_verified_date < seedSsp.last_verified_date ||
        !existingSsp.name_en.includes('Unified Scholarship Resource'))
    ) {
      this.updateScheme(existingSsp.id, seedSsp);
    }

    // 3. Non-destructively insert any missing verified schemes from catalog
    let inserted = 0;
    const findByName = this.db.prepare('SELECT id FROM schemes WHERE LOWER(name_en) = LOWER(?)');
    for (const scheme of VERIFIED_SCHEMES) {
      const targetSlug = scheme.slug ? slugify(scheme.slug) : slugify(scheme.name_en);
      if (this.getSchemeBySlug(targetSlug)) continue;
      if (findByName.get(scheme.name_en.trim())) continue;
      this.createScheme(scheme);
      inserted++;
    }
    return inserted;
  }

  listSchemes(filters?: {
    search?: string;
    category?: string;
    level?: string;
    verification_status?: string;
  }): Scheme[] {
    const clauses: string[] = [];
    const params: Array<string | number> = [];

    if (filters?.category && filters.category !== 'All') {
      clauses.push('category = ?');
      params.push(filters.category);
    }

    if (filters?.level && filters.level !== 'All') {
      clauses.push('government_level = ?');
      params.push(filters.level);
    }

    if (filters?.verification_status && filters.verification_status !== 'All') {
      clauses.push('verification_status = ?');
      params.push(filters.verification_status);
    }

    if (filters?.search && filters.search.trim().length > 0) {
      const tokens = filters.search
        .trim()
        .split(/\s+/)
        .map((t) => t.trim())
        .filter((t) => t.length > 0);
      for (const token of tokens) {
        const like = `%${token}%`;
        clauses.push(
          "(name_en LIKE ? OR COALESCE(name_kn, '') LIKE ? OR description_en LIKE ? OR COALESCE(description_kn, '') LIKE ? OR benefits_en LIKE ? OR COALESCE(benefits_kn, '') LIKE ? OR department_en LIKE ? OR COALESCE(department_kn, '') LIKE ? OR keywords LIKE ? OR category LIKE ? OR slug LIKE ?)",
        );
        params.push(like, like, like, like, like, like, like, like, like, like, like);
      }
    }

    const where = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
    const sql = `SELECT * FROM schemes ${where} ORDER BY CASE WHEN government_level = 'Karnataka State' THEN 0 ELSE 1 END, name_en ASC`;
    const rows = this.db.prepare(sql).all(...params) as unknown as SchemeRow[];
    return rows.map(rowToScheme);
  }

  getSchemeById(id: number): Scheme | null {
    const row = this.db.prepare('SELECT * FROM schemes WHERE id = ?').get(id) as SchemeRow | undefined;
    return row ? rowToScheme(row) : null;
  }

  getSchemeBySlug(slug: string): Scheme | null {
    const row = this.db.prepare('SELECT * FROM schemes WHERE slug = ?').get(slug) as SchemeRow | undefined;
    return row ? rowToScheme(row) : null;
  }

  createScheme(input: SchemeInput): Scheme {
    const baseSlug = input.slug ? slugify(input.slug) : slugify(input.name_en);
    if (!baseSlug) {
      throw new Error('Scheme slug or English name is required.');
    }
    const existing = this.getSchemeBySlug(baseSlug);
    if (existing) {
      throw new Error(`Duplicate scheme slug: ${baseSlug}`);
    }

    const dupName = this.db
      .prepare('SELECT id FROM schemes WHERE LOWER(name_en) = LOWER(?)')
      .get(input.name_en.trim()) as { id: number } | undefined;
    if (dupName) {
      throw new Error(`Duplicate scheme name: ${input.name_en}`);
    }

    const stmt = this.db.prepare(`
      INSERT INTO schemes (
        slug, name_en, name_kn, description_en, description_kn,
        government_level, department_en, department_kn, category,
        eligibility_summary_en, eligibility_summary_kn,
        min_age, max_age, income_limit, income_note_en, income_note_kn,
        eligible_states, occupations, target_groups, gender_restriction,
        required_documents_en, required_documents_kn,
        benefits_en, benefits_kn,
        application_steps_en, application_steps_kn,
        warnings_en, warnings_kn,
        official_application_url, official_source_url,
        last_verified_date, verification_status, missing_fields_note, keywords
      ) VALUES (
        ?, ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?,
        ?, ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?,
        ?, ?,
        ?, ?,
        ?, ?,
        ?, ?,
        ?, ?, ?, ?
      )
    `);

    const result = stmt.run(
      baseSlug,
      input.name_en.trim(),
      input.name_kn?.trim() || null,
      input.description_en.trim(),
      input.description_kn?.trim() || null,
      input.government_level,
      input.department_en.trim(),
      input.department_kn?.trim() || null,
      input.category,
      input.eligibility_summary_en.trim(),
      input.eligibility_summary_kn?.trim() || null,
      input.min_age ?? null,
      input.max_age ?? null,
      input.income_limit ?? null,
      input.income_note_en?.trim() || null,
      input.income_note_kn?.trim() || null,
      JSON.stringify(input.eligible_states?.length ? input.eligible_states : ['Karnataka']),
      JSON.stringify(input.occupations?.length ? input.occupations : ['any']),
      JSON.stringify(input.target_groups?.length ? input.target_groups : ['general']),
      input.gender_restriction ?? 'any',
      JSON.stringify(input.required_documents_en ?? []),
      JSON.stringify(input.required_documents_kn ?? []),
      input.benefits_en.trim(),
      input.benefits_kn?.trim() || null,
      JSON.stringify(input.application_steps_en ?? []),
      JSON.stringify(input.application_steps_kn ?? []),
      input.warnings_en?.trim() || null,
      input.warnings_kn?.trim() || null,
      input.official_application_url.trim(),
      input.official_source_url.trim(),
      input.last_verified_date.trim(),
      input.verification_status ?? 'verified',
      input.missing_fields_note?.trim() || null,
      (input.keywords ?? '').trim(),
    );

    const created = this.getSchemeById(Number(result.lastInsertRowid));
    if (!created) throw new Error('Failed to retrieve created scheme.');
    return created;
  }

  updateScheme(id: number, input: Partial<SchemeInput>): Scheme | null {
    const existing = this.getSchemeById(id);
    if (!existing) return null;

    const merged: SchemeInput = {
      ...existing,
      ...input,
      eligible_states: input.eligible_states ?? existing.eligible_states,
      occupations: input.occupations ?? existing.occupations,
      target_groups: input.target_groups ?? existing.target_groups,
      required_documents_en: input.required_documents_en ?? existing.required_documents_en,
      required_documents_kn: input.required_documents_kn ?? existing.required_documents_kn,
      application_steps_en: input.application_steps_en ?? existing.application_steps_en,
      application_steps_kn: input.application_steps_kn ?? existing.application_steps_kn,
    };

    this.db
      .prepare(`
        UPDATE schemes SET
          name_en = ?, name_kn = ?, description_en = ?, description_kn = ?,
          government_level = ?, department_en = ?, department_kn = ?, category = ?,
          eligibility_summary_en = ?, eligibility_summary_kn = ?,
          min_age = ?, max_age = ?, income_limit = ?, income_note_en = ?, income_note_kn = ?,
          eligible_states = ?, occupations = ?, target_groups = ?, gender_restriction = ?,
          required_documents_en = ?, required_documents_kn = ?,
          benefits_en = ?, benefits_kn = ?,
          application_steps_en = ?, application_steps_kn = ?,
          warnings_en = ?, warnings_kn = ?,
          official_application_url = ?, official_source_url = ?,
          last_verified_date = ?, verification_status = ?, missing_fields_note = ?, keywords = ?,
          updated_at = datetime('now')
        WHERE id = ?
      `)
      .run(
        merged.name_en.trim(),
        merged.name_kn?.trim() || null,
        merged.description_en.trim(),
        merged.description_kn?.trim() || null,
        merged.government_level,
        merged.department_en.trim(),
        merged.department_kn?.trim() || null,
        merged.category,
        merged.eligibility_summary_en.trim(),
        merged.eligibility_summary_kn?.trim() || null,
        merged.min_age ?? null,
        merged.max_age ?? null,
        merged.income_limit ?? null,
        merged.income_note_en?.trim() || null,
        merged.income_note_kn?.trim() || null,
        JSON.stringify(merged.eligible_states),
        JSON.stringify(merged.occupations),
        JSON.stringify(merged.target_groups),
        merged.gender_restriction ?? 'any',
        JSON.stringify(merged.required_documents_en),
        JSON.stringify(merged.required_documents_kn ?? []),
        merged.benefits_en.trim(),
        merged.benefits_kn?.trim() || null,
        JSON.stringify(merged.application_steps_en),
        JSON.stringify(merged.application_steps_kn ?? []),
        merged.warnings_en?.trim() || null,
        merged.warnings_kn?.trim() || null,
        merged.official_application_url.trim(),
        merged.official_source_url.trim(),
        merged.last_verified_date.trim(),
        merged.verification_status,
        merged.missing_fields_note?.trim() || null,
        (merged.keywords ?? '').trim(),
        id,
      );

    return this.getSchemeById(id);
  }

  deleteScheme(id: number): boolean {
    const res = this.db.prepare('DELETE FROM schemes WHERE id = ?').run(id);
    return Number(res.changes) > 0;
  }

  hasAdminUser(): boolean {
    const row = this.db.prepare('SELECT COUNT(*) as total FROM admin_users').get() as { total: number };
    return row.total > 0;
  }

  createAdminUser(username: string, password: string): void {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(password, salt, 64).toString('hex');
    this.db
      .prepare('INSERT INTO admin_users (username, password_hash, salt) VALUES (?, ?, ?)')
      .run(username.trim(), hash, salt);
  }

  verifyAdminPassword(password: string, username = 'admin'): boolean {
    const row = this.db
      .prepare('SELECT password_hash, salt FROM admin_users WHERE username = ?')
      .get(username) as { password_hash: string; salt: string } | undefined;
    if (!row) return false;
    const derived = crypto.scryptSync(password, row.salt, 64);
    const stored = Buffer.from(row.password_hash, 'hex');
    if (derived.length !== stored.length) return false;
    return crypto.timingSafeEqual(derived, stored);
  }

  buildKnowledgeGraph(): KnowledgeGraphData {
    const schemes = this.listSchemes();
    const nodesMap = new Map<string, KnowledgeGraphData['nodes'][number]>();
    const edges: KnowledgeGraphData['edges'] = [];

    for (const s of schemes) {
      const sId = `scheme:${s.slug}`;
      nodesMap.set(sId, {
        id: sId,
        label_en: s.name_en,
        label_kn: s.name_kn || s.name_en,
        type: 'scheme',
        scheme_id: s.id,
      });

      const catId = `cat:${s.category}`;
      if (!nodesMap.has(catId)) {
        nodesMap.set(catId, {
          id: catId,
          label_en: s.category,
          label_kn: s.category,
          type: 'category',
        });
      }
      edges.push({ source: sId, target: catId, relation: 'belongs_to_category' });

      const levelId = `level:${s.government_level}`;
      if (!nodesMap.has(levelId)) {
        nodesMap.set(levelId, {
          id: levelId,
          label_en: s.government_level,
          label_kn: s.government_level === 'Karnataka State' ? 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ' : 'ಕೇಂದ್ರ ಸರ್ಕಾರ',
          type: 'level',
        });
      }
      edges.push({ source: sId, target: levelId, relation: 'administered_at' });

      const deptId = `dept:${slugify(s.department_en)}`;
      if (!nodesMap.has(deptId)) {
        nodesMap.set(deptId, {
          id: deptId,
          label_en: s.department_en,
          label_kn: s.department_kn || s.department_en,
          type: 'department',
        });
      }
      edges.push({ source: sId, target: deptId, relation: 'managed_by' });

      for (const grp of s.target_groups) {
        const grpId = `group:${grp}`;
        if (!nodesMap.has(grpId)) {
          nodesMap.set(grpId, {
            id: grpId,
            label_en: grp.replace(/_/g, ' '),
            label_kn: grp.replace(/_/g, ' '),
            type: 'beneficiary',
          });
        }
        edges.push({ source: sId, target: grpId, relation: 'supports_group' });
      }
    }

    return {
      nodes: Array.from(nodesMap.values()),
      edges,
    };
  }

    saveSchemeMonitorCandidates(
    candidates: Array<{
      sourceId: string;
      sourceName: string;
      title: string;
      url: string;
      summary: string;
      publishedAt: string;
      governmentLevel: string;
      contentHash: string;
    }>,
  ): number {
    const stmt = this.db.prepare(`
      INSERT OR IGNORE INTO scheme_monitor_candidates
      (source_id, source_name, title, url, summary, published_at,
       government_level, content_hash)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    let added = 0;

    for (const candidate of candidates) {
      const result = stmt.run(
        candidate.sourceId,
        candidate.sourceName,
        candidate.title,
        candidate.url,
        candidate.summary,
        candidate.publishedAt,
        candidate.governmentLevel,
        candidate.contentHash,
      );

      added += Number(result.changes);
    }

    return added;
  }

  getSchemeMonitorCandidates(status = 'pending'): unknown[] {
    return this.db.prepare(`
      SELECT * FROM scheme_monitor_candidates
      WHERE status = ?
      ORDER BY detected_at DESC
    `).all(status);
  }

  updateSchemeMonitorCandidateStatus(
    id: number,
    status: 'approved' | 'rejected',
  ): boolean {
    const result = this.db.prepare(`
      UPDATE scheme_monitor_candidates
      SET status = ?
      WHERE id = ? AND status = 'pending'
    `).run(status, id);

    return Number(result.changes) > 0;
  }

  close(): void {
    this.db.close();
  }
}