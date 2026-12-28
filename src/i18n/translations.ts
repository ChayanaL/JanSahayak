import type { Language } from '../types/scheme.ts';

export const UI_TEXT = {
  en: {
    brand: 'Janasahayaka',
    navHome: 'Home',
    navSchemes: 'Schemes',
    navEligibility: 'Eligibility',
    navGuidance: 'Guidance',
    navAdmin: 'Admin',
    heroKicker: 'Central & Karnataka Public Welfare Directory',
    heroTitle: 'Understand government schemes in your own language.',
    heroSubtitle:
      'Discover verified Central Government and Karnataka State schemes, check eligibility rules transparently, and ask questions by voice or text in English and Kannada.',
    searchPlaceholder: 'Search schemes by name, keyword, or need (e.g., farmer, Gruha Lakshmi, scholarship)...',
    searchBtn: 'Search',
    startVoiceCta: 'Speak to Voice Assistant',
    browseAllCta: 'Browse Schemes',
    voiceTitle: 'Bilingual Voice & Citizen Assistant',
    voiceSubtitle:
      'Tap the microphone and speak in English or Kannada, or type your question below. All answers are grounded in verified database records.',
    micStart: 'Tap to Speak',
    micListening: 'Listening... Tap to Stop',
    micStop: 'Stop Listening',
    recognizedLabel: 'Recognized Question',
    typeFallbackPlaceholder: 'Or type your question here (English or ಕನ್ನಡ)...',
    askBtn: 'Ask Assistant',
    playSpeech: 'Read Aloud',
    pauseSpeech: 'Pause',
    resumeSpeech: 'Resume',
    stopSpeech: 'Stop Audio',
    repeatSpeech: 'Repeat',
    quickPromptsLabel: 'Try asking:',
    onlineNotice:
      'Primary bilingual speech uses Gnani AI (Prisma STT & Timbre v2.5 TTS) on the server without requiring Windows or browser Kannada voice packs. An active internet connection and GNANI_API_KEY are required for Gnani speech services; text input always works offline/locally.',
    disclaimerBanner:
      'Information Assistance Only: Janasahayaka is not a government authority. Final eligibility and approvals are determined solely by the concerned department.',
    schemesTitle: 'Verified Government Schemes',
    schemesSubtitle:
      'Strictly scoped to Central Government schemes applicable across India and Karnataka State Government schemes.',
    levelAll: 'All Levels',
    levelCentral: 'Central Government',
    levelKarnataka: 'Karnataka State',
    categoryAll: 'All Categories',
    viewDetails: 'Documents & Steps',
    officialPortal: 'Official Portal',
    officialSource: 'Official Source',
    viewOfficialSchemeDetails: 'View Official Scheme Details',
    applyOfficialPortal: 'Apply on Official Portal',
    officialLinkUnavailable: 'Official link currently unavailable',
    statusVerified: 'Verified',
    statusPartiallyVerified: 'Partially Verified',
    statusNeedsReview: 'Needs Review',
    partialVerificationWarning:
      'Partially verified: Please confirm current eligibility, dates, and application requirements with the responsible department.',
    englishFallbackNote: 'English fallback (verified Kannada translation unavailable)',
    eligibilityTitle: 'Eligibility Checker & Recommendations',
    eligibilitySubtitle:
      'Enter what support you are looking for along with your profile details. Janasahayaka filters first by your requested support and evaluates only relevant schemes.',
    checkEligibilityBtn: 'Check Eligibility & Recommend',
    eligPotentiallyEligible: 'Potentially eligible',
    eligNeedsMoreInfo: 'Needs additional information',
    eligNotMatched: 'Not eligible based on known criteria',
    eligNoMatchingScheme:
      'No matching scheme was found in the current database for your requested support and profile. Please adjust your support requirement or browse all verified schemes.',
    eligLimitedScholarshipNote:
      'Database note: The current verified database includes the unified Karnataka SSP Scholarship Portal resource and Raitha Vidya Nidhi (for farmer families). No other standalone scholarships are fabricated.',
    eligPortalResourceLabel: 'Multi-Department Scholarship Portal / Resource',
    guidanceTitle: 'Application Guidance & Related Pathways',
    guidanceSubtitle:
      'Step-by-step official instructions, required-document checklists, and department relationships across Central and Karnataka schemes.',
    aboutTitle: 'About Janasahayaka & Data Integrity',
    aboutText:
      'Janasahayaka is built for rural accessibility, low resource usage, and factual accuracy. We never collect Aadhaar numbers, OTPs, or bank passwords, and we never fabricate benefits or deadlines.',
    adminTitle: 'Administrator Console',
    loading: 'Loading verified scheme records...',
    noResults: 'No schemes match your current filter.',
    privacyNote: 'Voice audio is processed in-browser for transcription and is not stored on our server.',
  },
  kn: {
    brand: 'ಜನಸಹಾಯಕ',
    navHome: 'ಮುಖಪುಟ',
    navSchemes: 'ಯೋಜನೆಗಳು',
    navEligibility: 'ಅರ್ಹತೆ',
    navGuidance: 'ಮಾರ್ಗದರ್ಶನ',
    navAdmin: 'ನಿರ್ವಹಣೆ',
    heroKicker: 'ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ಸಾರ್ವಜನಿಕ ಕಲ್ಯಾಣ ಮಾಹಿತಿ',
    heroTitle: 'ನಿಮ್ಮದೇ ಭಾಷೆಯಲ್ಲಿ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಸುಲಭವಾಗಿ ತಿಳಿಯಿರಿ.',
    heroSubtitle:
      'ಪರಿಶೀಲಿಸಿದ ಕೇಂದ್ರ ಸರ್ಕಾರ ಮತ್ತು ಕರ್ನಾಟಕ ರಾಜ್ಯ ಸರ್ಕಾರದ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ, ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಧ್ವನಿ ಮೂಲಕ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ.',
    searchPlaceholder: 'ಯೋಜನೆ ಹೆಸರು, ಕೀವರ್ಡ್ ಹುಡುಕಿ (ಉದಾ: ರೈತ, ಗೃಹ ಲಕ್ಷ್ಮಿ, ವಿದ್ಯಾರ್ಥಿವೇತನ)...',
    searchBtn: 'ಹುಡುಕಿ',
    startVoiceCta: 'ಧ್ವನಿ ಸಹಾಯಕರೊಂದಿಗೆ ಮಾತನಾಡಿ',
    browseAllCta: 'ಎಲ್ಲಾ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ',
    voiceTitle: 'ದ್ವಿಭಾಷಾ ಧ್ವನಿ ಮತ್ತು ನಾಗರಿಕ ಸಹಾಯಕ',
    voiceSubtitle:
      'ಮೈಕ್ರೊಫೋನ್ ಒತ್ತಿ ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಮಾತನಾಡಿ, ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ. ಎಲ್ಲಾ ಉತ್ತರಗಳು ಪರಿಶೀಲಿಸಿದ ದತ್ತಾಂಶವನ್ನು ಆಧರಿಸಿವೆ.',
    micStart: 'ಮಾತನಾಡಲು ಒತ್ತಿರಿ',
    micListening: 'ಆಲಿಸುತ್ತಿದೆ... ನಿಲ್ಲಿಸಲು ಒತ್ತಿರಿ',
    micStop: 'ಆಲಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
    recognizedLabel: 'ಗುರುತಿಸಿದ ಪ್ರಶ್ನೆ',
    typeFallbackPlaceholder: 'ಅಥವಾ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ (ಕನ್ನಡ ಅಥವಾ English)...',
    askBtn: 'ಪ್ರಶ್ನೆ ಕೇಳಿ',
    playSpeech: 'ಓದಿ ಹೇಳಿ',
    pauseSpeech: 'ವಿರಾಮ',
    resumeSpeech: 'ಮುಂದುವರಿಸಿ',
    stopSpeech: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ',
    repeatSpeech: 'ಮತ್ತೆ ಕೇಳಿ',
    quickPromptsLabel: 'ಉದಾಹರಣೆ ಪ್ರಶ್ನೆಗಳು:',
    onlineNotice:
      'ದ್ವಿಭಾಷಾ ಧ್ವನಿಗಾಗಿ Gnani AI (Prisma STT ಮತ್ತು Timbre v2.5 TTS) ಬಳಸಲಾಗುತ್ತದೆ — ವಿಂಡೋಸ್ ಅಥವಾ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಪ್ರತ್ಯೇಕ ಕನ್ನಡ ಧ್ವನಿ ಪ್ಯಾಕ್ ಅಗತ್ಯವಿಲ್ಲ. Gnani ಧ್ವನಿ ಸೇವೆಗೆ ಇಂಟರ್ನೆಟ್ ಮತ್ತು GNANI_API_KEY ಅಗತ್ಯವಿದೆ; ಪಠ್ಯ ಇನ್‌ಪುಟ್ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿಯೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
    disclaimerBanner:
      'ಮಾಹಿತಿ ಸಹಾಯ ಮಾತ್ರ: ಜನಸಹಾಯಕವು ಸರ್ಕಾರಿ ಪ್ರಾಧಿಕಾರವಲ್ಲ. ಅಂತಿಮ ಅರ್ಹತೆ ಮತ್ತು ಮಂಜೂರಾತಿಯನ್ನು ಸಂಬಂಧಪಟ್ಟ ಸರ್ಕಾರಿ ಇಲಾಖೆಯೇ ನಿರ್ಧರಿಸುತ್ತದೆ.',
    schemesTitle: 'ಪರಿಶೀಲಿಸಿದ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
    schemesSubtitle:
      'ಭಾರತದಾದ್ಯಂತ ಅನ್ವಯಿಸುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆಗಳು ಮತ್ತು ಕರ್ನಾಟಕ ರಾಜ್ಯ ಸರ್ಕಾರದ ಯೋಜನೆಗಳು ಮಾತ್ರ.',
    levelAll: 'ಎಲ್ಲಾ ಹಂತಗಳು',
    levelCentral: 'ಕೇಂದ್ರ ಸರ್ಕಾರ',
    levelKarnataka: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    categoryAll: 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
    viewDetails: 'ದಾಖಲೆಗಳು ಮತ್ತು ಹಂತಗಳು',
    officialPortal: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್',
    officialSource: 'ಅಧಿಕೃತ ಮೂಲ',
    viewOfficialSchemeDetails: 'ಅಧಿಕೃತ ಯೋಜನೆ ವಿವರ ನೋಡಿ',
    applyOfficialPortal: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    officialLinkUnavailable: 'ಅಧಿಕೃತ ಕೊಂಡಿ ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ',
    statusVerified: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
    statusPartiallyVerified: 'ಭಾಗಶಃ ಪರಿಶೀಲಿತ',
    statusNeedsReview: 'ಪರಿಶೀಲನೆ ಬಾಕಿ',
    partialVerificationWarning:
      'ಭಾಗಶಃ ಪರಿಶೀಲಿತ ಮಾಹಿತಿ: ದಯವಿಟ್ಟು ಪ್ರಸ್ತುತ ಅರ್ಹತೆ, ದಿನಾಂಕಗಳು ಮತ್ತು ಅರ್ಜಿ ನಿಯಮಗಳನ್ನು ಸಂಬಂಧಪಟ್ಟ ಇಲಾಖೆಯೊಂದಿಗೆ ದೃಢೀಕರಿಸಿಕೊಳ್ಳಿ.',
    englishFallbackNote: 'ಕನ್ನಡ ಅನುವಾದ ಲಭ್ಯವಿಲ್ಲ — ಪರಿಶೀಲಿಸಿದ ಇಂಗ್ಲಿಷ್ ಮಾಹಿತಿ ತೋರಿಸಲಾಗುತ್ತಿದೆ',
    eligibilityTitle: 'ಅರ್ಹತೆ ಪರಿಶೀಲನೆ ಮತ್ತು ಶಿಫಾರಸುಗಳು',
    eligibilitySubtitle:
      'ನೀವು ಹುಡುಕುತ್ತಿರುವ ನೆರವು ಮತ್ತು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ. ಜನಸಹಾಯಕವು ನಿಮ್ಮ ಅಗತ್ಯಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಯೋಜನೆಗಳನ್ನು ಮಾತ್ರ ಪರಿಶೀಲಿಸುತ್ತದೆ.',
    checkEligibilityBtn: 'ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
    eligPotentiallyEligible: 'ಪ್ರಾಥಮಿಕವಾಗಿ ಅರ್ಹವಾಗಬಹುದು',
    eligNeedsMoreInfo: 'ಹೆಚ್ಚುವರಿ ಮಾಹಿತಿ ಅಗತ್ಯವಿದೆ',
    eligNotMatched: 'ತಿಳಿದಿರುವ ನಿಯಮಗಳ ಪ್ರಕಾರ ಅರ್ಹರಲ್ಲ',
    eligNoMatchingScheme:
      'ನಿಮ್ಮ ಅಗತ್ಯ ಮತ್ತು ವಿವರಗಳಿಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಯಾವುದೇ ಯೋಜನೆ ಪ್ರಸ್ತುತ ದತ್ತಾಂಶದಲ್ಲಿ ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ಬದಲಾಯಿಸಿ ಅಥವಾ ಎಲ್ಲಾ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ.',
    eligLimitedScholarshipNote:
      'ದತ್ತಾಂಶ ಸೂಚನೆ: ಪ್ರಸ್ತುತ ಪರಿಶೀಲಿಸಿದ ದತ್ತಾಂಶದಲ್ಲಿ ಕರ್ನಾಟಕ SSP ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ ಮತ್ತು ರೈತ ಕುಟುಂಬಗಳಿಗಾಗಿ ರೈತ ವಿದ್ಯಾನಿಧಿ ಮಾತ್ರ ಲಭ್ಯವಿವೆ. ಇತರೆ ವಿಭಾಗದ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ನೇರವಾಗಿ SSP ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
    eligPortalResourceLabel: 'ಬಹು-ಇಲಾಖಾ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ / ಸಂಪನ್ಮೂಲ',
    guidanceTitle: 'ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಸಂಬಂಧಿತ ಯೋಜನೆಗಳು',
    guidanceSubtitle:
      'ಹಂತ ಹಂತದ ಅಧಿಕೃತ ಅರ್ಜಿ ವಿಧಾನ, ಅಗತ್ಯ ದಾಖಲೆಗಳ ಪಟ್ಟಿ ಮತ್ತು ಇಲಾಖೆಗಳ ಸಂಪರ್ಕ ಮಾಹಿತಿ.',
    aboutTitle: 'ಜನಸಹಾಯಕ ಮತ್ತು ದತ್ತಾಂಶ ವಿಶ್ವಾಸಾರ್ಹತೆ',
    aboutText:
      'ಗ್ರಾಮೀಣ ನಾಗರಿಕರಿಗೆ ಸುಲಭ ಬಳಕೆ ಮತ್ತು ನಿಖರ ಮಾಹಿತಿಗಾಗಿ ಜನಸಹಾಯಕವನ್ನು ನಿರ್ಮಿಸಲಾಗಿದೆ. ನಾವು ಆಧಾರ್ ಸಂಖ್ಯೆ, ಒಟಿಪಿ ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.',
    adminTitle: 'ನಿರ್ವಾಹಕ ಕನ್ಸೋಲ್',
    loading: 'ಪರಿಶೀಲಿಸಿದ ಯೋಜನೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
    noResults: 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
    privacyNote: 'ಧ್ವನಿ ರೆಕಾರ್ಡಿಂಗ್‌ಗಳನ್ನು ಸರ್ವರ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ.',
  },
} as const;

export function t(lang: Language) {
  return UI_TEXT[lang];
}
