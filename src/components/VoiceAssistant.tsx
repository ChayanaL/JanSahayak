import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Send,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { t } from '../i18n/translations.ts';
import { fetchVoiceCapabilities, queryAssistant } from '../services/api.ts';
import {
  BilingualVoiceController,
  getBcp47Lang,
  GnaniAudioRecorder,
  inspectVoiceCapabilities,
  SpeechAudioController,
  type MicStatus,
  type TtsPlaybackStatus,
  type TtsProviderId,
  type VoiceCapabilities,
} from '../services/voiceService.ts';
import type {
  AssistantResponse,
  CitizenProfile,
  Language,
  Scheme,
  ServerSpeechCapabilities,
} from '../types/scheme.ts';
import { getSafeHttpUrl } from '../utils/url.ts';

interface VoiceAssistantProps {
  language: Language;
  profile?: CitizenProfile;
  onSelectScheme: (scheme: Scheme) => void;
  onNavigateEligibility: () => void;
  initialPrompt?: string;
}

const SAMPLE_QUESTIONS = {
  en: [
    'Which government schemes are available for farmers?',
    'Am I eligible for PM-KISAN?',
    'What documents are required for Gruha Lakshmi?',
    'Are there any education schemes for students?',
  ],
  kn: [
    'ನನಗೆ ರೈತರಿಗೆ ಇರುವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ತಿಳಿಸಿ',
    'ಕರ್ನಾಟಕದಲ್ಲಿ ಮಹಿಳೆಯರಿಗೆ ಯಾವ ಯೋಜನೆಗಳಿವೆ?',
    'ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಯಾವ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳಿವೆ?',
    'ನನಗೆ ಯಾವ ಯೋಜನೆಗಳು ಸೂಕ್ತವಾಗಿವೆ?',
  ],
};

function formatMicStatus(status: MicStatus, lang: Language): string {
  const map: Record<MicStatus, { en: string; kn: string }> = {
    idle: { en: 'Ready', kn: 'ಸಿದ್ಧವಾಗಿದೆ' },
    requesting: { en: 'Requesting permission...', kn: 'ಅನುಮತಿ ಕೇಳಲಾಗುತ್ತಿದೆ...' },
    listening: { en: 'Listening (Browser STT)', kn: 'ಆಲಿಸುತ್ತಿದೆ (ಬ್ರೌಸರ್ STT)' },
    recording_gnani: { en: 'Recording (Gnani Prisma)', kn: 'ರೆಕಾರ್ಡ್ ಮಾಡುತ್ತಿದೆ (Gnani Prisma)' },
    transcribing_gnani: {
      en: 'Transcribing via Gnani...',
      kn: 'Gnani ಮೂಲಕ ಪಠ್ಯಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗುತ್ತಿದೆ...',
    },
    denied: { en: 'Permission denied', kn: 'ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ' },
    unsupported: { en: 'Voice capture unsupported', kn: 'ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ' },
    error: { en: 'Recognition error', kn: 'ಗುರುತಿಸುವಿಕೆ ದೋಷ' },
  };
  return map[status][lang];
}

function formatPlaybackStatus(status: TtsPlaybackStatus, lang: Language): string {
  const map: Record<TtsPlaybackStatus, { en: string; kn: string }> = {
    idle: { en: 'Idle', kn: 'ನಿಷ್ಕ್ರಿಯ' },
    generating: { en: 'Generating Gnani audio...', kn: 'Gnani ಧ್ವನಿ ರಚಿಸಲಾಗುತ್ತಿದೆ...' },
    playing: { en: 'Playing audio', kn: 'ಧ್ವನಿ ಪ್ಲೇ ಆಗುತ್ತಿದೆ' },
    paused: { en: 'Paused', kn: 'ವಿರಾಮದಲ್ಲಿದೆ' },
    error: { en: 'Audio unavailable', kn: 'ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ' },
  };
  return map[status][lang];
}

export const VoiceAssistant: React.FC<VoiceAssistantProps> = ({
  language,
  profile,
  onSelectScheme,
  onNavigateEligibility,
  initialPrompt,
}) => {
  const copy = t(language);

  const browserVoiceRef = useRef<BilingualVoiceController | null>(null);
  if (!browserVoiceRef.current) browserVoiceRef.current = new BilingualVoiceController();

  const gnaniRecorderRef = useRef<GnaniAudioRecorder | null>(null);
  if (!gnaniRecorderRef.current) gnaniRecorderRef.current = new GnaniAudioRecorder();

  const speechPlayerRef = useRef<SpeechAudioController | null>(null);
  if (!speechPlayerRef.current) speechPlayerRef.current = new SpeechAudioController();

  const [serverCaps, setServerCaps] = useState<ServerSpeechCapabilities | null>(null);
  const [capabilities, setCapabilities] = useState<VoiceCapabilities>(() =>
    inspectVoiceCapabilities(language, null),
  );

  const [micStatus, setMicStatus] = useState<MicStatus>('idle');
  const [recognitionDetail, setRecognitionDetail] = useState<string>('');
  const [sttMode, setSttMode] = useState<'gnani' | 'browser'>('gnani');
  const [autoSubmitVoice, setAutoSubmitVoice] = useState(true);
  const [autoSpeak, setAutoSpeak] = useState(true);

  const [transcript, setTranscript] = useState('');
  const [textInput, setTextInput] = useState(initialPrompt || '');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [response, setResponse] = useState<AssistantResponse | null>(null);
  const [showSecondaryLang, setShowSecondaryLang] = useState(false);

  const [ttsStatus, setTtsStatus] = useState<TtsPlaybackStatus>('idle');
  const [activeProviderInfo, setActiveProviderInfo] = useState<{
    provider: TtsProviderId;
    label: string;
  } | null>(null);

  const [imgFailed, setImgFailed] = useState(false);
  const pendingSubmitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    fetchVoiceCapabilities()
      .then((caps) => setServerCaps(caps))
      .catch(() => setServerCaps(null));
  }, []);

  useEffect(() => {
    const updateCaps = () => {
      const next = inspectVoiceCapabilities(language, serverCaps);
      setCapabilities(next);
      setActiveProviderInfo({
        provider: next.activeTtsProvider,
        label: next.activeTtsVoiceLabel,
      });

      if (next.gnaniSttSupported) {
        setSttMode('gnani');
      } else if (next.sttSupported) {
        setSttMode('browser');
      }

      if (!next.gnaniSttSupported && !next.sttSupported) {
        setMicStatus((prev) => (prev === 'idle' ? 'unsupported' : prev));
      } else {
        setMicStatus((prev) => (prev === 'unsupported' ? 'idle' : prev));
      }
    };

    updateCaps();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = updateCaps;
    }

    return () => {
      if (pendingSubmitTimerRef.current) {
        window.clearTimeout(pendingSubmitTimerRef.current);
      }
      browserVoiceRef.current?.stopListening();
      gnaniRecorderRef.current?.cancel();
      speechPlayerRef.current?.stop();
    };
  }, [language, serverCaps]);

  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      setTextInput(initialPrompt);
      void submitQuery(initialPrompt, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  async function submitQuery(queryText: string, shouldSpeak: boolean) {
    const cleaned = queryText.trim();
    if (!cleaned) return;

    setLoading(true);
    setErrorMsg(null);
    setSpeechError(null);
    speechPlayerRef.current?.stop();
    setTtsStatus('idle');

    try {
      const res = await queryAssistant({
        query: cleaned,
        language,
        profile,
        use_ai: true,
      });
      setResponse(res);

      const textToSpeak =
        res.spoken_text?.trim() || (language === 'kn' ? res.answer_kn : res.answer_en);
      if (shouldSpeak && textToSpeak) {
        await handleSpeak(textToSpeak);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to reach assistant service.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSpeak(textToRead: string) {
    if (!textToRead.trim()) return;
    setSpeechError(null);

    await speechPlayerRef.current?.speak(
      textToRead,
      language,
      {
        onStatusChange: (status) => setTtsStatus(status),
        onProviderInfo: (provider, label) => setActiveProviderInfo({ provider, label }),
        onError: (msg) => setSpeechError(msg),
      },
      { serverCaps },
    );
  }

  function scheduleTranscriptSubmission(finalText: string) {
    setTranscript(finalText);
    setTextInput(finalText);
    if (!autoSubmitVoice) {
      setRecognitionDetail(
        language === 'kn'
          ? 'ಗುರುತಿಸಿದ ಪ್ರಶ್ನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ "ಪ್ರಶ್ನೆ ಕೇಳಿ" ಒತ್ತಿರಿ'
          : 'Review recognized transcript above and click Ask Assistant',
      );
      return;
    }

    if (pendingSubmitTimerRef.current) {
      window.clearTimeout(pendingSubmitTimerRef.current);
    }
    pendingSubmitTimerRef.current = window.setTimeout(() => {
      void submitQuery(finalText, autoSpeak);
    }, 350);
  }

  async function finishGnaniRecording() {
    setMicStatus('transcribing_gnani');
    try {
      const res = await gnaniRecorderRef.current!.stopAndTranscribe(language);
      setMicStatus('idle');
      setRecognitionDetail(`Gnani Prisma (${getBcp47Lang(language)})`);
      scheduleTranscriptSubmission(res.transcript);
    } catch (err) {
      setMicStatus('error');
      setSpeechError(err instanceof Error ? err.message : 'Gnani Prisma transcription failed.');
    }
  }

  async function toggleListening() {
    if (micStatus === 'listening') {
      browserVoiceRef.current?.stopListening();
      setMicStatus('idle');
      return;
    }

    if (micStatus === 'recording_gnani') {
      await finishGnaniRecording();
      return;
    }

    speechPlayerRef.current?.stop();
    setTtsStatus('idle');
    setErrorMsg(null);
    setSpeechError(null);
    setTranscript('');
    setRecognitionDetail('');

    // Primary STT path: Gnani Prisma when GNANI_API_KEY is configured
    if ((sttMode === 'gnani' && capabilities.gnaniSttSupported) || (!capabilities.sttSupported && capabilities.gnaniSttSupported)) {
      setMicStatus('requesting');
      try {
        await gnaniRecorderRef.current!.start(() => {
          void finishGnaniRecording();
        });
        setMicStatus('recording_gnani');
        setRecognitionDetail(`Gnani Prisma (${getBcp47Lang(language)})`);
      } catch (err) {
        const name = err instanceof Error ? err.name : '';
        setMicStatus(name === 'NotAllowedError' ? 'denied' : 'error');
        setSpeechError(
          err instanceof Error
            ? err.message
            : 'Microphone permission denied or unavailable. Please use text input.',
        );
      }
      return;
    }

    // Secondary fallback: Browser Web Speech API if GNANI_API_KEY isn't configured yet
    let latestTranscript = '';
    let finalized = false;

    setMicStatus('requesting');
    browserVoiceRef.current?.startListening({
      language,
      onStart: () => {
        setMicStatus('listening');
        setRecognitionDetail(`Browser Web Speech (${getBcp47Lang(language)})`);
      },
      onInterim: (text) => {
        latestTranscript = text;
        setTranscript(text);
        setTextInput(text);
      },
      onFinal: (finalText) => {
        latestTranscript = finalText;
        finalized = true;
        scheduleTranscriptSubmission(finalText);
      },
      onError: (code, msg) => {
        setSpeechError(msg);
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          setMicStatus('denied');
        } else if (code === 'unsupported' || code === 'language-not-supported') {
          setMicStatus('unsupported');
        } else {
          setMicStatus('error');
        }
      },
      onEnd: () => {
        setMicStatus((prev) => (prev === 'listening' ? 'idle' : prev));
        if (!finalized && latestTranscript.trim()) {
          finalized = true;
          scheduleTranscriptSubmission(latestTranscript.trim());
        }
      },
    });
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!textInput.trim()) return;
    setTranscript(textInput.trim());
    void submitQuery(textInput.trim(), autoSpeak);
  }

  const activeAnswer = response
    ? language === 'kn'
      ? response.answer_kn
      : response.answer_en
    : '';
  const secondaryAnswer = response
    ? language === 'kn'
      ? response.answer_en
      : response.answer_kn
    : '';
  const activeFollowUps = response
    ? language === 'kn'
      ? response.follow_up_questions_kn
      : response.follow_up_questions_en
    : [];

  const isListeningActive = micStatus === 'listening' || micStatus === 'recording_gnani';
  const displayedVoiceLabel = activeProviderInfo?.label || capabilities.activeTtsVoiceLabel;
  const gnaniMissingNotice = serverCaps !== null && !serverCaps.gnaniConfigured;

  return (
    <section
      id="voice-assistant"
      aria-labelledby="voice-assistant-heading"
      className="bg-white border border-[#E5E2DC] rounded-xl p-6 lg:p-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Primary Voice + Text Interaction */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E2DC] pb-5">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#1E3A8A] uppercase">
                {language === 'kn'
                  ? 'Gnani AI · ಕನ್ನಡ (kn-IN) ಮತ್ತು ಇಂಗ್ಲಿಷ್ (en-IN)'
                  : 'Gnani AI · Kannada (kn-IN) & English (en-IN)'}
              </p>
              <h2
                id="voice-assistant-heading"
                className="text-2xl lg:text-3xl font-semibold text-[#1A1A18] mt-1"
              >
                {copy.voiceTitle}
              </h2>
              <p className="text-sm text-[#57534E] mt-1.5 max-w-2xl leading-relaxed">
                {copy.voiceSubtitle}
              </p>
            </div>

            <div className="flex flex-col gap-1.5 pt-1 text-xs text-[#1A1A18]">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none whitespace-nowrap">
                <input
                  type="checkbox"
                  checked={autoSpeak}
                  onChange={(e) => setAutoSpeak(e.target.checked)}
                  className="w-4 h-4 accent-[#1E3A8A] rounded"
                />
                <span>{language === 'kn' ? 'ಉತ್ತರವನ್ನು ಓದಿ ಹೇಳಿ' : 'Auto-speak answers'}</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer select-none whitespace-nowrap">
                <input
                  type="checkbox"
                  checked={autoSubmitVoice}
                  onChange={(e) => setAutoSubmitVoice(e.target.checked)}
                  className="w-4 h-4 accent-[#1E3A8A] rounded"
                />
                <span>
                  {language === 'kn'
                    ? 'ಮಾತನಾಡಿದ ನಂತರ ಸ್ವಯಂ ಕಳುಹಿಸಿ'
                    : 'Auto-submit after transcript'}
                </span>
              </label>
            </div>
          </div>

          {/* Transparent Voice & Speech Status Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 bg-[#F8F7F4] border border-[#E5E2DC] rounded-xl p-4 text-xs">
            <div>
              <div className="text-[#57534E]">
                {language === 'kn' ? 'ಆಯ್ದ ಭಾಷೆ' : 'Selected Language'}
              </div>
              <div className="font-semibold text-[#1A1A18] mt-0.5">
                {language === 'kn' ? 'ಕನ್ನಡ (kn-IN)' : 'English (en-IN)'}
              </div>
            </div>

            <div>
              <div className="text-[#57534E]">
                {language === 'kn' ? 'ಮೈಕ್ರೊಫೋನ್ / ಗುರುತಿಸುವಿಕೆ' : 'Mic & Recognition'}
              </div>
              <div className="font-semibold text-[#1A1A18] mt-0.5">
                {formatMicStatus(micStatus, language)}
              </div>
              <div className="text-[11px] text-[#57534E] truncate">
                {recognitionDetail ||
                  (capabilities.gnaniSttSupported
                    ? `Gnani Prisma (${getBcp47Lang(language)})`
                    : capabilities.sttSupported
                      ? `Browser Fallback (${getBcp47Lang(language)})`
                      : language === 'kn'
                        ? 'ಪಠ್ಯ ಇನ್‌ಪುಟ್ ಸಕ್ರಿಯ'
                        : 'Text fallback active')}
              </div>
            </div>

            <div className="sm:col-span-2 lg:col-span-1">
              <div className="text-[#57534E]">
                {language === 'kn' ? 'ಧ್ವನಿ ಪೂರೈಕೆದಾರರು / ಆಡಿಯೋ' : 'Speech Voice & Status'}
              </div>
              <div
                className={`font-semibold mt-0.5 ${
                  ttsStatus === 'error' || (language === 'kn' && !capabilities.kannadaSpeechAvailable)
                    ? 'text-[#B45309]'
                    : 'text-[#1A1A18]'
                }`}
              >
                {formatPlaybackStatus(ttsStatus, language)}
              </div>
              <div className="text-[11px] text-[#57534E] truncate" title={displayedVoiceLabel}>
                {displayedVoiceLabel}
              </div>
            </div>
          </div>

          {/* Honest Credential Notice when GNANI_API_KEY is not configured yet */}
          {gnaniMissingNotice && (
            <div className="flex items-start gap-3 p-4 bg-[#FFFBEB] border border-[#FDE68A] rounded-lg text-xs text-[#92400E] leading-relaxed">
              <VolumeX className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                {language === 'kn'
                  ? 'ಸರ್ವರ್‌ನಲ್ಲಿ GNANI_API_KEY ಕಾನ್ಫಿಗರ್ ಮಾಡಲಾಗಿಲ್ಲ. Gnani Prisma (STT) ಮತ್ತು Gnani Timbre v2.5 (ಕನ್ನಡ ಧ್ವನಿ - Saanvi) ಸಕ್ರಿಯಗೊಳಿಸಲು ದಯವಿಟ್ಟು GNANI_API_KEY ಸೇರಿಸಿ. ಪಠ್ಯ ಇನ್‌ಪುಟ್ ಮತ್ತು ಕನ್ನಡ ಲಿಖಿತ ಉತ್ತರಗಳು ಎಂದಿನಂತೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ.'
                  : 'GNANI_API_KEY is not configured on the server yet. Set GNANI_API_KEY in environment secrets to enable Gnani Prisma STT and Gnani Timbre v2.5 TTS (no local Kannada OS voice pack required). Written answers and text input remain fully available.'}
              </div>
            </div>
          )}

          {/* Large Accessible Microphone Control */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-5 bg-[#F8F7F4] border border-[#E5E2DC] rounded-xl p-5">
            <button
              type="button"
              onClick={() => void toggleListening()}
              disabled={micStatus === 'transcribing_gnani' || micStatus === 'requesting'}
              aria-pressed={isListeningActive}
              aria-label={isListeningActive ? copy.micStop : copy.micStart}
              className={`relative flex items-center justify-center gap-3 px-6 py-4 min-h-[60px] rounded-xl font-semibold text-base transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60 ${
                isListeningActive
                  ? 'bg-[#B91C1C] text-white hover:bg-[#991B1B]'
                  : 'bg-[#1E3A8A] text-white hover:bg-[#172D6B]'
              }`}
            >
              {micStatus === 'transcribing_gnani' ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : isListeningActive ? (
                <MicOff className="w-6 h-6" />
              ) : (
                <Mic className="w-6 h-6" />
              )}
              <span>
                {micStatus === 'recording_gnani'
                  ? language === 'kn'
                    ? 'ರೆಕಾರ್ಡಿಂಗ್ ನಿಲ್ಲಿಸಿ'
                    : 'Stop & Transcribe'
                  : isListeningActive
                    ? copy.micListening
                    : copy.micStart}
              </span>
            </button>

            <div className="flex-1 min-w-0 space-y-2">
              {capabilities.gnaniSttSupported && capabilities.sttSupported && (
                <div className="inline-flex items-center p-0.5 bg-white border border-[#D6D3CD] rounded-md text-[11px]">
                  <button
                    type="button"
                    onClick={() => setSttMode('gnani')}
                    className={`px-2.5 py-1 rounded cursor-pointer ${
                      sttMode === 'gnani' ? 'bg-[#1E3A8A] text-white font-medium' : 'text-[#57534E]'
                    }`}
                  >
                    Gnani Prisma STT
                  </button>
                  <button
                    type="button"
                    onClick={() => setSttMode('browser')}
                    className={`px-2.5 py-1 rounded cursor-pointer ${
                      sttMode === 'browser' ? 'bg-[#1E3A8A] text-white font-medium' : 'text-[#57534E]'
                    }`}
                  >
                    Browser STT
                  </button>
                </div>
              )}

              {transcript ? (
                <div className="p-2.5 bg-white border border-[#D6D3CD] rounded-lg">
                  <div className="text-[11px] font-medium text-[#57534E]">{copy.recognizedLabel}</div>
                  <p className="mt-0.5 text-base font-medium text-[#1A1A18] break-words">
                    “{transcript}”
                  </p>
                </div>
              ) : (
                <p className="text-sm text-[#57534E]">
                  {language === 'kn'
                    ? 'ಉದಾ: "ನನಗೆ ರೈತರಿಗೆ ಇರುವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ತಿಳಿಸಿ"'
                    : 'Example: "Which government schemes are available for farmers?"'}
                </p>
              )}
            </div>
          </div>

          {/* Text Input Fallback (Always Available) */}
          <form onSubmit={handleFormSubmit} className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="assistant-text-input" className="sr-only">
              {copy.typeFallbackPlaceholder}
            </label>
            <input
              id="assistant-text-input"
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder={copy.typeFallbackPlaceholder}
              className="flex-1 min-h-[48px] px-4 py-3 bg-white border border-[#D6D3CD] rounded-lg text-base text-[#1A1A18] placeholder:text-[#78716C] focus:border-[#1E3A8A]"
            />
            <button
              type="submit"
              disabled={loading || !textInput.trim()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] bg-[#1A1A18] text-white font-medium text-sm rounded-lg hover:bg-[#33332F] disabled:opacity-45 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? (language === 'kn' ? 'ಹುಡುಕುತ್ತಿದೆ...' : 'Checking...') : copy.askBtn}</span>
            </button>
          </form>

          {/* Sample Bilingual Question Buttons */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#57534E]">{copy.quickPromptsLabel}</p>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_QUESTIONS[language].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    setTextInput(q);
                    setTranscript(q);
                    void submitQuery(q, autoSpeak);
                  }}
                  className="px-3.5 py-2 text-sm text-left bg-[#F8F7F4] hover:bg-[#EFECE6] text-[#1A1A18] border border-[#E5E2DC] rounded-lg transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Errors (Mic permission / Gnani STT / Gnani TTS / Server) */}
          {(speechError || errorMsg) && (
            <div
              role="alert"
              className="flex items-start gap-3 p-4 bg-[#FEF2F2] border border-[#FECACA] rounded-lg text-sm text-[#991B1B]"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>{speechError || errorMsg}</div>
            </div>
          )}

          {/* Grounded Assistant Output */}
          {response && (
            <div className="border-t border-[#E5E2DC] pt-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-[#57534E]">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                  <span>
                    {language === 'kn' ? 'ದತ್ತಾಂಶ ಆಧಾರಿತ ಉತ್ತರ' : 'Database-Grounded Answer'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {response.matched_schemes.length}{' '}
                    {language === 'kn' ? 'ಯೋಜನೆಗಳು ಪತ್ತೆಯಾಗಿವೆ' : 'scheme(s) matched'}
                  </span>
                </div>

                {/* Spoken Response Playback Controls */}
                <div className="flex flex-wrap items-center gap-2">
                  {ttsStatus === 'generating' && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E3A8A] rounded-md">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>
                        {language === 'kn' ? 'Gnani ಧ್ವನಿ ರಚಿಸಲಾಗುತ್ತಿದೆ...' : 'Generating Gnani audio...'}
                      </span>
                    </span>
                  )}
                  {(ttsStatus === 'idle' || ttsStatus === 'error') && (
                    <button
                      type="button"
                      onClick={() => void handleSpeak(response.spoken_text || activeAnswer)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#1E3A8A] text-white rounded-md hover:bg-[#172D6B] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{copy.playSpeech}</span>
                    </button>
                  )}
                  {ttsStatus === 'playing' && (
                    <button
                      type="button"
                      onClick={() => speechPlayerRef.current?.pause()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#F8F7F4] border border-[#D6D3CD] text-[#1A1A18] rounded-md hover:bg-[#EFECE6] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Pause className="w-3.5 h-3.5" />
                      <span>{copy.pauseSpeech}</span>
                    </button>
                  )}
                  {ttsStatus === 'paused' && (
                    <button
                      type="button"
                      onClick={() => speechPlayerRef.current?.resume()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#1E3A8A] text-white rounded-md hover:bg-[#172D6B] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>{copy.resumeSpeech}</span>
                    </button>
                  )}
                  {(ttsStatus === 'playing' || ttsStatus === 'paused' || ttsStatus === 'generating') && (
                    <button
                      type="button"
                      onClick={() => speechPlayerRef.current?.stop()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] rounded-md hover:bg-[#FEE2E2] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Square className="w-3.5 h-3.5" />
                      <span>{copy.stopSpeech}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={ttsStatus === 'generating'}
                    onClick={() => void handleSpeak(response.spoken_text || activeAnswer)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-[#D6D3CD] text-[#1A1A18] rounded-md hover:bg-[#F8F7F4] cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{copy.repeatSpeech}</span>
                  </button>
                </div>
              </div>

              <div className="bg-[#F8F7F4] border border-[#E5E2DC] rounded-xl p-5 space-y-3">
                <p className="text-base text-[#1A1A18] leading-relaxed whitespace-pre-line">
                  {activeAnswer}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E5E2DC]">
                  <button
                    type="button"
                    onClick={() => setShowSecondaryLang((v) => !v)}
                    className="text-xs font-medium text-[#1E3A8A] hover:underline cursor-pointer"
                  >
                    {showSecondaryLang
                      ? language === 'kn'
                        ? 'ಇಂಗ್ಲಿಷ್ ಅನುವಾದ ಮರೆಮಾಡಿ'
                        : 'Hide Kannada translation'
                      : language === 'kn'
                        ? 'ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿಯೂ ಓದಿ'
                        : 'Read in Kannada (ಕನ್ನಡದಲ್ಲಿ ಓದಿ)'}
                  </button>
                  <span className="text-xs text-[#57534E]">{displayedVoiceLabel}</span>
                </div>

                {showSecondaryLang && (
                  <p className="text-sm text-[#44403C] leading-relaxed pt-2 border-t border-dashed border-[#D6D3CD]">
                    {secondaryAnswer}
                  </p>
                )}
              </div>

              {/* Follow-Up Prompts */}
              {activeFollowUps.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#57534E]">
                    {language === 'kn' ? 'ಮುಂದಿನ ಹಂತಗಳು / ಹೆಚ್ಚುವರಿ ಪ್ರಶ್ನೆಗಳು:' : 'Suggested follow-ups:'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeFollowUps.map((fq) => (
                      <button
                        key={fq}
                        type="button"
                        onClick={() => {
                          if (fq.toLowerCase().includes('eligibility') || fq.includes('ಅರ್ಹತೆ')) {
                            onNavigateEligibility();
                          } else {
                            setTextInput(fq);
                            void submitQuery(fq, false);
                          }
                        }}
                        className="px-3 py-1.5 text-xs font-medium bg-white border border-[#D6D3CD] text-[#1E3A8A] rounded-md hover:bg-[#F8F7F4] cursor-pointer"
                      >
                        {fq}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Matched Official Scheme Cards */}
              {response.matched_schemes.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-[#1A1A18]">
                    {language === 'kn'
                      ? 'ಪರಿಶೀಲಿಸಿದ ಯೋಜನೆಗಳು ಮತ್ತು ಅಧಿಕೃತ ಕೊಂಡಿಗಳು'
                      : 'Verified Schemes & Official Sources'}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {response.matched_schemes.map((scheme) => {
                      const missingKn = language === 'kn' && !scheme.name_kn;
                      return (
                        <div
                          key={scheme.id}
                          className="border border-[#E5E2DC] rounded-lg p-4 bg-white flex flex-col justify-between gap-3"
                        >
                          <div>
                            <div className="text-xs text-[#57534E]">
                              <span>{scheme.government_level}</span>
                              <span aria-hidden="true"> · </span>
                              <span>{scheme.category}</span>
                            </div>
                            <h4 className="text-base font-semibold text-[#1A1A18] mt-1">
                              {language === 'kn' ? scheme.name_kn || scheme.name_en : scheme.name_en}
                            </h4>
                            {missingKn && (
                              <p className="text-[11px] text-[#B45309] mt-0.5">
                                {copy.englishFallbackNote}
                              </p>
                            )}
                            <p className="text-sm text-[#57534E] mt-1 line-clamp-2">
                              {language === 'kn'
                                ? scheme.benefits_kn || scheme.benefits_en
                                : scheme.benefits_en}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#F1EFEA]">
                            <button
                              type="button"
                              onClick={() => onSelectScheme(scheme)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer"
                            >
                              <span>{copy.viewDetails}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                            {getSafeHttpUrl(scheme.official_application_url) ? (
                              <a
                                href={getSafeHttpUrl(scheme.official_application_url)!}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#1A1A18] hover:underline"
                              >
                                <span>{copy.officialPortal}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : (
                              <span className="text-xs text-[#78716C]">{copy.officialLinkUnavailable}</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <p className="text-xs text-[#57534E] leading-relaxed">
                {language === 'kn' ? response.disclaimer_kn : response.disclaimer_en}
              </p>
            </div>
          )}
        </div>

        {/* Right: Gnani Voice Accessibility Reference & Status */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="overflow-hidden rounded-xl border border-[#E5E2DC] bg-[#F8F7F4]">
            {!imgFailed ? (
              <img
                src="/src/assets/images/voice_assistant_citizen_1796924989330.jpg"
                alt="Senior woman citizen in Karnataka using voice assistance on a smartphone"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full aspect-[4/3] object-cover"
              />
            ) : (
              <div className="w-full aspect-[4/3] flex items-center justify-center bg-[#EFECE6] text-[#57534E] text-sm p-6 text-center">
                {language === 'kn'
                  ? 'Gnani AI ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಧ್ವನಿ ಸಹಾಯ'
                  : 'Gnani AI Bilingual Kannada & English Voice'}
              </div>
            )}
            <div className="p-4 space-y-2.5">
              <h3 className="text-sm font-semibold text-[#1A1A18]">
                {language === 'kn' ? 'Gnani AI ಧ್ವನಿ ಪೂರೈಕೆದಾರರು' : 'Gnani AI Voice Stack'}
              </h3>
              <p className="text-xs text-[#57534E] leading-relaxed">{copy.onlineNotice}</p>

              <div className="text-xs space-y-1 pt-2 border-t border-[#E5E2DC]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#57534E]">Gnani Prisma STT:</span>
                  <span className={serverCaps?.gnaniConfigured ? 'text-[#15803D] font-medium' : 'text-[#B45309] font-medium'}>
                    {serverCaps?.gnaniConfigured ? `Ready (${serverCaps.sttModel})` : 'GNANI_API_KEY missing'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#57534E]">Gnani Timbre v2.5 TTS:</span>
                  <span className={serverCaps?.gnaniConfigured ? 'text-[#15803D] font-medium' : 'text-[#B45309] font-medium'}>
                    {serverCaps?.gnaniConfigured
                      ? `Ready (${language === 'kn' ? serverCaps.kannadaVoiceName : serverCaps.englishVoiceName})`
                      : 'GNANI_API_KEY missing'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#57534E]">Browser Fallback:</span>
                  <span className="text-[#57534E]">
                    {capabilities.sttSupported ? 'Web Speech available' : 'Text fallback ready'}
                  </span>
                </div>
              </div>

              {serverCaps?.configWarnings && serverCaps.configWarnings.length > 0 && (
                <div className="p-2.5 bg-[#FFFBEB] border border-[#FDE68A] rounded-lg text-[11px] text-[#92400E] space-y-1">
                  {serverCaps.configWarnings.map((warn, idx) => (
                    <div key={idx}>{warn}</div>
                  ))}
                </div>
              )}

              <p className="text-xs text-[#57534E] leading-relaxed pt-2 border-t border-[#E5E2DC]">
                {copy.privacyNote}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
