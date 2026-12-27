import type { Language, ServerSpeechCapabilities } from '../types/scheme.ts';
import { requestCloudStt, requestCloudTts } from './api.ts';

export type TtsProviderId = 'gnani-timbre-v2.5' | 'local-browser' | 'unavailable';
export type TtsPlaybackStatus = 'idle' | 'generating' | 'playing' | 'paused' | 'error';
export type MicStatus =
  | 'idle'
  | 'requesting'
  | 'listening'
  | 'recording_gnani'
  | 'transcribing_gnani'
  | 'denied'
  | 'unsupported'
  | 'error';

export interface VoiceCapabilities {
  sttSupported: boolean;
  gnaniSttSupported: boolean;
  ttsSupported: boolean;
  voicesLoaded: boolean;
  hasLocalKannadaVoice: boolean;
  hasLocalEnglishVoice: boolean;
  localVoiceName: string | null;
  activeTtsProvider: TtsProviderId;
  activeTtsVoiceLabel: string;
  kannadaSpeechAvailable: boolean;
  englishSpeechAvailable: boolean;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
  message?: string;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

export function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export function getBcp47Lang(lang: Language): string {
  return lang === 'kn' ? 'kn-IN' : 'en-IN';
}

export function isKannadaVoice(voice: Pick<SpeechSynthesisVoice, 'lang' | 'name'>): boolean {
  const l = (voice.lang || '').toLowerCase();
  const n = (voice.name || '').toLowerCase();
  return l === 'kn-in' || l.startsWith('kn-') || l === 'kn' || n.includes('kannada');
}

export function isEnglishVoice(voice: Pick<SpeechSynthesisVoice, 'lang' | 'name'>): boolean {
  const l = (voice.lang || '').toLowerCase();
  return l === 'en-in' || l.startsWith('en-') || l === 'en';
}

export function pickLocalVoice(lang: Language): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  if (lang === 'kn') {
    // STRICT: Only return a genuine Kannada voice if used as secondary fallback.
    return (
      voices.find((v) => v.lang.toLowerCase() === 'kn-in') ||
      voices.find((v) => isKannadaVoice(v)) ||
      null
    );
  }

  return (
    voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
    voices.find((v) => isEnglishVoice(v)) ||
    null
  );
}

export function inspectVoiceCapabilities(
  lang: Language,
  serverCaps?: ServerSpeechCapabilities | null,
): VoiceCapabilities {
  const sttSupported = Boolean(getSpeechRecognitionConstructor());
  const audioCaptureSupported =
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof window !== 'undefined' &&
    Boolean(
      window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext,
    );
  const gnaniConfigured = Boolean(serverCaps?.gnaniConfigured);
  const gnaniSttSupported = Boolean(audioCaptureSupported && gnaniConfigured);

  const ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const voices = ttsSupported ? window.speechSynthesis.getVoices() : [];
  const hasLocalKannadaVoice = voices.some((v) => isKannadaVoice(v));
  const hasLocalEnglishVoice = voices.some((v) => isEnglishVoice(v));
  const localBest = pickLocalVoice(lang);
  const localVoiceName = localBest ? `${localBest.name} (${localBest.lang})` : null;

  const kannadaSpeechAvailable = gnaniConfigured || hasLocalKannadaVoice;
  const englishSpeechAvailable = gnaniConfigured || hasLocalEnglishVoice;

  let activeTtsProvider: TtsProviderId = 'unavailable';
  let activeTtsVoiceLabel =
    lang === 'kn'
      ? 'Unavailable (configure GNANI_API_KEY on server)'
      : 'Unavailable (configure GNANI_API_KEY on server)';

  // Primary TTS path: Gnani Timbre v2.5 whenever GNANI_API_KEY is configured,
  // independent of OS/browser-installed Kannada voices.
  if (gnaniConfigured && serverCaps) {
    activeTtsProvider = 'gnani-timbre-v2.5';
    activeTtsVoiceLabel =
      lang === 'kn'
        ? `Gnani Timbre v2.5: ${serverCaps.kannadaVoiceName} (${serverCaps.kannadaTtsLanguage})`
        : `Gnani Timbre v2.5: ${serverCaps.englishVoiceName} (${serverCaps.englishTtsLanguage})`;
  } else if (lang === 'kn' && hasLocalKannadaVoice && localVoiceName) {
    activeTtsProvider = 'local-browser';
    activeTtsVoiceLabel = `Browser Fallback: ${localVoiceName}`;
  } else if (lang === 'en' && hasLocalEnglishVoice && localVoiceName) {
    activeTtsProvider = 'local-browser';
    activeTtsVoiceLabel = `Browser Fallback: ${localVoiceName}`;
  }

  return {
    sttSupported,
    gnaniSttSupported,
    ttsSupported,
    voicesLoaded: voices.length > 0,
    hasLocalKannadaVoice,
    hasLocalEnglishVoice,
    localVoiceName,
    activeTtsProvider,
    activeTtsVoiceLabel,
    kannadaSpeechAvailable,
    englishSpeechAvailable,
  };
}

export function mapSpeechError(errorCode: string, lang: Language): string {
  if (lang === 'kn') {
    switch (errorCode) {
      case 'not-allowed':
      case 'service-not-allowed':
      case 'NotAllowedError':
        return 'ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.';
      case 'no-speech':
        return 'ಯಾವುದೇ ಧ್ವನಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟವಾಗಿ ಮತ್ತೆ ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.';
      case 'audio-capture':
      case 'NotFoundError':
        return 'ಸಾಧನದಲ್ಲಿ ಮೈಕ್ರೊಫೋನ್ ಪತ್ತೆಯಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಟೈಪ್ ಮಾಡಿ ಕೇಳಿ.';
      case 'network':
        return 'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಗೆ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕದ ಅಗತ್ಯವಿದೆ. ದಯವಿಟ್ಟು ನೆಟ್‌ವರ್ಕ್ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.';
      case 'language-not-supported':
        return 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ (kn-IN) ಬೆಂಬಲಿತವಾಗಿಲ್ಲ. Gnani Prisma STT ಅಥವಾ ಕೆಳಗಿನ ಟೈಪಿಂಗ್ ಬಳಸಿ.';
      default:
        return 'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯಲ್ಲಿ ತಾಂತ್ರಿಕ ದೋಷ ಉಂಟಾಗಿದೆ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ ಕೇಳಿ.';
    }
  }

  switch (errorCode) {
    case 'not-allowed':
    case 'service-not-allowed':
    case 'NotAllowedError':
      return 'Microphone permission was denied. Please enable microphone access in browser settings or use the text input below.';
    case 'no-speech':
      return 'No speech was detected. Please speak clearly near your microphone or type your question below.';
    case 'audio-capture':
    case 'NotFoundError':
      return 'No microphone hardware was detected on this device. Please use the text input fallback.';
    case 'network':
      return 'Speech recognition requires an active internet connection. Please check connectivity or type your question.';
    case 'language-not-supported':
      return 'Browser Web Speech recognition is unsupported for this language. Please use Gnani Prisma STT or the text fallback.';
    default:
      return `Speech recognition error (${errorCode}). Please use the text input fallback below.`;
  }
}

/**
 * Downsamples Float32 PCM audio buffers to 16 kHz mono 16-bit signed PCM WAV bytes.
 * Ensures compatibility with Gnani Prisma REST STT (/stt/v3), which supports WAV/MP3/OGG/FLAC/AAC/M4A.
 */
export function encodeMonoWav16k(chunks: Float32Array[], sourceSampleRate: number): Uint8Array {
  const targetSampleRate = 16000;
  let totalLength = 0;
  for (const chunk of chunks) totalLength += chunk.length;

  const merged = new Float32Array(totalLength);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.length;
  }

  let resampled: Float32Array;
  if (sourceSampleRate === targetSampleRate || sourceSampleRate <= 0) {
    resampled = merged;
  } else {
    const ratio = sourceSampleRate / targetSampleRate;
    const outLength = Math.max(1, Math.floor(merged.length / ratio));
    resampled = new Float32Array(outLength);
    for (let i = 0; i < outLength; i++) {
      const idx = i * ratio;
      const idx0 = Math.floor(idx);
      const idx1 = Math.min(idx0 + 1, merged.length - 1);
      const frac = idx - idx0;
      resampled[i] = merged[idx0] * (1 - frac) + merged[idx1] * frac;
    }
  }

  const dataByteLength = resampled.length * 2;
  const buffer = new ArrayBuffer(44 + dataByteLength);
  const view = new DataView(buffer);

  const writeString = (pos: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(pos + i, str.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + dataByteLength, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM subchunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, targetSampleRate, true);
  view.setUint32(28, targetSampleRate * 2, true); // byte rate
  view.setUint16(32, 2, true); // block align
  view.setUint16(34, 16, true); // bits per sample
  writeString(36, 'data');
  view.setUint32(40, dataByteLength, true);

  let writePos = 44;
  for (let i = 0; i < resampled.length; i++) {
    const clamped = Math.max(-1, Math.min(1, resampled[i]));
    view.setInt16(writePos, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
    writePos += 2;
  }

  return new Uint8Array(buffer);
}

function uint8ArrayToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export class BilingualVoiceController {
  private recognition: SpeechRecognitionLike | null = null;

  startListening(params: {
    language: Language;
    onStart: () => void;
    onInterim: (transcript: string) => void;
    onFinal: (transcript: string) => void;
    onError: (code: string, message: string) => void;
    onEnd: () => void;
  }): boolean {
    const Ctor = getSpeechRecognitionConstructor();
    if (!Ctor) {
      params.onError(
        'unsupported',
        params.language === 'kn'
          ? 'ಈ ಬ್ರೌಸರ್ Web Speech API ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. Gnani Prisma STT ಅಥವಾ ಕೆಳಗಿನ ಟೈಪಿಂಗ್ ಬಳಸಿ.'
          : 'This browser does not support Web Speech API recognition. Use Gnani Prisma STT or type below.',
      );
      return false;
    }

    this.stopListening();

    try {
      const rec = new Ctor();
      rec.lang = getBcp47Lang(params.language);
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 1;

      let finalTranscript = '';

      rec.onstart = () => params.onStart();
      rec.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const text = res[0]?.transcript ?? '';
          if (res.isFinal) {
            finalTranscript += text + ' ';
          } else {
            interim += text;
          }
        }
        const combined = (finalTranscript + interim).trim();
        if (combined) params.onInterim(combined);
        if (finalTranscript.trim()) {
          params.onFinal(finalTranscript.trim());
        }
      };

      rec.onerror = (event) => {
        if (event.error !== 'aborted') {
          params.onError(event.error, mapSpeechError(event.error, params.language));
        }
      };

      rec.onend = () => {
        this.recognition = null;
        params.onEnd();
      };

      this.recognition = rec;
      rec.start();
      return true;
    } catch {
      params.onError('unknown', mapSpeechError('unknown', params.language));
      return false;
    }
  }

  stopListening(): void {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch {
        // ignore already stopped
      }
      this.recognition = null;
    }
  }
}

/**
 * In-memory 16 kHz mono WAV microphone recorder for Gnani Prisma REST STT (/stt/v3).
 * Never persists recordings on disk; buffers are freed immediately after submission.
 */
export class GnaniAudioRecorder {
  private stream: MediaStream | null = null;
  private audioCtx: AudioContext | null = null;
  private processor: ScriptProcessorNode | null = null;
  private source: MediaStreamAudioSourceNode | null = null;
  private zeroGain: GainNode | null = null;
  private pcmChunks: Float32Array[] = [];
  private sampleRate = 16000;
  private maxDurationTimer: number | null = null;

  async start(onMaxDurationReached?: () => void): Promise<void> {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('Microphone capture is not supported in this browser.');
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      throw new Error('Web Audio recording is unavailable in this browser.');
    }

    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        channelCount: 1,
        echoCancellation: true,
        noiseSuppression: true,
      },
    });

    this.audioCtx = new AudioCtx();
    if (this.audioCtx.state === 'suspended') {
      await this.audioCtx.resume();
    }
    this.sampleRate = this.audioCtx.sampleRate || 16000;
    this.source = this.audioCtx.createMediaStreamSource(this.stream);
    this.processor = this.audioCtx.createScriptProcessor(4096, 1, 1);
    this.zeroGain = this.audioCtx.createGain();
    this.zeroGain.gain.value = 0;
    this.pcmChunks = [];

    this.processor.onaudioprocess = (ev) => {
      const channelData = ev.inputBuffer.getChannelData(0);
      this.pcmChunks.push(new Float32Array(channelData));
    };

    this.source.connect(this.processor);
    this.processor.connect(this.zeroGain);
    this.zeroGain.connect(this.audioCtx.destination);

    // Stay cleanly inside Gnani Prisma REST 30s audio limit
    if (onMaxDurationReached) {
      this.maxDurationTimer = window.setTimeout(() => {
        onMaxDurationReached();
      }, 28_000);
    }
  }

  async stopAndTranscribe(language: Language): Promise<{ transcript: string; provider: string }> {
    const chunks = [...this.pcmChunks];
    const rate = this.sampleRate;
    this.cleanup();

    if (chunks.length === 0) {
      throw new Error(
        language === 'kn'
          ? 'ಯಾವುದೇ ಆಡಿಯೋ ರೆಕಾರ್ಡ್ ಆಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
          : 'No audio was captured. Please speak clearly and try again.',
      );
    }

    const wavBytes = encodeMonoWav16k(chunks, rate);
    const audioBase64 = uint8ArrayToBase64(wavBytes);

    const sttRes = await requestCloudStt({
      audioBase64,
      mimeType: 'audio/wav',
      language,
    });
    return { transcript: sttRes.transcript, provider: sttRes.provider };
  }

  cancel(): void {
    this.cleanup();
  }

  private cleanup(): void {
    if (this.maxDurationTimer) {
      window.clearTimeout(this.maxDurationTimer);
      this.maxDurationTimer = null;
    }
    if (this.processor) {
      try {
        this.processor.disconnect();
      } catch {
        // ignore
      }
      this.processor.onaudioprocess = null;
      this.processor = null;
    }
    if (this.source) {
      try {
        this.source.disconnect();
      } catch {
        // ignore
      }
      this.source = null;
    }
    if (this.zeroGain) {
      try {
        this.zeroGain.disconnect();
      } catch {
        // ignore
      }
      this.zeroGain = null;
    }
    if (this.audioCtx) {
      void this.audioCtx.close().catch(() => undefined);
      this.audioCtx = null;
    }
    if (this.stream) {
      for (const track of this.stream.getTracks()) {
        track.stop();
      }
      this.stream = null;
    }
    this.pcmChunks = [];
  }
}

export interface SpeechPlaybackCallbacks {
  onStatusChange: (status: TtsPlaybackStatus) => void;
  onProviderInfo?: (provider: TtsProviderId, voiceLabel: string) => void;
  onError?: (message: string) => void;
}

export class SpeechAudioController {
  private audioEl: HTMLAudioElement | null = null;
  private activeMode: 'none' | 'gnani' | 'local' = 'none';
  private activeSegments: string[] = [];
  private segmentIndex = 0;
  private stopRequested = false;
  private lastText = '';
  private lastLang: Language = 'en';
  private lastCallbacks: SpeechPlaybackCallbacks | null = null;
  private gnaniAudioCache = new Map<
    string,
    { dataUrls: string[]; voiceLabel: string }
  >();

  async speak(
    text: string,
    language: Language,
    callbacks: SpeechPlaybackCallbacks,
    options?: { serverCaps?: ServerSpeechCapabilities | null },
  ): Promise<void> {
    const cleaned = text.trim();
    if (!cleaned) return;

    this.stop();
    this.stopRequested = false;
    this.lastText = cleaned;
    this.lastLang = language;
    this.lastCallbacks = callbacks;

    const serverCaps = options?.serverCaps;
    const shouldTryGnani = serverCaps ? serverCaps.gnaniConfigured : true;

    // 1. Primary path: Gnani Timbre v2.5 (no dependency on browser-installed Kannada voices)
    if (shouldTryGnani) {
      try {
        callbacks.onStatusChange('generating');
        const cacheKey = `${language}:${cleaned}`;
        let cached = this.gnaniAudioCache.get(cacheKey);

        if (!cached) {
          const res = await requestCloudTts({ text: cleaned, language });
          const segments = res.audioSegments?.length ? res.audioSegments : [res.audioContent];
          cached = {
            dataUrls: segments.map((b64) => `data:${res.mimeType};base64,${b64}`),
            voiceLabel: `Gnani Timbre v2.5: ${res.voiceName} (${res.languageCode})`,
          };
          this.gnaniAudioCache.set(cacheKey, cached);
        }

        if (this.stopRequested) return;

        callbacks.onProviderInfo?.('gnani-timbre-v2.5', cached.voiceLabel);
        this.activeMode = 'gnani';
        this.activeSegments = cached.dataUrls;
        this.segmentIndex = 0;
        await this.playSegment(0, language, callbacks);
        return;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Gnani speech synthesis failed.';
        // If Gnani explicitly isn't configured and a local voice exists, fall back cleanly;
        // otherwise report the Gnani error honestly without falling back to an English voice for Kannada.
        const localFallback = pickLocalVoice(language);
        const isUnconfigured = /not configured|GNANI_API_KEY/i.test(msg);
        if (!isUnconfigured || !localFallback) {
          this.activeMode = 'none';
          callbacks.onStatusChange('error');
          callbacks.onError?.(
            language === 'kn'
              ? `ಕನ್ನಡ ಧ್ವನಿ ರಚನೆ ವಿಫಲವಾಗಿದೆ (${msg}). ಲಿಖಿತ ಕನ್ನಡ ಉತ್ತರವು ಲಭ್ಯವಿದೆ.`
              : `Gnani speech synthesis failed: ${msg}`,
          );
          return;
        }
      }
    }

    // 2. Secondary fallback ONLY when GNANI_API_KEY is missing AND a matching local voice exists
    const localVoice = pickLocalVoice(language);
    if (localVoice && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.activeMode = 'local';
      callbacks.onProviderInfo?.('local-browser', `Browser Fallback: ${localVoice.name} (${localVoice.lang})`);
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = getBcp47Lang(language);
      utterance.voice = localVoice;
      utterance.rate = 0.96;
      utterance.pitch = 1.0;

      utterance.onstart = () => callbacks.onStatusChange('playing');
      utterance.onend = () => {
        this.activeMode = 'none';
        callbacks.onStatusChange('idle');
      };
      utterance.onerror = () => {
        this.activeMode = 'none';
        callbacks.onStatusChange('error');
        callbacks.onError?.(
          language === 'kn'
            ? 'ಸ್ಥಳೀಯ ಕನ್ನಡ ಧ್ವನಿ ಪ್ಲೇಬ್ಯಾಕ್ ವಿಫಲವಾಗಿದೆ.'
            : 'Local browser speech playback failed.',
        );
      };

      callbacks.onStatusChange('playing');
      window.speechSynthesis.speak(utterance);
      return;
    }

    this.activeMode = 'none';
    callbacks.onProviderInfo?.('unavailable', 'Unavailable (GNANI_API_KEY required)');
    callbacks.onStatusChange('error');
    callbacks.onError?.(
      language === 'kn'
        ? 'Gnani AI ಧ್ವನಿ ಸೇವೆ (GNANI_API_KEY) ಸರ್ವರ್‌ನಲ್ಲಿ ಕಾನ್ಫಿಗರ್ ಮಾಡಲಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಲಿಖಿತ ಕನ್ನಡ ಉತ್ತರವನ್ನು ಓದಿ ಅಥವಾ GNANI_API_KEY ಸೇರಿಸಿ.'
        : 'Gnani AI TTS is not configured on the server (set GNANI_API_KEY) and no matching local voice was found.',
    );
  }

  private async playSegment(
    idx: number,
    language: Language,
    callbacks: SpeechPlaybackCallbacks,
  ): Promise<void> {
    if (this.stopRequested || idx >= this.activeSegments.length) {
      this.activeMode = 'none';
      callbacks.onStatusChange('idle');
      return;
    }

    this.segmentIndex = idx;
    const audio = new Audio(this.activeSegments[idx]);
    this.audioEl = audio;

    audio.onplay = () => callbacks.onStatusChange('playing');
    audio.onpause = () => {
      if (!audio.ended && !this.stopRequested && this.activeMode === 'gnani' && audio.currentTime > 0) {
        callbacks.onStatusChange('paused');
      }
    };
    audio.onended = () => {
      if (this.stopRequested) return;
      if (this.segmentIndex + 1 < this.activeSegments.length) {
        void this.playSegment(this.segmentIndex + 1, language, callbacks);
      } else {
        this.activeMode = 'none';
        callbacks.onStatusChange('idle');
      }
    };
    audio.onerror = () => {
      this.activeMode = 'none';
      callbacks.onStatusChange('error');
      callbacks.onError?.(
        language === 'kn'
          ? 'Gnani ಕನ್ನಡ ಆಡಿಯೋ ಪ್ಲೇ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'
          : 'Unable to play generated Gnani audio.',
      );
    };

    try {
      await audio.play();
    } catch (err) {
      if (err instanceof Error && err.name === 'NotAllowedError') {
        callbacks.onStatusChange('paused');
        callbacks.onError?.(
          language === 'kn'
            ? 'ಕನ್ನಡ ಧ್ವನಿ ಆಡಿಯೋ ಸಿದ್ಧವಾಗಿದೆ — ಕೇಳಲು "ಮುಂದುವರಿಸಿ" ಒತ್ತಿರಿ.'
            : 'Audio is ready — click Resume to play.',
        );
        return;
      }
      throw err;
    }
  }

  pause(): void {
    if (this.activeMode === 'gnani' && this.audioEl) {
      this.audioEl.pause();
      this.lastCallbacks?.onStatusChange('paused');
    } else if (this.activeMode === 'local' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
      this.lastCallbacks?.onStatusChange('paused');
    }
  }

  resume(): void {
    if (this.activeMode === 'gnani' && this.audioEl) {
      void this.audioEl.play();
      this.lastCallbacks?.onStatusChange('playing');
    } else if (this.activeMode === 'local' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.resume();
      this.lastCallbacks?.onStatusChange('playing');
    }
  }

  stop(): void {
    this.stopRequested = true;
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.currentTime = 0;
      this.audioEl = null;
    }
    this.activeSegments = [];
    this.segmentIndex = 0;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.activeMode = 'none';
    this.lastCallbacks?.onStatusChange('idle');
  }

  async repeat(options?: { serverCaps?: ServerSpeechCapabilities | null }): Promise<void> {
    if (!this.lastText || !this.lastCallbacks) return;
    await this.speak(this.lastText, this.lastLang, this.lastCallbacks, options);
  }
}

const sharedController = new SpeechAudioController();

export function speakText(params: {
  text: string;
  language: Language;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}): void {
  void sharedController.speak(params.text, params.language, {
    onStatusChange: (status) => {
      if (status === 'playing') params.onStart?.();
      if (status === 'idle' || status === 'error') params.onEnd?.();
    },
    onError: params.onError,
  });
}

export function stopSpeech(): void {
  sharedController.stop();
}
