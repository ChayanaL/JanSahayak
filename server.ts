import 'dotenv/config';
import crypto from 'node:crypto';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { JanSahayakDB } from './server/db/database.ts';
import { runAssistantQuery } from './server/services/assistant.ts';
import { importSchemesFromCsv, validateSchemeInput } from './server/services/csvImporter.ts';
import { evaluateSchemeEligibility } from './server/services/eligibility.ts';
import { evaluateFocusedSchemes, recommendSchemes } from './server/services/recommender.ts';
import { findRelatedSchemes } from './server/services/retrieval.ts';
import {
  getGnaniSpeechCapabilities,
  GnaniApiError,
  synthesizeGnaniSpeech,
  transcribeGnaniSpeech,
} from './server/services/gnaniSpeech.ts';
import type { CitizenProfile, Language, SchemeInput } from './src/types/scheme.ts';

export interface AppServerOptions {
  dbPath?: string;
  speechFetchImpl?: typeof fetch;
}

export function createJanSahayakApp(options?: AppServerOptions) {
  const app = express();
  const db = new JanSahayakDB(options?.dbPath);
  db.seedIfEmpty();

  const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
  const activeSessions = new Map<string, { username: string; expiresAt: number }>();

  app.set('trust proxy', true);
  app.use(express.json({ limit: '6mb' }));

  // Clean expired sessions periodically
  function signToken(rawToken: string): string {
    return crypto.createHmac('sha256', SESSION_SECRET).update(rawToken).digest('hex');
  }

  function createSession(username: string): string {
    const raw = crypto.randomBytes(24).toString('hex');
    const token = `${raw}.${signToken(raw)}`;
    activeSessions.set(token, {
      username,
      expiresAt: Date.now() + 8 * 60 * 60 * 1000,
    });
    return token;
  }

  function verifyOrigin(req: Request): boolean {
    const origin = req.headers.origin;
    if (!origin) return true; // same-origin / non-browser curl / test
    try {
      const originHost = new URL(origin).host;
      const forwardedHost = (req.headers['x-forwarded-host'] as string | undefined) || req.headers.host;
      if (!forwardedHost) return false;
      return originHost === forwardedHost;
    } catch {
      return false;
    }
  }

  function requireAdmin(req: Request, res: Response, next: NextFunction) {
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method) && !verifyOrigin(req)) {
      res.status(403).json({ error: 'Origin mismatch rejected.' });
      return;
    }
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Administrator authentication required.' });
      return;
    }
    const token = authHeader.slice('Bearer '.length).trim();
    const parts = token.split('.');
    if (parts.length !== 2 || signToken(parts[0]) !== parts[1]) {
      res.status(401).json({ error: 'Invalid session token.' });
      return;
    }
    const session = activeSessions.get(token);
    if (!session || session.expiresAt < Date.now()) {
      activeSessions.delete(token);
      res.status(401).json({ error: 'Session expired. Please sign in again.' });
      return;
    }
    next();
  }

  // --- Public Citizen Endpoints ---

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, schemesCount: db.listSchemes().length });
  });

  app.get('/api/voice/capabilities', (_req, res) => {
    res.json(getGnaniSpeechCapabilities());
  });

  app.post('/api/voice/tts', async (req, res) => {
    const body = (req.body || {}) as { text?: string; language?: Language };
    if (typeof body.text !== 'string' || body.text.trim().length === 0) {
      res.status(400).json({ error: 'Text is required for speech synthesis.' });
      return;
    }
    const language: Language = body.language === 'kn' ? 'kn' : 'en';
    const caps = getGnaniSpeechCapabilities();
    if (!caps.gnaniConfigured) {
      res.status(503).json({
        error: 'Gnani AI is not configured on the server. Set GNANI_API_KEY in environment variables.',
        code: 'GNANI_UNCONFIGURED',
      });
      return;
    }

    try {
      const audio = await synthesizeGnaniSpeech({
        text: body.text,
        language,
        fetchImpl: options?.speechFetchImpl,
      });
      res.json(audio);
    } catch (err) {
      if (err instanceof GnaniApiError) {
        res.status(err.statusCode).json({ error: err.message, code: err.code });
        return;
      }
      res.status(502).json({
        error: err instanceof Error ? err.message : 'Gnani Timbre TTS request failed.',
        code: 'GNANI_TTS_FAILED',
      });
    }
  });

  app.post('/api/voice/stt', async (req, res) => {
    const body = (req.body || {}) as {
      audioBase64?: string;
      mimeType?: string;
      language?: Language;
    };
    if (typeof body.audioBase64 !== 'string' || body.audioBase64.trim().length === 0) {
      res.status(400).json({ error: 'Recorded audioBase64 payload is required.' });
      return;
    }
    const language: Language = body.language === 'kn' ? 'kn' : 'en';
    const caps = getGnaniSpeechCapabilities();
    if (!caps.gnaniConfigured) {
      res.status(503).json({
        error: 'Gnani AI is not configured on the server. Set GNANI_API_KEY in environment variables.',
        code: 'GNANI_UNCONFIGURED',
      });
      return;
    }

    try {
      const result = await transcribeGnaniSpeech({
        audioBase64: body.audioBase64,
        mimeType: body.mimeType || 'audio/wav',
        language,
        fetchImpl: options?.speechFetchImpl,
      });
      res.json(result);
    } catch (err) {
      if (err instanceof GnaniApiError) {
        res.status(err.statusCode).json({ error: err.message, code: err.code });
        return;
      }
      res.status(502).json({
        error: err instanceof Error ? err.message : 'Gnani Prisma STT request failed.',
        code: 'GNANI_STT_FAILED',
      });
    }
  });

  app.get('/api/schemes', (req, res) => {
    const search = typeof req.query.search === 'string' ? req.query.search : undefined;
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    const level = typeof req.query.level === 'string' ? req.query.level : undefined;
    const verification_status =
      typeof req.query.verification_status === 'string' ? req.query.verification_status : undefined;

    const schemes = db.listSchemes({ search, category, level, verification_status });
    res.json({ schemes });
  });

  app.get('/api/schemes/:id', (req, res) => {
    const idParam = req.params.id;
    const numericId = Number(idParam);
    const scheme = Number.isInteger(numericId)
      ? db.getSchemeById(numericId)
      : db.getSchemeBySlug(idParam);

    if (!scheme) {
      res.status(404).json({ error: 'Scheme not found.' });
      return;
    }

    const allSchemes = db.listSchemes();
    const related = findRelatedSchemes(allSchemes, scheme, 3);
    res.json({ scheme, related });
  });

  app.post('/api/eligibility/check', (req, res) => {
    const body = req.body as { profile?: CitizenProfile; scheme_id?: number };
    if (!body || !body.profile) {
      res.status(400).json({ error: 'Citizen profile object is required.' });
      return;
    }
    const profile = body.profile;
    if (profile.age !== undefined && profile.age !== null && (profile.age < 0 || profile.age > 120)) {
      res.status(400).json({ error: 'Age must be between 0 and 120.' });
      return;
    }
    if (profile.annual_income !== undefined && profile.annual_income !== null && profile.annual_income < 0) {
      res.status(400).json({ error: 'Annual income cannot be negative.' });
      return;
    }

    if (body.scheme_id) {
      const scheme = db.getSchemeById(Number(body.scheme_id));
      if (!scheme) {
        res.status(404).json({ error: 'Scheme not found.' });
        return;
      }
      res.json({ evaluations: [evaluateSchemeEligibility(scheme, profile)] });
      return;
    }

    const schemes = db.listSchemes();
    const evaluations = evaluateFocusedSchemes(schemes, profile, 5);
    res.json({ evaluations });
  });

  app.post('/api/recommendations', (req, res) => {
    const body = req.body as { profile?: CitizenProfile; limit?: number };
    if (!body || !body.profile) {
      res.status(400).json({ error: 'Citizen profile object is required.' });
      return;
    }
    const schemes = db.listSchemes();
    const requestedLimit = Number(body.limit);
    const limit = Number.isFinite(requestedLimit) && requestedLimit > 0 ? Math.min(requestedLimit, 3) : 3;
    const recommendations = recommendSchemes(schemes, body.profile, limit);
    res.json({ recommendations });
  });

  app.post('/api/assistant/query', async (req, res) => {
    const body = req.body as {
      query?: string;
      language?: Language;
      profile?: CitizenProfile;
      use_ai?: boolean;
    };

    if (!body || typeof body.query !== 'string' || body.query.trim().length === 0) {
      res.status(400).json({ error: 'Query text is required.' });
      return;
    }
    if (body.query.trim().length > 600) {
      res.status(400).json({ error: 'Query is too long (maximum 600 characters).' });
      return;
    }

    const language: Language = body.language === 'kn' ? 'kn' : 'en';
    const schemes = db.listSchemes();
    const result = await runAssistantQuery({
      schemes,
      query: body.query,
      language,
      profile: body.profile,
      useAi: body.use_ai !== false,
    });

    res.json(result);
  });

  app.get('/api/knowledge-graph', (_req, res) => {
    res.json(db.buildKnowledgeGraph());
  });

  // --- Admin Auth & Management Endpoints ---

  app.get('/api/admin/auth-status', (_req, res) => {
    const envConfigured = Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0);
    const dbClaimed = db.hasAdminUser();
    res.json({
      configured: envConfigured || dbClaimed,
      needs_bootstrap: !envConfigured && !dbClaimed,
      env_override: envConfigured,
    });
  });

  app.post('/api/admin/bootstrap', (req, res) => {
    if (!verifyOrigin(req)) {
      res.status(403).json({ error: 'Origin mismatch rejected.' });
      return;
    }
    const envPass = process.env.ADMIN_PASSWORD?.trim();
    if (envPass || db.hasAdminUser()) {
      res.status(403).json({ error: 'Administrator credentials are already configured.' });
      return;
    }
    const { password } = (req.body || {}) as { password?: string };
    if (!password || password.length < 8) {
      res.status(400).json({ error: 'Choose an administrator password with at least 8 characters.' });
      return;
    }
    db.createAdminUser('admin', password);
    const token = createSession('admin');
    res.status(201).json({ token, username: 'admin' });
  });

  app.post('/api/admin/login', (req, res) => {
    if (!verifyOrigin(req)) {
      res.status(403).json({ error: 'Origin mismatch rejected.' });
      return;
    }
    const { password } = (req.body || {}) as { password?: string };
    if (!password) {
      res.status(400).json({ error: 'Password is required.' });
      return;
    }

    const envPass = process.env.ADMIN_PASSWORD?.trim();
    let valid = false;
    if (envPass) {
      const a = Buffer.from(password);
      const b = Buffer.from(envPass);
      valid = a.length === b.length && crypto.timingSafeEqual(a, b);
    } else if (db.hasAdminUser()) {
      valid = db.verifyAdminPassword(password, 'admin');
    } else {
      res.status(403).json({ error: 'Admin password has not been claimed yet. Complete first-run setup.' });
      return;
    }

    if (!valid) {
      res.status(401).json({ error: 'Invalid administrator password.' });
      return;
    }

    const token = createSession('admin');
    res.json({ token, username: 'admin' });
  });

  app.post('/api/admin/logout', requireAdmin, (req, res) => {
    const token = req.headers.authorization?.slice('Bearer '.length).trim();
    if (token) activeSessions.delete(token);
    res.json({ ok: true });
  });

  app.post('/api/admin/schemes', requireAdmin, (req, res) => {
    const input = req.body as SchemeInput;
    const validationError = validateSchemeInput(input);
    if (validationError) {
      res.status(400).json({ error: validationError });
      return;
    }
    try {
      const created = db.createScheme(input);
      res.status(201).json({ scheme: created });
    } catch (err) {
      res.status(409).json({ error: err instanceof Error ? err.message : 'Unable to create scheme.' });
    }
  });

  app.put('/api/admin/schemes/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid scheme ID.' });
      return;
    }
    const existing = db.getSchemeById(id);
    if (!existing) {
      res.status(404).json({ error: 'Scheme not found.' });
      return;
    }
    const merged = { ...existing, ...(req.body as Partial<SchemeInput>) };
    const validationError = validateSchemeInput(merged);
    if (validationError) {
      res.status(400).json({ error: validationError });
      return;
    }
    const updated = db.updateScheme(id, req.body as Partial<SchemeInput>);
    res.json({ scheme: updated });
  });

  app.delete('/api/admin/schemes/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      res.status(400).json({ error: 'Invalid scheme ID.' });
      return;
    }
    const deleted = db.deleteScheme(id);
    if (!deleted) {
      res.status(404).json({ error: 'Scheme not found.' });
      return;
    }
    res.json({ ok: true });
  });

  app.post('/api/admin/import-csv', requireAdmin, (req, res) => {
    const { csv_text } = (req.body || {}) as { csv_text?: string };
    if (!csv_text || typeof csv_text !== 'string') {
      res.status(400).json({ error: 'csv_text payload is required.' });
      return;
    }
    const summary = importSchemesFromCsv(db, csv_text);
    res.json(summary);
  });

  return { app, db };
}

async function startServer() {
  const { app } = createJanSahayakApp();
  const port = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

 app.listen(port, '0.0.0.0', () => {
  const url = `http://localhost:${port}`;
  console.log(`JanSahayak server running on ${url}`);

  if (process.env.NODE_ENV !== 'production') {
    import('node:child_process').then(({ exec }) => {
      exec(`start "" "${url}"`);
    });
  }
});
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename)) {
  startServer().catch((err) => {
    console.error('Failed to start JanSahayak server:', err);
    process.exit(1);
  });
}
