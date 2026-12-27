import crypto from 'node:crypto';
import type { Language, ServerSpeechCapabilities } from '../../src/types/scheme.ts';

export interface GnaniSynthesizedSpeechResult {
  audioContent: string;
  audioSegments: string[];
  mimeType: string;
  provider: 'gnani-timbre-v2.5';
  voiceName: string;
  languageCode: string;
  warnings?: string[];
}

export interface GnaniTranscribedSpeechResult {
  transcript: string;
  confidence: number | null;
  provider: 'gnani-prisma';
  languageCode: string;
  detectedLanguageCode?: string;
}

export class GnaniApiError extends Error {
  readonly statusCode: number;
  readonly code: string;

  constructor(message: string, statusCode = 502, code = 'GNANI_API_ERROR') {
    super(message);
    this.name = 'GnaniApiError';
    this.statusCode = statusCode;
    this.code = code;
  }
}

type FetchLike = typeof fetch;

const DEFAULT_GNANI_TTS_ENDPOINT = 'https://api.vachana.ai/api/v1/tts/inference';
const DEFAULT_GNANI_STT_ENDPOINT = 'https://api.vachana.ai/stt/v3';
const GNANI_TTS_MAX_CHARS = 1950;
const GNANI_REQUEST_TIMEOUT_MS = 30_000;
const MAX_AUDIO_BYTES = 5 * 1024 * 1024;

// Documented and live-verified Gnani Timbre v2.5 voice catalog (docs.gnani.ai)
const TIMBRE_V25_KANNADA_VOICES = new Set(['Saanvi', 'Kavin']);
const TIMBRE_V25_ENGLISH_VOICES = new Set(['Kaveri', 'Trupti', 'Devika', 'Pranav', 'Shlok', 'Girish']);
const TIMBRE_V25_ALL_VOICES = new Set([
  'Nalini', 'Bhavna', 'Yashvi', 'Urmila', 'Jwala', 'Chitra', 'Ambuja', 'Deepak', 'Roopesh',
  'Vikrant', 'Hemraj', 'Jalaj', 'Omkar', 'Aarohi', 'Bhavini', 'Charvi', 'Eishani', 'Falguni',
  'Gauri', 'Iravati', 'Janaki', 'Kamakshi', 'Madhuri', 'Radhika', 'Shweta', 'Tanvi', 'Vidya',
  'Wamika', 'Yamini', 'Abhimanyu', 'Chirag', 'Deven', 'Farhan', 'Jatin', 'Kartik', 'Kaveri',
  'Trupti', 'Devika', 'Pranav', 'Shlok', 'Girish', 'Asmita', 'Trisha', 'Brinda', 'Vedika',
  'Noopur', 'Oviya', 'Parvati', 'Suhana', 'Lehara', 'Lavanya', 'Yukti', 'Varuni', 'Saanvi',
  'Kavin', 'Hansika', 'Reshma', 'Riyaan', 'Poorvi', 'Kirra', 'Dhruva', 'Falak', 'Veera',
  'Zahira', 'Ishaan', 'Mehuli', 'Zayan',
]);

function sanitizeErrorMessage(raw: string, apiKey?: string): string {
  let clean = raw.trim();
  if (apiKey && apiKey.length > 4) {
    clean = clean.split(apiKey).join('[REDACTED]');
  }
  return clean || 'Unexpected error communicating with Gnani AI.';
}

function resolveTimbreVoicesAndWarnings(): {
  ttsModel: string;
  sttModel: string;
  kannadaVoiceName: string;
  englishVoiceName: string;
  kannadaTtsLanguage: string;
  englishTtsLanguage: string;
  configWarnings: string[];
} {
  const ttsModel = process.env.GNANI_TTS_MODEL?.trim() || 'timbre-v2.5';
  const sttModel = process.env.GNANI_STT_MODEL?.trim() || 'prisma-v2.5';
  const rawKnVoice = process.env.GNANI_TTS_KANNADA_VOICE?.trim() || 'Saanvi';
  const rawEnVoice = process.env.GNANI_TTS_ENGLISH_VOICE?.trim() || 'Kaveri';
  const rawKnLang = process.env.GNANI_TTS_KANNADA_LANGUAGE?.trim() || 'kn-IN';
  const rawEnLang = process.env.GNANI_TTS_ENGLISH_LANGUAGE?.trim() || 'en-IN';
  const warnings: string[] = [];

  let kannadaVoiceName = rawKnVoice;
  let englishVoiceName = rawEnVoice;

  if (ttsModel === 'timbre-v2.5') {
    if (!TIMBRE_V25_ALL_VOICES.has(rawKnVoice)) {
      warnings.push(
        `GNANI_TTS_KANNADA_VOICE="${rawKnVoice}" is not supported by timbre-v2.5; using documented Kannada voice "Saanvi".`,
      );
      kannadaVoiceName = 'Saanvi';
    } else if (!TIMBRE_V25_KANNADA_VOICES.has(rawKnVoice)) {
      warnings.push(
        `GNANI_TTS_KANNADA_VOICE="${rawKnVoice}" is not a Kannada-optimized timbre-v2.5 voice (documented Kannada voices: Saanvi, Kavin); automatically using "Saanvi" for natural Kannada pronunciation.`,
      );
      kannadaVoiceName = 'Saanvi';
    }

    if (!TIMBRE_V25_ALL_VOICES.has(rawEnVoice)) {
      warnings.push(
        `GNANI_TTS_ENGLISH_VOICE="${rawEnVoice}" is not supported by timbre-v2.5; using documented English voice "Kaveri".`,
      );
      englishVoiceName = 'Kaveri';
    } else if (!TIMBRE_V25_ENGLISH_VOICES.has(rawEnVoice)) {
      warnings.push(
        `GNANI_TTS_ENGLISH_VOICE="${rawEnVoice}" is not an English-optimized timbre-v2.5 voice (recommended: Kaveri, Trupti, Devika, Pranav, Shlok, Girish).`,
      );
    }
  }

  // Gnani Timbre v2.5 OpenAPI schema requires BCP-47 "kn-IN" (not bare "kn")
  const kannadaTtsLanguage = rawKnLang === 'kn' ? 'kn-IN' : rawKnLang;
  if (rawKnLang === 'kn') {
    warnings.push(
      'GNANI_TTS_KANNADA_LANGUAGE="kn" normalized to "kn-IN" per Gnani Timbre v2.5 OpenAPI specification.',
    );
  }

  return {
    ttsModel,
    sttModel,
    kannadaVoiceName,
    englishVoiceName,
    kannadaTtsLanguage,
    englishTtsLanguage: rawEnLang,
    configWarnings: warnings,
  };
}

export function getGnaniSpeechCapabilities(): ServerSpeechCapabilities {
  const apiKey = process.env.GNANI_API_KEY?.trim();
  const gnaniConfigured = Boolean(apiKey);
  const resolved = resolveTimbreVoicesAndWarnings();

  return {
    gnaniConfigured,
    ttsConfigured: gnaniConfigured,
    sttConfigured: gnaniConfigured,
    ttsProvider: gnaniConfigured ? 'gnani-timbre-v2.5' : 'none',
    sttProvider: gnaniConfigured ? 'gnani-prisma' : 'none',
    ttsModel: resolved.ttsModel,
    sttModel: resolved.sttModel,
    kannadaVoiceName: resolved.kannadaVoiceName,
    englishVoiceName: resolved.englishVoiceName,
    kannadaTtsLanguage: resolved.kannadaTtsLanguage,
    englishTtsLanguage: resolved.englishTtsLanguage,
    configWarnings: resolved.configWarnings,
    setupNotice:
      'Set GNANI_API_KEY in server environment variables (.env / AI Studio Secrets) to enable Gnani Prisma STT (kn-IN / en-IN) and Gnani Timbre v2.5 TTS. Generate a key at https://app.gnani.ai/voice.',
  };
}

/**
 * Splits long text cleanly along sentence/newline boundaries so every TTS call
 * stays strictly within Gnani Timbre's 2,048-character request limit.
 */
export function splitTextForGnaniTts(text: string, maxChars = GNANI_TTS_MAX_CHARS): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];
  if (normalized.length <= maxChars) return [normalized];

  const sentences = normalized.split(/(?<=[.!?।])\s+/);
  const chunks: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    if (sentence.length > maxChars) {
      if (current) {
        chunks.push(current.trim());
        current = '';
      }
      let remaining = sentence;
      while (remaining.length > maxChars) {
        let cut = remaining.lastIndexOf(' ', maxChars);
        if (cut <= 0) cut = maxChars;
        chunks.push(remaining.slice(0, cut).trim());
        remaining = remaining.slice(cut).trim();
      }
      if (remaining) current = remaining;
      continue;
    }

    const candidate = current ? `${current} ${sentence}` : sentence;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) chunks.push(current.trim());
      current = sentence;
    }
  }

  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

/**
 * Parses Gnani's TTS SSE stream (`https://api.vachana.ai/api/v1/tts/sse`) into a single
 * playable binary audio buffer when GNANI_TTS_ENDPOINT points to `/tts/sse`.
 */
export function extractAudioFromGnaniSse(sseText: string): {
  audioBuffer: Buffer;
  mimeType: string;
} {
  const lines = sseText.split(/\r?\n/);
  const audioChunks: Buffer[] = [];
  let streamError: string | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line.startsWith('data:')) continue;
    const jsonPart = line.slice('data:'.length).trim();
    if (!jsonPart) continue;

    try {
      const evt = JSON.parse(jsonPart) as {
        audio?: string;
        error?: string;
        message?: string;
      };
      if (evt.error) {
        streamError = evt.message || evt.error;
      }
      if (typeof evt.audio === 'string' && evt.audio.length > 0) {
        audioChunks.push(Buffer.from(evt.audio, 'base64'));
      }
    } catch {
      // ignore non-JSON SSE keepalive/comment lines
    }
  }

  if (streamError && audioChunks.length === 0) {
    throw new GnaniApiError(`Gnani TTS stream error: ${streamError}`, 502, 'GNANI_SSE_ERROR');
  }

  if (audioChunks.length === 0) {
    throw new GnaniApiError(
      'Gnani TTS SSE stream returned no playable audio chunks.',
      502,
      'GNANI_EMPTY_AUDIO',
    );
  }

  // If the first chunk is a RIFF WAV header, strip 44-byte headers from subsequent chunks and update total size
  const first = audioChunks[0];
  if (
    first.byteLength > 44 &&
    first.subarray(0, 4).toString('ascii') === 'RIFF' &&
    first.subarray(8, 12).toString('ascii') === 'WAVE'
  ) {
    const pcmParts: Buffer[] = [first];
    for (let i = 1; i < audioChunks.length; i++) {
      const part = audioChunks[i];
      if (part.byteLength > 44 && part.subarray(0, 4).toString('ascii') === 'RIFF') {
        pcmParts.push(part.subarray(44));
      } else {
        pcmParts.push(part);
      }
    }
    const merged = Buffer.concat(pcmParts);
    merged.writeUInt32LE(merged.byteLength - 8, 4);
    merged.writeUInt32LE(merged.byteLength - 44, 40);
    return { audioBuffer: merged, mimeType: 'audio/wav' };
  }

  return { audioBuffer: Buffer.concat(audioChunks), mimeType: 'audio/mpeg' };
}

async function normalizeGnaniError(
  response: Response,
  apiKey?: string,
): Promise<GnaniApiError> {
  const rawText = await response.text().catch(() => '');
  let body: Record<string, unknown> = {};
  try {
    const parsed = JSON.parse(rawText);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      body = parsed as Record<string, unknown>;
    }
  } catch {
    // keep rawText fallback
  }

  let code: string | null = null;
  let message = rawText;

  const errObj = body.error;
  const detail = body.detail;

  if (errObj && typeof errObj === 'object' && !Array.isArray(errObj)) {
    const e = errObj as { type?: string; message?: string };
    code = e.type || null;
    message = e.message || message;
  } else if (Array.isArray(detail) && detail.length > 0) {
    const first = detail[0] as { type?: string; loc?: Array<string | number>; msg?: string };
    code = first.type || 'VALIDATION_ERROR';
    const loc = Array.isArray(first.loc) ? first.loc.join('.') : '';
    message = loc ? `${loc}: ${first.msg || 'Invalid parameter'}` : first.msg || message;
  } else if (detail && typeof detail === 'object') {
    const d = detail as { error_code?: string; message?: string };
    code = d.error_code || null;
    message = d.message || message;
  } else if (typeof body.code === 'string') {
    code = body.code;
    message = typeof body.message === 'string' ? body.message : message;
  } else if (typeof errObj === 'string') {
    code = errObj;
    message = typeof body.message === 'string' ? body.message : message;
  } else if (typeof body.message === 'string') {
    message = body.message;
  }

  const safeMsg = sanitizeErrorMessage(message || `HTTP ${response.status}`, apiKey);

  if (response.status === 401) {
    return new GnaniApiError(
      `Gnani authentication failed (${code || 'UNAUTHORIZED'}): Check GNANI_API_KEY on the server.`,
      401,
      code || 'GNANI_UNAUTHORIZED',
    );
  }

  if (response.status === 402 || (response.status === 403 && /credit/i.test(safeMsg))) {
    return new GnaniApiError(
      `Gnani AI credits exhausted or billing permission required (${safeMsg}).`,
      402,
      'GNANI_INSUFFICIENT_CREDITS',
    );
  }

  if (response.status === 403) {
    return new GnaniApiError(
      `Gnani API access denied: ${safeMsg}`,
      403,
      code || 'GNANI_FORBIDDEN',
    );
  }

  if (response.status === 429) {
    return new GnaniApiError(
      'Gnani AI rate limit reached (1 request/sec on standard plan). Please wait a moment and try again.',
      429,
      'GNANI_RATE_LIMITED',
    );
  }

  if (response.status === 504) {
    return new GnaniApiError(
      'Gnani AI request timed out. Please try a shorter query or try again.',
      504,
      'GNANI_TIMEOUT',
    );
  }

  return new GnaniApiError(
    `Gnani AI error (${response.status}): ${safeMsg}`,
    response.status >= 400 && response.status < 500 ? 400 : 502,
    code || 'GNANI_API_FAILED',
  );
}

export async function synthesizeGnaniSpeech(params: {
  text: string;
  language: Language;
  fetchImpl?: FetchLike;
}): Promise<GnaniSynthesizedSpeechResult> {
  const apiKey = process.env.GNANI_API_KEY?.trim();
  if (!apiKey) {
    throw new GnaniApiError(
      'GNANI_API_KEY is not configured on the server. Add GNANI_API_KEY to your environment secrets.',
      503,
      'GNANI_UNCONFIGURED',
    );
  }

  const chunks = splitTextForGnaniTts(params.text);
  if (chunks.length === 0) {
    throw new GnaniApiError('Text for speech synthesis cannot be empty.', 400, 'EMPTY_TEXT');
  }

  const caps = getGnaniSpeechCapabilities();
  const endpoint = process.env.GNANI_TTS_ENDPOINT?.trim() || DEFAULT_GNANI_TTS_ENDPOINT;
  const fetchImpl = params.fetchImpl ?? fetch;

  const voiceName = params.language === 'kn' ? caps.kannadaVoiceName : caps.englishVoiceName;
  const languageCode =
    params.language === 'kn' ? caps.kannadaTtsLanguage : caps.englishTtsLanguage;

  const audioSegments: string[] = [];
  let detectedMimeType = 'audio/mpeg';

  for (const chunk of chunks) {
    const requestId = crypto.randomUUID();
    let response: Response;
    try {
      response = await fetchImpl(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key-ID': apiKey,
          'X-API-Request-ID': requestId,
        },
        body: JSON.stringify({
          text: chunk,
          voice: voiceName,
          model: caps.ttsModel,
          language: languageCode,
          audio_config: {
            container: 'mp3',
            sample_rate: 24000,
            bitrate: '128k',
          },
        }),
        signal: AbortSignal.timeout(GNANI_REQUEST_TIMEOUT_MS),
      });
    } catch (err) {
      if (err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError')) {
        throw new GnaniApiError(
          'Gnani Timbre TTS timed out after 30 seconds.',
          504,
          'GNANI_TIMEOUT',
        );
      }
      const detail = sanitizeErrorMessage(err instanceof Error ? err.message : 'Network error', apiKey);
      throw new GnaniApiError(`Gnani Timbre TTS request failed: ${detail}`, 502, 'GNANI_NETWORK_ERROR');
    }

    if (!response.ok) {
      throw await normalizeGnaniError(response, apiKey);
    }

    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    const rawBuf = Buffer.from(await response.arrayBuffer());
    if (rawBuf.byteLength === 0) {
      throw new GnaniApiError(
        'Gnani Timbre TTS returned an empty audio stream.',
        502,
        'GNANI_EMPTY_AUDIO',
      );
    }

    const textPrefix = rawBuf.subarray(0, 64).toString('utf8').trimStart();
    if (
      contentType.includes('text/event-stream') ||
      textPrefix.startsWith('event:') ||
      textPrefix.startsWith('data:')
    ) {
      const sseParsed = extractAudioFromGnaniSse(rawBuf.toString('utf8'));
      detectedMimeType = sseParsed.mimeType;
      audioSegments.push(sseParsed.audioBuffer.toString('base64'));
    } else if (contentType.includes('application/json') || textPrefix.startsWith('{')) {
      // Defensive handling if a gateway returns JSON error/metadata with 200 status
      throw new GnaniApiError(
        `Gnani TTS returned unexpected JSON instead of audio: ${sanitizeErrorMessage(textPrefix, apiKey)}`,
        502,
        'GNANI_UNEXPECTED_RESPONSE',
      );
    } else {
      if (contentType.includes('audio/wav')) detectedMimeType = 'audio/wav';
      else if (contentType.includes('audio/ogg')) detectedMimeType = 'audio/ogg';
      else detectedMimeType = 'audio/mpeg';
      audioSegments.push(rawBuf.toString('base64'));
    }
  }

  return {
    audioContent: audioSegments[0],
    audioSegments,
    mimeType: detectedMimeType,
    provider: 'gnani-timbre-v2.5',
    voiceName,
    languageCode,
    warnings: caps.configWarnings?.length ? caps.configWarnings : undefined,
  };
}

function resolveAudioFormat(mimeType: string): { ext: string; normalizedMime: string } {
  const lower = (mimeType || '').toLowerCase();
  if (lower.includes('mp3') || lower.includes('mpeg')) return { ext: 'mp3', normalizedMime: 'audio/mpeg' };
  if (lower.includes('ogg')) return { ext: 'ogg', normalizedMime: 'audio/ogg' };
  if (lower.includes('flac')) return { ext: 'flac', normalizedMime: 'audio/flac' };
  if (lower.includes('aac')) return { ext: 'aac', normalizedMime: 'audio/aac' };
  if (lower.includes('m4a') || lower.includes('mp4')) return { ext: 'm4a', normalizedMime: 'audio/mp4' };
  return { ext: 'wav', normalizedMime: 'audio/wav' };
}

export async function transcribeGnaniSpeech(params: {
  audioBase64: string;
  mimeType: string;
  language: Language;
  fetchImpl?: FetchLike;
}): Promise<GnaniTranscribedSpeechResult> {
  const apiKey = process.env.GNANI_API_KEY?.trim();
  if (!apiKey) {
    throw new GnaniApiError(
      'GNANI_API_KEY is not configured on the server. Add GNANI_API_KEY to your environment secrets.',
      503,
      'GNANI_UNCONFIGURED',
    );
  }

  if (!params.audioBase64 || params.audioBase64.trim().length === 0) {
    throw new GnaniApiError('Recorded audio data is required.', 400, 'EMPTY_AUDIO');
  }

  const audioBuffer = Buffer.from(params.audioBase64, 'base64');
  if (audioBuffer.byteLength === 0) {
    throw new GnaniApiError('Decoded audio recording is empty.', 400, 'EMPTY_AUDIO');
  }
  if (audioBuffer.byteLength > MAX_AUDIO_BYTES) {
    throw new GnaniApiError('Recorded audio exceeds 5 MB limit (max 30 seconds).', 413, 'AUDIO_TOO_LARGE');
  }

  const caps = getGnaniSpeechCapabilities();
  const endpoint = process.env.GNANI_STT_ENDPOINT?.trim() || DEFAULT_GNANI_STT_ENDPOINT;
  const fetchImpl = params.fetchImpl ?? fetch;
  const languageCode = params.language === 'kn' ? 'kn-IN' : 'en-IN';
  const { ext, normalizedMime } = resolveAudioFormat(params.mimeType);

  const form = new FormData();
  form.append('audio_file', new Blob([audioBuffer], { type: normalizedMime }), `recording.${ext}`);
  form.append('model', caps.sttModel);
  form.append('language_code', languageCode);
  form.append('format', 'transcribe');

  let response: Response;
  try {
    response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'X-API-Key-ID': apiKey,
        'X-API-Request-ID': crypto.randomUUID(),
      },
      body: form,
      signal: AbortSignal.timeout(GNANI_REQUEST_TIMEOUT_MS),
    });
  } catch (err) {
    if (err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError')) {
      throw new GnaniApiError(
        'Gnani Prisma STT timed out after 30 seconds.',
        504,
        'GNANI_TIMEOUT',
      );
    }
    const detail = sanitizeErrorMessage(err instanceof Error ? err.message : 'Network error', apiKey);
    throw new GnaniApiError(`Gnani Prisma STT request failed: ${detail}`, 502, 'GNANI_NETWORK_ERROR');
  }

  if (!response.ok) {
    throw await normalizeGnaniError(response, apiKey);
  }

  const data = (await response.json().catch(() => ({}))) as {
    success?: boolean;
    transcript?: string;
    detected_language_code?: string;
    error?: { type?: string; message?: string };
  };

  if (data.success === false) {
    throw new GnaniApiError(
      sanitizeErrorMessage(data.error?.message || 'Gnani Prisma transcription failed.', apiKey),
      502,
      data.error?.type || 'GNANI_STT_FAILED',
    );
  }

  const transcript = (data.transcript || '').trim();
  if (!transcript) {
    throw new GnaniApiError(
      params.language === 'kn'
        ? 'ಧ್ವನಿ ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಮಾತನಾಡಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.'
        : 'No speech could be transcribed from the recording. Please speak clearly or type your question.',
      422,
      'GNANI_NO_SPEECH',
    );
  }

  return {
    transcript,
    confidence: null,
    provider: 'gnani-prisma',
    languageCode,
    detectedLanguageCode: data.detected_language_code,
  };
}
