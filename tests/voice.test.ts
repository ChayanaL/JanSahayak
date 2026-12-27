import assert from 'node:assert/strict';
import http from 'node:http';
import { after, beforeEach, describe, it } from 'node:test';
import { createJanSahayakApp } from '../server.ts';
import { JanSahayakDB } from '../server/db/database.ts';
import {
  extractAudioFromGnaniSse,
  splitTextForGnaniTts,
} from '../server/services/gnaniSpeech.ts';
import {
  encodeMonoWav16k,
  getBcp47Lang,
  inspectVoiceCapabilities,
  isKannadaVoice,
  mapSpeechError,
  pickLocalVoice,
  SpeechAudioController,
  type TtsPlaybackStatus,
  type TtsProviderId,
} from '../src/services/voiceService.ts';

function clearGnaniEnv() {
  delete process.env.GNANI_API_KEY;
  delete process.env.GNANI_TTS_ENDPOINT;
  delete process.env.GNANI_STT_ENDPOINT;
  delete process.env.GNANI_TTS_MODEL;
  delete process.env.GNANI_STT_MODEL;
  delete process.env.GNANI_TTS_KANNADA_VOICE;
  delete process.env.GNANI_TTS_ENGLISH_VOICE;
  delete process.env.GNANI_TTS_KANNADA_LANGUAGE;
  delete process.env.GNANI_TTS_ENGLISH_LANGUAGE;
}

describe('JanSahayak Gnani AI (Prisma STT & Timbre v2.5 TTS) Suite', () => {
  let activeServer: http.Server | null = null;
  let activeDb: JanSahayakDB | null = null;

  beforeEach(() => {
    clearGnaniEnv();
    delete (globalThis as { window?: unknown }).window;
    delete (globalThis as { navigator?: unknown }).navigator;
  });

  after(async () => {
    clearGnaniEnv();
    if (activeServer) {
      await new Promise<void>((resolve) => activeServer!.close(() => resolve()));
      activeServer = null;
    }
    if (activeDb) {
      activeDb.close();
      activeDb = null;
    }
  });

  async function bootTestServer(speechFetchImpl?: typeof fetch): Promise<string> {
    if (activeServer) {
      await new Promise<void>((resolve) => activeServer!.close(() => resolve()));
      activeServer = null;
    }
    if (activeDb) {
      activeDb.close();
      activeDb = null;
    }

    const { app, db } = createJanSahayakApp({ dbPath: ':memory:', speechFetchImpl });
    activeDb = db;
    return new Promise<string>((resolve) => {
      activeServer = app.listen(0, '127.0.0.1', () => {
        const addr = activeServer!.address();
        if (addr && typeof addr === 'object') {
          resolve(`http://127.0.0.1:${addr.port}`);
        }
      });
    });
  }

  it('reports honest unconfigured state and returns 503 when GNANI_API_KEY is missing', async () => {
    const baseUrl = await bootTestServer();
    const res = await fetch(`${baseUrl}/api/voice/capabilities`);
    assert.equal(res.status, 200);
    const caps = (await res.json()) as {
      gnaniConfigured: boolean;
      ttsProvider: string;
      sttProvider: string;
      ttsModel: string;
      sttModel: string;
      kannadaVoiceName: string;
      englishVoiceName: string;
      setupNotice: string;
    };
    assert.equal(caps.gnaniConfigured, false);
    assert.equal(caps.ttsProvider, 'none');
    assert.equal(caps.sttProvider, 'none');
    assert.equal(caps.ttsModel, 'timbre-v2.5');
    assert.equal(caps.sttModel, 'prisma-v2.5');
    assert.equal(caps.kannadaVoiceName, 'Saanvi');
    assert.equal(caps.englishVoiceName, 'Kaveri');
    assert.ok(caps.setupNotice.includes('GNANI_API_KEY'));

    const ttsRes = await fetch(`${baseUrl}/api/voice/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: 'ನಮಸ್ಕಾರ', language: 'kn' }),
    });
    assert.equal(ttsRes.status, 503);
    const ttsErr = (await ttsRes.json()) as { code: string };
    assert.equal(ttsErr.code, 'GNANI_UNCONFIGURED');

    const sttRes = await fetch(`${baseUrl}/api/voice/stt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ audioBase64: 'UklGRg==', mimeType: 'audio/wav', language: 'kn' }),
    });
    assert.equal(sttRes.status, 503);
    const sttErr = (await sttRes.json()) as { code: string };
    assert.equal(sttErr.code, 'GNANI_UNCONFIGURED');
  });

  it('completes end-to-end Kannada flow: WAV -> Gnani Prisma STT -> DB retrieval -> Gnani Timbre v2.5 TTS', async () => {
    process.env.GNANI_API_KEY = 'gnani-secret-test-key';

    const captured: {
      stt: {
        url: string;
        apiKey: string | null;
        model: string | null;
        languageCode: string | null;
        hasAudioBlob: boolean;
      } | null;
      tts: {
        url: string;
        apiKey: string | null;
        body: Record<string, unknown>;
      } | null;
    } = { stt: null, tts: null };

    const mockFetch: typeof fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input.toString();
      const headers = new Headers(init?.headers);
      const apiKey = headers.get('X-API-Key-ID');

      if (url.includes('/stt/v3')) {
        const form = init?.body as FormData;
        const audioEntry = form.get('audio_file');
        captured.stt = {
          url,
          apiKey,
          model: form.get('model') as string | null,
          languageCode: form.get('language_code') as string | null,
          hasAudioBlob: audioEntry instanceof Blob && audioEntry.size > 0,
        };
        return new Response(
          JSON.stringify({
            success: true,
            request_id: 'req-kn-1',
            transcript: 'ನನಗೆ ರೈತರಿಗೆ ಇರುವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ತಿಳಿಸಿ',
            model: 'prisma-v2.5',
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      }

      if (url.includes('/tts/inference')) {
        captured.tts = {
          url,
          apiKey,
          body: JSON.parse(String(init?.body)) as Record<string, unknown>,
        };
        return new Response(Buffer.from('FAKE_GNANI_TIMBRE_KN_MP3'), {
          status: 200,
          headers: { 'Content-Type': 'audio/mpeg' },
        });
      }

      return new Response('{}', { status: 404 });
    };

    const baseUrl = await bootTestServer(mockFetch);

    // 1. Kannada STT via Gnani Prisma
    const wavBytes = encodeMonoWav16k([new Float32Array([0.05, -0.05, 0.1, -0.1])], 16000);
    const sttRes = await fetch(`${baseUrl}/api/voice/stt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        audioBase64: Buffer.from(wavBytes).toString('base64'),
        mimeType: 'audio/wav',
        language: 'kn',
      }),
    });
    assert.equal(sttRes.status, 200);
    const sttBody = (await sttRes.json()) as {
      transcript: string;
      provider: string;
      languageCode: string;
    };
    assert.equal(sttBody.provider, 'gnani-prisma');
    assert.equal(sttBody.languageCode, 'kn-IN');
    assert.equal(sttBody.transcript, 'ನನಗೆ ರೈತರಿಗೆ ಇರುವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ತಿಳಿಸಿ');
    assert.ok(captured.stt);
    assert.equal(captured.stt.apiKey, 'gnani-secret-test-key');
    assert.equal(captured.stt.model, 'prisma-v2.5');
    assert.equal(captured.stt.languageCode, 'kn-IN');
    assert.equal(captured.stt.hasAudioBlob, true);

    // 2. Database-grounded JanSahayak assistant retrieval
    const assistantRes = await fetch(`${baseUrl}/api/assistant/query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: sttBody.transcript,
        language: 'kn',
        use_ai: false,
      }),
    });
    assert.equal(assistantRes.status, 200);
    const assistantBody = (await assistantRes.json()) as {
      answer_kn: string;
      matched_schemes: Array<{ slug: string }>;
    };
    assert.ok(assistantBody.matched_schemes.some((s) => s.slug === 'pm-kisan'));
    assert.ok(assistantBody.answer_kn.includes('pmkisan.gov.in'));

    // 3. Kannada TTS via Gnani Timbre v2.5 (Saanvi)
    const ttsRes = await fetch(`${baseUrl}/api/voice/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: assistantBody.answer_kn,
        language: 'kn',
      }),
    });
    assert.equal(ttsRes.status, 200);
    const ttsBody = (await ttsRes.json()) as {
      audioContent: string;
      audioSegments: string[];
      mimeType: string;
      provider: string;
      voiceName: string;
      languageCode: string;
    };
    assert.equal(ttsBody.provider, 'gnani-timbre-v2.5');
    assert.equal(ttsBody.voiceName, 'Saanvi');
    assert.equal(ttsBody.languageCode, 'kn-IN');
    assert.equal(ttsBody.mimeType, 'audio/mpeg');
    assert.equal(
      Buffer.from(ttsBody.audioContent, 'base64').toString('utf8'),
      'FAKE_GNANI_TIMBRE_KN_MP3',
    );
    assert.ok(captured.tts);
    assert.equal(captured.tts.apiKey, 'gnani-secret-test-key');
    assert.equal(captured.tts.body.model, 'timbre-v2.5');
    assert.equal(captured.tts.body.voice, 'Saanvi');
    assert.equal(captured.tts.body.language, 'kn-IN');
    assert.equal(captured.tts.body.text, assistantBody.answer_kn);
  });

  it('completes end-to-end Indian English flow: Gnani Prisma STT -> DB retrieval -> Gnani Timbre v2.5 TTS', async () => {
    process.env.GNANI_API_KEY = 'gnani-secret-test-key';

    const enCaptured: { body: Record<string, unknown> | null } = { body: null };
    const mockFetch: typeof fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url.includes('/stt/v3')) {
        const form = init?.body as FormData;
        assert.equal(form.get('language_code'), 'en-IN');
        return new Response(
          JSON.stringify({
            success: true,
            transcript: 'What documents are required for Gruha Lakshmi?',
            model: 'prisma-v2.5',
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      }
      enCaptured.body = JSON.parse(String(init?.body)) as Record<string, unknown>;
      return new Response(Buffer.from('FAKE_GNANI_EN_MP3'), {
        status: 200,
        headers: { 'Content-Type': 'audio/mpeg' },
      });
    };

    const baseUrl = await bootTestServer(mockFetch);

    const sttRes = await fetch(`${baseUrl}/api/voice/stt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ audioBase64: 'UklGRg==', mimeType: 'audio/wav', language: 'en' }),
    });
    assert.equal(sttRes.status, 200);
    const sttBody = (await sttRes.json()) as { transcript: string; languageCode: string };
    assert.equal(sttBody.languageCode, 'en-IN');

    const assistantRes = await fetch(`${baseUrl}/api/assistant/query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: sttBody.transcript, language: 'en', use_ai: false }),
    });
    assert.equal(assistantRes.status, 200);
    const assistantBody = (await assistantRes.json()) as { answer_en: string };
    assert.ok(assistantBody.answer_en.toLowerCase().includes('ration card'));

    const ttsRes = await fetch(`${baseUrl}/api/voice/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: assistantBody.answer_en, language: 'en' }),
    });
    assert.equal(ttsRes.status, 200);
    const ttsBody = (await ttsRes.json()) as { voiceName: string; languageCode: string };
    assert.equal(ttsBody.voiceName, 'Kaveri');
    assert.equal(ttsBody.languageCode, 'en-IN');
    assert.equal(enCaptured.body?.model, 'timbre-v2.5');
    assert.equal(enCaptured.body?.voice, 'Kaveri');
  });

  it('handles Gnani API credits, rate limit, timeout, and key errors safely without leaking secrets', async () => {
    process.env.GNANI_API_KEY = 'super-secret-gnani-key-value';

    let mode: 'credits' | 'ratelimit' | 'timeout' = 'credits';
    const mockFetch: typeof fetch = async () => {
      if (mode === 'credits') {
        return new Response(
          JSON.stringify({
            success: false,
            error: {
              type: 'FORBIDDEN',
              message: 'Insufficient credits for key super-secret-gnani-key-value.',
            },
          }),
          { status: 402, headers: { 'Content-Type': 'application/json' } },
        );
      }
      if (mode === 'ratelimit') {
        return new Response(
          JSON.stringify({
            detail: {
              error_code: 'RATE_LIMITED',
              message: 'Only 1 active request is allowed at a time.',
              status_code: 429,
            },
          }),
          { status: 429, headers: { 'Content-Type': 'application/json' } },
        );
      }
      const timeoutErr = new Error('The operation was aborted due to timeout');
      timeoutErr.name = 'TimeoutError';
      throw timeoutErr;
    };

    const baseUrl = await bootTestServer(mockFetch);

    // 402 Insufficient credits
    const creditsRes = await fetch(`${baseUrl}/api/voice/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: 'ನಮಸ್ಕಾರ', language: 'kn' }),
    });
    assert.equal(creditsRes.status, 402);
    const creditsBody = (await creditsRes.json()) as { error: string; code: string };
    assert.equal(creditsBody.code, 'GNANI_INSUFFICIENT_CREDITS');
    assert.ok(!creditsBody.error.includes('super-secret-gnani-key-value'));

    // 429 Rate limited
    mode = 'ratelimit';
    const rateRes = await fetch(`${baseUrl}/api/voice/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: 'ನಮಸ್ಕಾರ', language: 'kn' }),
    });
    assert.equal(rateRes.status, 429);
    const rateBody = (await rateRes.json()) as { code: string };
    assert.equal(rateBody.code, 'GNANI_RATE_LIMITED');

    // 504 Timeout
    mode = 'timeout';
    const timeoutRes = await fetch(`${baseUrl}/api/voice/stt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ audioBase64: 'UklGRg==', mimeType: 'audio/wav', language: 'kn' }),
    });
    assert.equal(timeoutRes.status, 504);
    const timeoutBody = (await timeoutRes.json()) as { code: string };
    assert.equal(timeoutBody.code, 'GNANI_TIMEOUT');
  });

  it('splits long responses under 2048 chars cleanly and encodes valid 16kHz RIFF WAV audio', () => {
    const longSentence = 'ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಪಿಎಂ-ಕಿಸಾನ್ ಯೋಜನೆಯಡಿ ರೈತರಿಗೆ ವಾರ್ಷಿಕ 6000 ರೂಪಾಯಿ ಸಹಾಯಧನ ಲಭ್ಯವಿದೆ. ';
    const longText = longSentence.repeat(40);
    const chunks = splitTextForGnaniTts(longText, 1950);
    assert.ok(chunks.length >= 2);
    assert.ok(chunks.every((c) => c.length <= 1950));

    const wav = encodeMonoWav16k([new Float32Array(480)], 48000);
    assert.equal(String.fromCharCode(...wav.slice(0, 4)), 'RIFF');
    assert.equal(String.fromCharCode(...wav.slice(8, 12)), 'WAVE');
  });

  it('prioritizes Gnani Timbre v2.5 independent of OS Kannada voices and falls back safely', async () => {
    assert.equal(getBcp47Lang('kn'), 'kn-IN');
    assert.equal(getBcp47Lang('en'), 'en-IN');
    assert.equal(isKannadaVoice({ lang: 'kn-IN', name: 'Local' }), true);

    // Browser has NO Kannada voice installed (only English)
    (globalThis as unknown as { window: Record<string, unknown> }).window = {
      speechSynthesis: {
        getVoices: () => [{ lang: 'en-US', name: 'Microsoft David' }],
        cancel: () => undefined,
      },
    };

    assert.equal(pickLocalVoice('kn'), null, 'Never fall back to English voice for Kannada');

    // With Gnani configured -> primary provider is gnani-timbre-v2.5 even with 0 local Kannada voices
    const capsGnani = inspectVoiceCapabilities('kn', {
      gnaniConfigured: true,
      ttsConfigured: true,
      sttConfigured: true,
      ttsProvider: 'gnani-timbre-v2.5',
      sttProvider: 'gnani-prisma',
      ttsModel: 'timbre-v2.5',
      sttModel: 'prisma-v2.5',
      kannadaVoiceName: 'Saanvi',
      englishVoiceName: 'Kaveri',
      kannadaTtsLanguage: 'kn-IN',
      englishTtsLanguage: 'en-IN',
      setupNotice: '',
    });
    assert.equal(capsGnani.activeTtsProvider, 'gnani-timbre-v2.5');
    assert.equal(capsGnani.kannadaSpeechAvailable, true);
    assert.ok(capsGnani.activeTtsVoiceLabel.includes('Saanvi'));

    // Without Gnani configured and no local Kannada voice -> unavailable with helpful message
    const controller = new SpeechAudioController();
    const statuses: TtsPlaybackStatus[] = [];
    const providers: TtsProviderId[] = [];
    let errText = '';

    await controller.speak(
      'ನಮಸ್ಕಾರ',
      'kn',
      {
        onStatusChange: (s) => statuses.push(s),
        onProviderInfo: (p) => providers.push(p),
        onError: (msg) => {
          errText = msg;
        },
      },
      {
        serverCaps: {
          gnaniConfigured: false,
          ttsConfigured: false,
          sttConfigured: false,
          ttsProvider: 'none',
          sttProvider: 'none',
          ttsModel: 'timbre-v2.5',
          sttModel: 'prisma-v2.5',
          kannadaVoiceName: 'Saanvi',
          englishVoiceName: 'Kaveri',
          kannadaTtsLanguage: 'kn-IN',
          englishTtsLanguage: 'en-IN',
          setupNotice: '',
        },
      },
    );

    assert.ok(providers.includes('unavailable'));
    assert.ok(statuses.includes('error'));
    assert.ok(errText.includes('GNANI_API_KEY'));

    // Mic error messages remain localized
    assert.ok(mapSpeechError('NotAllowedError', 'kn').includes('ಮೈಕ್ರೊಫೋನ್'));
    assert.ok(mapSpeechError('NotAllowedError', 'en').toLowerCase().includes('permission'));
  });

  it('extracts playable binary MP3 audio from Gnani SSE streaming responses (/api/v1/tts/sse)', async () => {
    process.env.GNANI_API_KEY = 'gnani-sse-test-key';
    process.env.GNANI_TTS_ENDPOINT = 'https://api.vachana.ai/api/v1/tts/sse';
    process.env.GNANI_TTS_KANNADA_VOICE = 'Trupti'; // mismatched English voice
    process.env.GNANI_TTS_ENGLISH_VOICE = 'rose'; // unsupported voice
    process.env.GNANI_TTS_KANNADA_LANGUAGE = 'kn'; // normalized to kn-IN

    const chunk1 = Buffer.from('MP3_CHUNK_ONE_').toString('base64');
    const chunk2 = Buffer.from('MP3_CHUNK_TWO').toString('base64');
    const ssePayload = [
      'event: start',
      'data: {"status": "streaming_started", "text": "ನಮಸ್ಕಾರ"}',
      '',
      'event: chunk',
      `data: {"chunk_index":1,"audio":"${chunk1}","is_final":false}`,
      '',
      'event: chunk',
      `data: {"chunk_index":2,"audio":"${chunk2}","is_final":false}`,
      '',
      'event: complete',
      'data: {"chunk_index":3,"audio":"","is_final":true}',
    ].join('\n');

    const parsed = extractAudioFromGnaniSse(ssePayload);
    assert.equal(parsed.mimeType, 'audio/mpeg');
    assert.equal(parsed.audioBuffer.toString('utf8'), 'MP3_CHUNK_ONE_MP3_CHUNK_TWO');

    const sentBodies: Array<Record<string, unknown>> = [];
    const mockFetch: typeof fetch = async (_url, init) => {
      sentBodies.push(JSON.parse(String(init?.body)) as Record<string, unknown>);
      return new Response(ssePayload, {
        status: 200,
        headers: { 'Content-Type': 'text/event-stream; charset=utf-8' },
      });
    };

    const baseUrl = await bootTestServer(mockFetch);

    // Capabilities should report warnings & safe normalized defaults
    const capsRes = await fetch(`${baseUrl}/api/voice/capabilities`);
    const caps = (await capsRes.json()) as {
      kannadaVoiceName: string;
      englishVoiceName: string;
      kannadaTtsLanguage: string;
      configWarnings: string[];
    };
    assert.equal(caps.kannadaVoiceName, 'Saanvi');
    assert.equal(caps.englishVoiceName, 'Kaveri');
    assert.equal(caps.kannadaTtsLanguage, 'kn-IN');
    assert.ok(caps.configWarnings.length >= 3);

    // Kannada TTS over SSE yields decoded binary audio, not raw SSE text
    const knTtsRes = await fetch(`${baseUrl}/api/voice/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: 'ನಮಸ್ಕಾರ ರೈತರೇ', language: 'kn' }),
    });
    assert.equal(knTtsRes.status, 200);
    const knTts = (await knTtsRes.json()) as {
      audioContent: string;
      voiceName: string;
      languageCode: string;
      mimeType: string;
    };
    assert.equal(knTts.voiceName, 'Saanvi');
    assert.equal(knTts.languageCode, 'kn-IN');
    assert.equal(knTts.mimeType, 'audio/mpeg');
    assert.equal(
      Buffer.from(knTts.audioContent, 'base64').toString('utf8'),
      'MP3_CHUNK_ONE_MP3_CHUNK_TWO',
    );
    assert.equal(sentBodies[0].voice, 'Saanvi');
    assert.equal(sentBodies[0].language, 'kn-IN');

    // English TTS falls back safely from unsupported "rose" to "Kaveri"
    const enTtsRes = await fetch(`${baseUrl}/api/voice/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: 'Hello citizen', language: 'en' }),
    });
    assert.equal(enTtsRes.status, 200);
    assert.equal(sentBodies[1].voice, 'Kaveri');
    assert.equal(sentBodies[1].language, 'en-IN');
  });
});
