import assert from 'node:assert/strict';
import http from 'node:http';
import { after, before, describe, it } from 'node:test';
import { createJanSahayakApp } from '../server.ts';
import { JanSahayakDB } from '../server/db/database.ts';
import { runAssistantQuery } from '../server/services/assistant.ts';
import { importSchemesFromCsv } from '../server/services/csvImporter.ts';
import { evaluateSchemeEligibility } from '../server/services/eligibility.ts';
import { evaluateFocusedSchemes, recommendSchemes } from '../server/services/recommender.ts';
import { UI_TEXT } from '../src/i18n/translations.ts';
import { getSafeHttpUrl } from '../src/utils/url.ts';

describe('JanSahayak Backend & API Suite', () => {
  let server: http.Server;
  let baseUrl: string;
  let dbInstance: JanSahayakDB;
  let adminToken = '';

  before(async () => {
    delete process.env.GEMINI_API_KEY;
    delete process.env.ADMIN_PASSWORD;
    const { app, db } = createJanSahayakApp({ dbPath: ':memory:' });
    dbInstance = db;
    await new Promise<void>((resolve) => {
      server = app.listen(0, '127.0.0.1', () => {
        const addr = server.address();
        if (addr && typeof addr === 'object') {
          baseUrl = `http://127.0.0.1:${addr.port}`;
        }
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    dbInstance.close();
  });

  it('seeds all 26 Central & Karnataka schemes, separates PMAY-G & Basava Vasati, marks SSP as portal, and prevents duplicate slugs', () => {
    const schemes = dbInstance.listSchemes();
    assert.equal(schemes.length, 26);
    assert.ok(
      schemes.every(
        (s) => s.government_level === 'Central' || s.government_level === 'Karnataka State',
      ),
    );
    assert.equal(dbInstance.getSchemeBySlug('pmay-g-basava-vasati'), null);
    assert.equal(dbInstance.getSchemeBySlug('pmay-gramin')?.government_level, 'Central');
    assert.equal(dbInstance.getSchemeBySlug('basava-vasati-karnataka')?.government_level, 'Karnataka State');
    assert.ok(
      dbInstance.getSchemeBySlug('karnataka-ssp-scholarships')?.name_en.includes('Unified Scholarship Resource'),
    );

    const expectedNewSlugs = [
      'mgnrega',
      'kisan-credit-card',
      'pm-kusum',
      'nsap',
      'pmjjby',
      'pmsby',
      'day-nrlm',
      'pm-poshan',
      'jal-jeevan-mission',
      'pmegp',
    ];
    for (const slug of expectedNewSlugs) {
      const rec = dbInstance.getSchemeBySlug(slug);
      assert.ok(rec, `Expected scheme ${slug} to be seeded`);
      assert.ok(rec.official_application_url.startsWith('https://'));
      assert.ok(rec.official_source_url.startsWith('https://'));
      assert.ok(rec.name_kn && rec.description_kn);
    }

    assert.throws(() => {
      dbInstance.createScheme({
        slug: 'pm-kisan',
        name_en: 'Duplicate PM Kisan',
        description_en: 'Duplicate test scheme description',
        government_level: 'Central',
        department_en: 'Dept',
        category: 'Agriculture',
        eligibility_summary_en: 'Test',
        eligible_states: ['All India'],
        occupations: ['farmer'],
        target_groups: ['farmer'],
        required_documents_en: ['Aadhaar'],
        benefits_en: 'Test benefit',
        application_steps_en: ['Step 1'],
        official_application_url: 'https://pmkisan.gov.in/',
        official_source_url: 'https://pmkisan.gov.in/',
        last_verified_date: '2026-01-15',
        verification_status: 'verified',
      });
    }, /Duplicate/);
  });

  it('non-destructively migrates legacy database rows while preserving custom records', () => {
    const legacyDb = new JanSahayakDB(':memory:');
    // Simulate a legacy pre-expansion DB containing pmay-g-basava-vasati, old SSP, and a custom admin scheme
    legacyDb.createScheme({
      slug: 'pmay-g-basava-vasati',
      name_en: 'PMAY-G & Basava Vasati Legacy Combined',
      description_en: 'Legacy combined record',
      government_level: 'Karnataka State',
      department_en: 'Housing Dept',
      category: 'Housing',
      eligibility_summary_en: 'Houseless families',
      eligible_states: ['Karnataka'],
      occupations: ['any'],
      target_groups: ['bpl'],
      required_documents_en: ['Aadhaar'],
      benefits_en: 'Housing assistance',
      application_steps_en: ['Apply at Gram Panchayat'],
      official_application_url: 'https://ashraya.karnataka.gov.in/',
      official_source_url: 'https://pmayg.nic.in/',
      last_verified_date: '2026-01-15',
      verification_status: 'partial',
    });
    legacyDb.createScheme({
      slug: 'karnataka-ssp-scholarships',
      name_en: 'Karnataka State Scholarship Portal (SSP) Scholarships',
      description_en: 'Old SSP entry',
      government_level: 'Karnataka State',
      department_en: 'Social Welfare',
      category: 'Education',
      eligibility_summary_en: 'Students',
      eligible_states: ['Karnataka'],
      occupations: ['student'],
      target_groups: ['student'],
      required_documents_en: ['Aadhaar'],
      benefits_en: 'Scholarship',
      application_steps_en: ['Apply on SSP'],
      official_application_url: 'https://ssp.postmatric.karnataka.gov.in/',
      official_source_url: 'https://ssp.karnataka.gov.in/',
      last_verified_date: '2026-01-15',
      verification_status: 'partial',
    });
    legacyDb.createScheme({
      slug: 'custom-admin-record',
      name_en: 'Custom Admin Preserved Record',
      description_en: 'Must never be deleted during seed sync.',
      government_level: 'Karnataka State',
      department_en: 'Custom Dept',
      category: 'Social Welfare',
      eligibility_summary_en: 'Karnataka residents',
      eligible_states: ['Karnataka'],
      occupations: ['any'],
      target_groups: ['general'],
      required_documents_en: ['Aadhaar'],
      benefits_en: 'Custom benefit',
      application_steps_en: ['Apply'],
      official_application_url: 'https://sevasindhu.karnataka.gov.in/',
      official_source_url: 'https://karnataka.gov.in/',
      last_verified_date: '2026-02-01',
      verification_status: 'needs_review',
    });

    const added = legacyDb.syncSeedCatalog();
    assert.ok(added >= 24);
    const all = legacyDb.listSchemes();
    assert.equal(all.length, 27);
    assert.ok(legacyDb.getSchemeBySlug('custom-admin-record'));
    assert.equal(legacyDb.getSchemeBySlug('pmay-g-basava-vasati'), null);
    assert.ok(legacyDb.getSchemeBySlug('pmay-gramin'));
    assert.ok(legacyDb.getSchemeBySlug('basava-vasati-karnataka'));
    assert.ok(
      legacyDb.getSchemeBySlug('karnataka-ssp-scholarships')?.name_en.includes('Unified Scholarship Resource'),
    );
    legacyDb.close();
  });

  it('filters schemes by multi-word bilingual search, category, and government level via API', async () => {
    const res = await fetch(
      `${baseUrl}/api/schemes?level=${encodeURIComponent('Karnataka State')}&category=Education`,
    );
    assert.equal(res.status, 200);
    const body = (await res.json()) as { schemes: Array<{ government_level: string; category: string }> };
    assert.ok(body.schemes.length >= 2);
    assert.ok(
      body.schemes.every(
        (s) => s.government_level === 'Karnataka State' && s.category === 'Education',
      ),
    );

    const searchRes = await fetch(`${baseUrl}/api/schemes?search=${encodeURIComponent('ರೈತ')}`);
    assert.equal(searchRes.status, 200);
    const searchBody = (await searchRes.json()) as { schemes: Array<{ slug: string }> };
    assert.ok(searchBody.schemes.length >= 3);

    const kccRes = await fetch(`${baseUrl}/api/schemes?search=${encodeURIComponent('kisan credit')}`);
    assert.equal(kccRes.status, 200);
    const kccBody = (await kccRes.json()) as { schemes: Array<{ slug: string }> };
    assert.ok(kccBody.schemes.some((s) => s.slug === 'kisan-credit-card'));

    const solarRes = await fetch(`${baseUrl}/api/schemes?search=${encodeURIComponent('ಸೌರ ಪಂಪ್')}`);
    assert.equal(solarRes.status, 200);
    const solarBody = (await solarRes.json()) as { schemes: Array<{ slug: string }> };
    assert.ok(solarBody.schemes.some((s) => s.slug === 'pm-kusum'));
  });

  it('returns scheme details with application guidance and related schemes, and 404 for unknown ID', async () => {
    for (const slug of ['pm-kisan', 'pmay-gramin', 'basava-vasati-karnataka', 'mgnrega', 'pmjjby']) {
      const detailRes = await fetch(`${baseUrl}/api/schemes/${slug}`);
      assert.equal(detailRes.status, 200);
      const detail = (await detailRes.json()) as {
        scheme: {
          slug: string;
          required_documents_en: string[];
          application_steps_en: string[];
          official_source_url: string;
        };
        related: Array<{ slug: string }>;
      };
      assert.equal(detail.scheme.slug, slug);
      assert.ok(detail.scheme.required_documents_en.length >= 2);
      assert.ok(detail.scheme.application_steps_en.length >= 2);
      assert.ok(detail.scheme.official_source_url.startsWith('https://'));
      assert.ok(Array.isArray(detail.related));
    }

    const notFoundRes = await fetch(`${baseUrl}/api/schemes/999999`);
    assert.equal(notFoundRes.status, 404);
  });

  it('evaluates eligibility accurately including separated housing & NSAP rules', () => {
    const schemes = dbInstance.listSchemes();
    const gruhaLakshmi = schemes.find((s) => s.slug === 'gruha-lakshmi-karnataka')!;
    assert.ok(gruhaLakshmi);

    const matchEval = evaluateSchemeEligibility(gruhaLakshmi, {
      state: 'Karnataka',
      age: 34,
      gender: 'female',
      occupation: 'homemaker',
    });
    assert.equal(matchEval.overall_status, 'needs_more_info');
    assert.ok(matchEval.satisfied.length >= 3);
    assert.ok(matchEval.missing.some((c) => c.field === 'head_of_household'));

    const failEval = evaluateSchemeEligibility(gruhaLakshmi, {
      state: 'Karnataka',
      age: 34,
      gender: 'male',
    });
    assert.equal(failEval.overall_status, 'not_matched');
    assert.ok(failEval.not_satisfied.some((c) => c.field === 'gender'));

    const missingEval = evaluateSchemeEligibility(gruhaLakshmi, {
      state: 'Karnataka',
    });
    assert.equal(missingEval.overall_status, 'needs_more_info');
    assert.ok(missingEval.missing.length >= 1);

    const nsap = schemes.find((s) => s.slug === 'nsap')!;
    const nsapBplFail = evaluateSchemeEligibility(nsap, {
      state: 'Karnataka',
      age: 68,
      is_bpl: false,
    });
    assert.equal(nsapBplFail.overall_status, 'not_matched');

    const basava = schemes.find((s) => s.slug === 'basava-vasati-karnataka')!;
    const basavaMatch = evaluateSchemeEligibility(basava, {
      state: 'Karnataka',
      age: 35,
      annual_income: 28000,
      is_bpl: true,
    });
    assert.equal(basavaMatch.overall_status, 'potentially_eligible');
  });

  it('implements intent-first top 2-3 recommendations and focused breakdown across all 6 core scenarios', async () => {
    const schemes = dbInstance.listSchemes();

    // 1. 25-year-old Karnataka Student + scholarship -> only scholarship portal & Raitha Vidya Nidhi (needs farmer_family info)
    const studentProfile = {
      state: 'Karnataka',
      age: 25,
      gender: 'female' as const,
      occupation: 'student',
      is_student: true,
      annual_income: 120000,
      needs_text: 'scholarship',
    };
    const studentRecs = recommendSchemes(schemes, studentProfile);
    assert.ok(studentRecs.length >= 1 && studentRecs.length <= 2);
    const studentSlugs = studentRecs.map((r) => r.scheme.slug);
    assert.ok(studentSlugs.includes('karnataka-ssp-scholarships'));
    const raithaRec = studentRecs.find((r) => r.scheme.slug === 'raitha-vidya-nidhi-karnataka');
    if (raithaRec) {
      assert.equal(raithaRec.eligibility_status, 'needs_more_info');
      assert.ok(
        raithaRec.missing_details_en?.some((m) => m.toLowerCase().includes('fruits') || m.toLowerCase().includes('farmer')),
      );
    }
    for (const forbidden of [
      'gruha-lakshmi-karnataka',
      'basava-vasati-karnataka',
      'shakti-karnataka',
      'yuva-nidhi-karnataka',
      'pm-poshan',
      'pmjjby',
      'pmsby',
      'pm-kisan',
      'sandhya-suraksha-karnataka',
      'pmay-gramin',
    ]) {
      assert.ok(!studentSlugs.includes(forbidden), `Unexpected unrelated scheme ${forbidden} for student scholarship`);
    }
    const studentFocused = evaluateFocusedSchemes(schemes, studentProfile, 5);
    assert.ok(studentFocused.length <= 3);
    assert.ok(!studentFocused.some((e) => e.scheme.slug === 'pm-poshan' || e.scheme.slug === 'gruha-lakshmi-karnataka'));

    // 2. Farmer + agriculture support -> only Agriculture schemes (max 3)
    const farmerProfile = {
      state: 'Karnataka',
      age: 40,
      is_farmer: true,
      occupation: 'farmer',
      needs_text: 'agriculture support',
    };
    const farmerRecs = recommendSchemes(schemes, farmerProfile);
    assert.ok(farmerRecs.length >= 2 && farmerRecs.length <= 3);
    assert.ok(farmerRecs.every((r) => r.scheme.category === 'Agriculture'));
    assert.ok(farmerRecs.some((r) => r.scheme.slug === 'pm-kisan'));
    assert.ok(!farmerRecs.some((r) => ['yuva-nidhi-karnataka', 'gruha-lakshmi-karnataka', 'pmjjby'].includes(r.scheme.slug)));

    // 3. Woman + financial assistance -> women financial schemes only (excludes Shakti bus travel, housing, pension)
    const womanProfile = {
      state: 'Karnataka',
      age: 34,
      gender: 'female' as const,
      occupation: 'homemaker',
      needs_text: 'financial assistance',
    };
    const womanRecs = recommendSchemes(schemes, womanProfile);
    assert.ok(womanRecs.length >= 1 && womanRecs.length <= 3);
    assert.ok(womanRecs.some((r) => r.scheme.slug === 'gruha-lakshmi-karnataka'));
    assert.ok(
      !womanRecs.some((r) => ['shakti-karnataka', 'basava-vasati-karnataka', 'pm-kisan', 'sandhya-suraksha-karnataka'].includes(r.scheme.slug)),
    );

    // 4. Senior citizen + pension -> pension schemes only, and enforces income cutoff accurately
    const seniorProfile = {
      state: 'Karnataka',
      age: 68,
      is_senior_citizen: true,
      is_bpl: true,
      annual_income: 18000,
      needs_text: 'pension',
    };
    const seniorRecs = recommendSchemes(schemes, seniorProfile);
    assert.equal(seniorRecs.length, 2);
    assert.ok(seniorRecs.every((r) => ['sandhya-suraksha-karnataka', 'nsap'].includes(r.scheme.slug)));

    const higherIncomeSenior = { ...seniorProfile, annual_income: 50000 };
    const seniorHighFocused = evaluateFocusedSchemes(schemes, higherIncomeSenior, 5);
    const sandhyaHigh = seniorHighFocused.find((e) => e.scheme.slug === 'sandhya-suraksha-karnataka');
    assert.equal(sandhyaHigh?.overall_status, 'not_matched');
    assert.ok(sandhyaHigh?.explanation_en.includes('Not eligible based on known criteria'));

    // 5. Unemployed + employment -> employment / self-employment schemes (max 3)
    const unemployedProfile = {
      state: 'Karnataka',
      age: 24,
      occupation: 'unemployed',
      is_unemployed: true,
      needs_text: 'employment',
    };
    const unemployedRecs = recommendSchemes(schemes, unemployedProfile);
    assert.ok(unemployedRecs.length >= 2 && unemployedRecs.length <= 3);
    assert.ok(unemployedRecs.some((r) => r.scheme.slug === 'yuva-nidhi-karnataka'));
    assert.ok(!unemployedRecs.some((r) => ['karnataka-ssp-scholarships', 'shakti-karnataka', 'nsap'].includes(r.scheme.slug)));

    // 6. Request with no matching scheme -> empty recommendations & empty focused breakdown
    const noMatchProfile = {
      state: 'Karnataka',
      age: 29,
      needs_text: 'free laptop and international passport subsidy',
    };
    const noMatchRecs = recommendSchemes(schemes, noMatchProfile);
    assert.equal(noMatchRecs.length, 0);
    const noMatchFocused = evaluateFocusedSchemes(schemes, noMatchProfile, 5);
    assert.equal(noMatchFocused.length, 0);

    // HTTP API verification for /api/recommendations and /api/eligibility/check
    const apiRecRes = await fetch(`${baseUrl}/api/recommendations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile: studentProfile }),
    });
    assert.equal(apiRecRes.status, 200);
    const apiRecBody = (await apiRecRes.json()) as { recommendations: Array<{ scheme: { slug: string } }> };
    assert.ok(apiRecBody.recommendations.length <= 2);
    assert.ok(apiRecBody.recommendations.some((r) => r.scheme.slug === 'karnataka-ssp-scholarships'));

    const apiEligRes = await fetch(`${baseUrl}/api/eligibility/check`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile: studentProfile }),
    });
    assert.equal(apiEligRes.status, 200);
    const apiEligBody = (await apiEligRes.json()) as { evaluations: Array<{ scheme: { slug: string } }> };
    assert.ok(apiEligBody.evaluations.length <= 5);
    assert.ok(!apiEligBody.evaluations.some((e) => e.scheme.slug === 'gruha-lakshmi-karnataka'));
  });

  it('handles bilingual English & Kannada assistant queries grounded in expanded database', async () => {
    const schemes = dbInstance.listSchemes();

    const knRes = await runAssistantQuery({
      schemes,
      query: 'ನನಗೆ ರೈತರಿಗೆ ಇರುವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ತಿಳಿಸಿ',
      language: 'kn',
      useAi: false,
    });
    assert.equal(knRes.language, 'kn');
    assert.ok(knRes.matched_schemes.some((s) => s.slug === 'pm-kisan'));
    assert.ok(knRes.answer_kn.includes('pmkisan.gov.in'));

    const knSolarRes = await runAssistantQuery({
      schemes,
      query: 'ಸೌರ ಪಂಪ್ ಯೋಜನೆ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡಿ',
      language: 'kn',
      useAi: false,
    });
    assert.ok(knSolarRes.matched_schemes.some((s) => s.slug === 'pm-kusum'));

    const enMgnrega = await runAssistantQuery({
      schemes,
      query: 'How to apply for MGNREGA 100 days job card?',
      language: 'en',
      useAi: false,
    });
    assert.ok(enMgnrega.matched_schemes.some((s) => s.slug === 'mgnrega'));

    const enDocsRes = await runAssistantQuery({
      schemes,
      query: 'What documents are required for Gruha Lakshmi?',
      language: 'en',
      useAi: false,
    });
    assert.equal(enDocsRes.intent, 'document_inquiry');
    assert.ok(enDocsRes.matched_schemes.some((s) => s.slug === 'gruha-lakshmi-karnataka'));
    assert.ok(enDocsRes.answer_en.toLowerCase().includes('ration card'));

    // Rejects other individual Indian states honestly
    const outOfScope = await runAssistantQuery({
      schemes,
      query: 'Show schemes from Maharashtra state government',
      language: 'en',
      useAi: false,
    });
    assert.equal(outOfScope.intent, 'out_of_scope_state');
    assert.equal(outOfScope.matched_schemes.length, 0);
  });

  it('enforces admin authentication, bootstrap, CRUD, and CSV import validation', async () => {
    // Unauthenticated admin POST must fail with 401
    const unauthRes = await fetch(`${baseUrl}/api/admin/schemes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name_en: 'Blocked' }),
    });
    assert.equal(unauthRes.status, 401);

    // Bootstrap first-run admin password
    const bootRes = await fetch(`${baseUrl}/api/admin/bootstrap`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'SecureAdminPassword123' }),
    });
    assert.equal(bootRes.status, 201);
    const bootData = (await bootRes.json()) as { token: string };
    adminToken = bootData.token;
    assert.ok(adminToken);

    // Second bootstrap must fail
    const bootAgain = await fetch(`${baseUrl}/api/admin/bootstrap`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'AnotherPassword123' }),
    });
    assert.equal(bootAgain.status, 403);

    // CSV import: one valid Karnataka row + one invalid non-Karnataka row
    const csvPayload = [
      'slug,name_en,description_en,government_level,department_en,category,eligibility_summary_en,benefits_en,official_application_url,official_source_url,last_verified_date,verification_status',
      'test-ka-scheme,Karnataka Test Verified Record,Valid test record for CSV verification.,Karnataka State,Department of Testing,Social Welfare,Karnataka residents,Verified test benefit,https://sevasindhu.karnataka.gov.in/,https://karnataka.gov.in/,2026-01-15,needs_review',
      'bad-state-scheme,Other State Scheme,Should be rejected by scope validator.,Tamil Nadu,State Dept,Social Welfare,TN residents,Test,https://tn.gov.in/,https://tn.gov.in/,2026-01-15,needs_review',
    ].join('\n');

    const csvRes = await fetch(`${baseUrl}/api/admin/import-csv`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ csv_text: csvPayload }),
    });
    assert.equal(csvRes.status, 200);
    const csvSummary = (await csvRes.json()) as {
      imported_count: number;
      skipped_count: number;
      errors: Array<{ row: number }>;
    };
    assert.equal(csvSummary.imported_count, 1);
    assert.equal(csvSummary.skipped_count, 1);

    // Clean up imported record via DELETE
    const imported = dbInstance.getSchemeBySlug('test-ka-scheme');
    assert.ok(imported);
    const delRes = await fetch(`${baseUrl}/api/admin/schemes/${imported.id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(delRes.status, 200);
  });

  it('validates API error responses cleanly (400 on empty query / bad age)', async () => {
    const emptyQuery = await fetch(`${baseUrl}/api/assistant/query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: '   ', language: 'en' }),
    });
    assert.equal(emptyQuery.status, 400);

    const badAge = await fetch(`${baseUrl}/api/eligibility/check`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile: { age: -5 } }),
    });
    assert.equal(badAge.status, 400);

    const kgRes = await fetch(`${baseUrl}/api/knowledge-graph`);
    assert.equal(kgRes.status, 200);
    const kg = (await kgRes.json()) as { nodes: unknown[]; edges: unknown[] };
    assert.ok(kg.nodes.length > 0 && kg.edges.length > 0);
  });

  it('rejects duplicate CSV rows inside importSchemesFromCsv', () => {
    const dupCsv = [
      'slug,name_en,description_en,government_level,department_en,category,eligibility_summary_en,benefits_en,official_application_url,official_source_url,last_verified_date,verification_status',
      'pm-kisan,Pradhan Mantri Kisan Samman Nidhi (PM-KISAN),Duplicate test description.,Central,Ministry of Agriculture,Agriculture,Farmers,6000 per year,https://pmkisan.gov.in/,https://pmkisan.gov.in/,2026-01-15,verified',
    ].join('\n');
    const summary = importSchemesFromCsv(dbInstance, dupCsv);
    assert.equal(summary.imported_count, 0);
    assert.equal(summary.skipped_count, 1);
  });

  it('validates recommendation card URLs, all 26 scheme links, and EN/KN verification copy', () => {
    assert.equal(getSafeHttpUrl('https://pmkisan.gov.in/'), 'https://pmkisan.gov.in/');
    assert.equal(getSafeHttpUrl('http://example.gov.in/path'), 'http://example.gov.in/path');
    assert.equal(getSafeHttpUrl(''), null);
    assert.equal(getSafeHttpUrl(null), null);
    assert.equal(getSafeHttpUrl('javascript:alert(1)'), null);
    assert.equal(getSafeHttpUrl('/relative/path'), null);
    assert.equal(getSafeHttpUrl('not-a-valid-url'), null);
    assert.equal(getSafeHttpUrl('https://invalidhost'), null);

    const schemes = dbInstance.listSchemes();
    assert.equal(schemes.length, 26);
    for (const s of schemes) {
      assert.ok(
        getSafeHttpUrl(s.official_source_url),
        `Invalid official_source_url on ${s.slug}: ${s.official_source_url}`,
      );
      assert.ok(
        getSafeHttpUrl(s.official_application_url),
        `Invalid official_application_url on ${s.slug}: ${s.official_application_url}`,
      );
      assert.ok(['verified', 'partial', 'needs_review'].includes(s.verification_status));
    }

    for (const lang of ['en', 'kn'] as const) {
      const copy = UI_TEXT[lang];
      assert.ok(copy.viewOfficialSchemeDetails.trim().length > 0);
      assert.ok(copy.applyOfficialPortal.trim().length > 0);
      assert.ok(copy.officialLinkUnavailable.trim().length > 0);
      assert.ok(copy.statusVerified.trim().length > 0);
      assert.ok(copy.statusPartiallyVerified.trim().length > 0);
      assert.ok(copy.statusNeedsReview.trim().length > 0);
      assert.ok(copy.partialVerificationWarning.trim().length > 0);
    }
    assert.equal(UI_TEXT.en.viewOfficialSchemeDetails, 'View Official Scheme Details');
    assert.equal(UI_TEXT.en.applyOfficialPortal, 'Apply on Official Portal');
    assert.equal(UI_TEXT.en.officialLinkUnavailable, 'Official link currently unavailable');
    assert.equal(UI_TEXT.en.statusVerified, 'Verified');
    assert.equal(UI_TEXT.en.statusPartiallyVerified, 'Partially Verified');
    assert.equal(UI_TEXT.en.statusNeedsReview, 'Needs Review');
  });

  it('enforces auth and domain validation on Scheme Update Monitor endpoints and supports update review', async () => {
    const unauthRes = await fetch(`${baseUrl}/api/admin/monitor/sources`);
    assert.equal(unauthRes.status, 401);

    const invalidDomainRes = await fetch(`${baseUrl}/api/admin/monitor/sources`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        source_name: 'Non-Government Site',
        source_url: 'https://example.com/',
      }),
    });
    assert.equal(invalidDomainRes.status, 400);

    const insecureHttpRes = await fetch(`${baseUrl}/api/admin/monitor/sources`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        source_name: 'Insecure HTTP PIB',
        source_url: 'http://pib.gov.in/',
      }),
    });
    assert.equal(insecureHttpRes.status, 400);

    for (const src of [
      { source_name: 'Press Information Bureau (PIB)', source_url: 'https://pib.gov.in/' },
      { source_name: 'myScheme', source_url: 'https://www.myscheme.gov.in/' },
    ]) {
      const regRes = await fetch(`${baseUrl}/api/admin/monitor/sources`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(src),
      });
      assert.equal(regRes.status, 201);
    }

    const dupRes = await fetch(`${baseUrl}/api/admin/monitor/sources`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        source_name: 'Duplicate PIB',
        source_url: 'https://pib.gov.in/',
      }),
    });
    assert.equal(dupRes.status, 400);

    const listRes = await fetch(`${baseUrl}/api/admin/monitor/sources`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(listRes.status, 200);
    const listBody = (await listRes.json()) as {
      sources: Array<{ id: number; source_name: string; source_url: string }>;
    };
    assert.equal(listBody.sources.length, 2);

    // Seed a pending update candidate to verify listing and review/dismiss transitions
    const pibSource = listBody.sources.find((s) => s.source_url === 'https://pib.gov.in/');
    assert.ok(pibSource);
    const insertCandidate = dbInstance.db
      .prepare(
        `INSERT INTO scheme_update_candidates (source_id, source_title, source_url, content_hash, summary)
         VALUES (?, ?, ?, ?, ?)`,
      )
      .run(pibSource.id, 'PIB Test Scheme Update', 'https://pib.gov.in/', 'abc123hash', 'Test summary');
    const candidateId = Number(insertCandidate.lastInsertRowid);

    const updatesRes = await fetch(`${baseUrl}/api/admin/monitor/updates`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(updatesRes.status, 200);
    const updatesBody = (await updatesRes.json()) as {
      updates: Array<{ id: number; source_title: string; status: string }>;
    };
    assert.equal(updatesBody.updates.length, 1);
    assert.equal(updatesBody.updates[0].id, candidateId);

    const reviewRes = await fetch(`${baseUrl}/api/admin/monitor/updates/${candidateId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ status: 'reviewed' }),
    });
    assert.equal(reviewRes.status, 200);

    const afterUpdatesRes = await fetch(`${baseUrl}/api/admin/monitor/updates`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    const afterUpdatesBody = (await afterUpdatesRes.json()) as { updates: unknown[] };
    assert.equal(afterUpdatesBody.updates.length, 0);
  });
});
