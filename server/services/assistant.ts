import { GoogleGenAI, Type } from '@google/genai';
import type { AssistantResponse, CitizenProfile, Language, Scheme } from '../../src/types/scheme.ts';
import { evaluateSchemeEligibility } from './eligibility.ts';
import { retrieveRelevantSchemes } from './retrieval.ts';

const DISCLAIMER_EN =
  'Janasahayaka is an information-assistance tool based on verified database records, not a government authority. Final eligibility and benefit approval rest solely with the concerned government department.';
const DISCLAIMER_KN =
  'ಜನಸಹಾಯಕವು ಪರಿಶೀಲಿಸಿದ ದತ್ತಾಂಶ ಆಧಾರಿತ ಮಾಹಿತಿ ಸಹಾಯಕ ವ್ಯವಸ್ಥೆಯಾಗಿದೆ, ಸರ್ಕಾರಿ ಪ್ರಾಧಿಕಾರವಲ್ಲ. ಅಂತಿಮ ಅರ್ಹತೆ ಮತ್ತು ಮಂಜೂರಾತಿಯನ್ನು ಸಂಬಂಧಪಟ್ಟ ಸರ್ಕಾರಿ ಇಲಾಖೆಯೇ ನಿರ್ಧರಿಸುತ್ತದೆ.';

function formatForSpeech(text: string, language: Language): string {
  const replacement =
    language === 'kn'
      ? 'ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಕೊಂಡಿ ಪರದೆಯ ಮೇಲೆ ತೋರಿಸಲಾಗಿದೆ.'
      : 'Official portal link is shown on screen.';
  return text
    .replace(/https?:\/\/[^\s)]+/g, replacement)
    .replace(/\s+/g, ' ')
    .trim();
}

function detectIntent(query: string): string {
  const q = query.toLowerCase();
  if (/document|paper|certificate|required|need|ದಾಖಲೆ|ಪ್ರಮಾಣಪತ್ರ|ಕಾಗದಪತ್ರ|ಬೇಕಾದ/.test(q)) {
    return 'document_inquiry';
  }
  if (/apply|how to|steps|process|portal|link|website|ಅರ್ಜಿ|ಹೇಗೆ|ವೆಬ್‌ಸೈಟ್|ಪೋರ್ಟಲ್/.test(q)) {
    return 'application_guidance';
  }
  if (/eligib|qualify|suitable|for me|am i|ಸೂಕ್ತ|ಅರ್ಹ|ಸಿಗುತ್ತದೆಯೇ|ನಾನು ಅರ್ಹ/.test(q)) {
    return 'eligibility_inquiry';
  }
  if (/farmer|agriculture|kisan|crop|raitha|ರೈತ|ಕೃಷಿ|ಬೆಳೆ/.test(q)) {
    return 'farmer_schemes';
  }
  if (/student|education|scholarship|college|school|ವಿದ್ಯಾರ್ಥಿ|ಶಿಕ್ಷಣ|ವಿದ್ಯಾರ್ಥಿವೇತನ/.test(q)) {
    return 'education_schemes';
  }
  if (/woman|women|girl|bus|mahila|ಮಹಿಳೆ|ಹೆಣ್ಣು|ಗೃಹ ಲಕ್ಷ್ಮಿ|ಶಕ್ತಿ/.test(q)) {
    return 'women_schemes';
  }
  return 'scheme_lookup';
}

function detectOutOfScopeState(query: string): string | null {
  const otherStates = [
    'maharashtra',
    'tamil nadu',
    'kerala',
    'andhra pradesh',
    'telangana',
    'gujarat',
    'uttar pradesh',
    'bihar',
    'rajasthan',
    'delhi',
    'west bengal',
    'punjab',
    'odisha',
    'madhya pradesh',
  ];
  const lower = query.toLowerCase();
  for (const st of otherStates) {
    if (lower.includes(st)) return st;
  }
  return null;
}

function buildFollowUps(
  intent: string,
  profile: CitizenProfile | undefined,
  matched: Scheme[],
): { en: string[]; kn: string[] } {
  const en: string[] = [];
  const kn: string[] = [];

  if (intent === 'eligibility_inquiry' || matched.length === 0) {
    if (!profile?.state) {
      en.push('Do you reside in Karnataka or another Indian state?');
      kn.push('ನೀವು ಕರ್ನಾಟಕದಲ್ಲಿ ವಾಸಿಸುತ್ತಿದ್ದೀರಾ?');
    }
    if (!profile?.occupation && !profile?.is_farmer && !profile?.is_student) {
      en.push('What is your occupation or primary category (e.g., farmer, student, homemaker, unemployed graduate, senior citizen)?');
      kn.push('ನಿಮ್ಮ ವೃತ್ತಿ ಅಥವಾ ವರ್ಗ ಯಾವುದು (ಉದಾ: ರೈತ, ವಿದ್ಯಾರ್ಥಿ, ಗೃಹಿಣಿ, ನಿರುದ್ಯೋಗಿ ಪದವೀಧರ, ಹಿರಿಯ ನಾಗರಿಕ)?');
    }
    if (profile?.annual_income === undefined || profile?.annual_income === null) {
      en.push('What is your approximate annual household income or ration card type (BPL/APL)?');
      kn.push('ನಿಮ್ಮ ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಅಥವಾ ಪಡಿತರ ಚೀಟಿ ವಿಧ (BPL/APL) ಯಾವುದು?');
    }
  } else if (matched.length > 0) {
    const first = matched[0];
    en.push(`Would you like the required documents checklist for ${first.name_en}?`);
    kn.push(`${first.name_kn || first.name_en} ಯೋಜನೆಗೆ ಬೇಕಾದ ದಾಖಲೆಗಳ ಪಟ್ಟಿ ಬೇಕೇ?`);
    en.push(`Check your personal eligibility for ${first.name_en}`);
    kn.push(`${first.name_kn || first.name_en} ಯೋಜನೆಗೆ ನಿಮ್ಮ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ`);
  }

  return { en: en.slice(0, 3), kn: kn.slice(0, 3) };
}

function buildDeterministicResponses(
  intent: string,
  matched: Scheme[],
  profile?: CitizenProfile,
): { answer_en: string; answer_kn: string } {
  if (matched.length === 0) {
    return {
      answer_en:
        'I could not find a verified Central or Karnataka Government scheme in our current database matching your exact request. Please share whether you are looking for support as a farmer, student, woman, senior citizen, unemployed youth, or household, so I can check accurately.',
      answer_kn:
        'ನಮ್ಮ ಪರಿಶೀಲಿಸಿದ ದತ್ತಾಂಶದಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ನೇರವಾಗಿ ಹೊಂದಿಕೆಯಾಗುವ ಕೇಂದ್ರ ಅಥವಾ ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಯೋಜನೆ ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ನೀವು ರೈತರು, ವಿದ್ಯಾರ್ಥಿ, ಮಹಿಳೆ, ಹಿರಿಯ ನಾಗರಿಕರು ಅಥವಾ ನಿರುದ್ಯೋಗಿ ಯುವಕರು ಎಂಬುದನ್ನು ತಿಳಿಸಿ.',
    };
  }

  const top = matched[0];

  if (intent === 'document_inquiry') {
    const docsEn = top.required_documents_en.map((d, i) => `${i + 1}. ${d}`).join(' ');
    const docsKnList = top.required_documents_kn.length > 0 ? top.required_documents_kn : top.required_documents_en;
    const docsKn = docsKnList.map((d, i) => `${i + 1}. ${d}`).join(' ');
    return {
      answer_en: `For ${top.name_en} (${top.government_level}), the verified required documents are: ${docsEn} Official application portal: ${top.official_application_url}`,
      answer_kn: `${top.name_kn || top.name_en} (${top.government_level === 'Karnataka State' ? 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ' : 'ಕೇಂದ್ರ ಸರ್ಕಾರ'}) ಯೋಜನೆಗೆ ಬೇಕಾಗುವ ದಾಖಲೆಗಳು: ${docsKn} ಅಧಿಕೃತ ಪೋರ್ಟಲ್: ${top.official_application_url}`,
    };
  }

  if (intent === 'application_guidance') {
    const stepsEn = top.application_steps_en.map((s, i) => `Step ${i + 1}: ${s}`).join(' ');
    const stepsKnList = top.application_steps_kn.length > 0 ? top.application_steps_kn : top.application_steps_en;
    const stepsKn = stepsKnList.map((s, i) => `ಹಂತ ${i + 1}: ${s}`).join(' ');
    return {
      answer_en: `To apply for ${top.name_en}: ${stepsEn} Official portal: ${top.official_application_url}`,
      answer_kn: `${top.name_kn || top.name_en} ಯೋಜನೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನ: ${stepsKn} ಅಧಿಕೃತ ಪೋರ್ಟಲ್: ${top.official_application_url}`,
    };
  }

  if (intent === 'eligibility_inquiry') {
    if (profile && (profile.state || profile.age || profile.occupation || profile.is_farmer || profile.is_student)) {
      const ev = evaluateSchemeEligibility(top, profile);
      return {
        answer_en: `${top.name_en}: ${ev.explanation_en} Summary: ${top.eligibility_summary_en} Official source: ${top.official_source_url}`,
        answer_kn: `${top.name_kn || top.name_en}: ${ev.explanation_kn} ವಿವರ: ${top.eligibility_summary_kn || top.eligibility_summary_en} ಅಧಿಕೃತ ಮೂಲ: ${top.official_source_url}`,
      };
    }
    return {
      answer_en: `Eligibility for ${top.name_en}: ${top.eligibility_summary_en} To check your specific eligibility, please share your state (Karnataka), age, occupation, and household income/ration card status. Official source: ${top.official_source_url}`,
      answer_kn: `${top.name_kn || top.name_en} ಅರ್ಹತಾ ನಿಯಮಗಳು: ${top.eligibility_summary_kn || top.eligibility_summary_en} ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಲು ನಿಮ್ಮ ರಾಜ್ಯ, ವಯಸ್ಸು, ವೃತ್ತಿ ಮತ್ತು ಆದಾಯದ ವಿವರ ನೀಡಿ. ಅಧಿಕೃತ ಮೂಲ: ${top.official_source_url}`,
    };
  }

  // General or category lookup listing up to 3 verified schemes
  const summaryEn = matched
    .slice(0, 3)
    .map(
      (s, idx) =>
        `${idx + 1}. ${s.name_en} (${s.government_level}): ${s.benefits_en} Official link: ${s.official_application_url}`,
    )
    .join(' ');

  const summaryKn = matched
    .slice(0, 3)
    .map(
      (s, idx) =>
        `${idx + 1}. ${s.name_kn || s.name_en} (${s.government_level === 'Karnataka State' ? 'ಕರ್ನಾಟಕ' : 'ಕೇಂದ್ರ'}): ${s.benefits_kn || s.benefits_en} ಅಧಿಕೃತ ಕೊಂಡಿ: ${s.official_application_url}`,
    )
    .join(' ');

  return {
    answer_en: `Found ${matched.length} verified scheme(s) in our database. ${summaryEn}`,
    answer_kn: `ದತ್ತಾಂಶದಲ್ಲಿ ${matched.length} ಪರಿಶೀಲಿಸಿದ ಯೋಜನೆ(ಗಳು) ಲಭ್ಯವಿವೆ. ${summaryKn}`,
  };
}

async function tryGeminiGroundedSynthesis(
  query: string,
  language: Language,
  matchedSchemes: Scheme[],
  intent: string,
): Promise<{ answer_en: string; answer_kn: string } | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || matchedSchemes.length === 0) {
    return null;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const groundedContext = matchedSchemes.slice(0, 3).map((s) => ({
      name_en: s.name_en,
      name_kn: s.name_kn,
      government_level: s.government_level,
      department_en: s.department_en,
      eligibility_summary_en: s.eligibility_summary_en,
      eligibility_summary_kn: s.eligibility_summary_kn,
      benefits_en: s.benefits_en,
      benefits_kn: s.benefits_kn,
      required_documents_en: s.required_documents_en,
      required_documents_kn: s.required_documents_kn,
      application_steps_en: s.application_steps_en,
      official_application_url: s.official_application_url,
      official_source_url: s.official_source_url,
      verification_status: s.verification_status,
      missing_fields_note: s.missing_fields_note,
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Citizen question (${language}): "${query}"\nDetected intent: ${intent}\nVerified database schemes JSON:\n${JSON.stringify(groundedContext)}`,
      config: {
        systemInstruction:
          'You are Janasahayaka, a factual government scheme assistant for Central India and Karnataka schemes. STRICT GROUNDING RULE: Use ONLY the facts, numbers, URLs, and documents present in the provided Verified database schemes JSON. Never invent schemes, deadlines, rupee amounts, or links. If any detail is marked partial or requires portal verification, state that clearly. Keep answers concise (3-5 sentences), clear for rural citizens, and suitable to read aloud by text-to-speech. Provide both clear English (answer_en) and natural simple Kannada (answer_kn).',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            answer_en: { type: Type.STRING },
            answer_kn: { type: Type.STRING },
          },
          required: ['answer_en', 'answer_kn'],
        },
      },
    });

    const raw = (response.text ?? '').trim();
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { answer_en?: string; answer_kn?: string };
    if (parsed.answer_en && parsed.answer_kn) {
      return { answer_en: parsed.answer_en, answer_kn: parsed.answer_kn };
    }
    return null;
  } catch {
    return null;
  }
}

export async function runAssistantQuery(params: {
  schemes: Scheme[];
  query: string;
  language: Language;
  profile?: CitizenProfile;
  useAi?: boolean;
}): Promise<AssistantResponse> {
  const { schemes, query, language, profile, useAi = true } = params;
  const trimmed = query.trim();
  const intent = detectIntent(trimmed);

  // Geographical scope guard: Central & Karnataka State only
  const otherState = detectOutOfScopeState(trimmed);
  if (otherState) {
    const answer_en = `Janasahayaka only covers Central Government schemes applicable across India and Karnataka State Government schemes. Schemes specific to ${otherState} are not included in this database.`;
    const answer_kn = `ಜನಸಹಾಯಕವು ಭಾರತದಾದ್ಯಂತ ಅನ್ವಯಿಸುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆಗಳು ಮತ್ತು ಕರ್ನಾಟಕ ರಾಜ್ಯ ಸರ್ಕಾರದ ಯೋಜನೆಗಳನ್ನು ಮಾತ್ರ ಒಳಗೊಂಡಿದೆ. ಇತರ ರಾಜ್ಯಗಳ ಯೋಜನೆಗಳು ಈ ದತ್ತಾಂಶದಲ್ಲಿಲ್ಲ.`;
    return {
      intent: 'out_of_scope_state',
      answer_en,
      answer_kn,
      spoken_text: language === 'kn' ? answer_kn : answer_en,
      language,
      used_ai_synthesis: false,
      follow_up_questions_en: ['Show Central Government schemes available in Karnataka'],
      follow_up_questions_kn: ['ಕರ್ನಾಟಕದಲ್ಲಿ ಲಭ್ಯವಿರುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆಗಳನ್ನು ತೋರಿಸಿ'],
      matched_schemes: [],
      disclaimer_en: DISCLAIMER_EN,
      disclaimer_kn: DISCLAIMER_KN,
    };
  }

  const retrievalResults = retrieveRelevantSchemes(schemes, trimmed, 4);
  const matched = retrievalResults.map((r) => r.scheme);

  const followUps = buildFollowUps(intent, profile, matched);
  let answers = buildDeterministicResponses(intent, matched, profile);
  let used_ai_synthesis = false;

  if (useAi && matched.length > 0) {
    const aiResult = await tryGeminiGroundedSynthesis(trimmed, language, matched, intent);
    if (aiResult) {
      answers = aiResult;
      used_ai_synthesis = true;
    }
  }

  return {
    intent,
    answer_en: answers.answer_en,
    answer_kn: answers.answer_kn,
    spoken_text: formatForSpeech(language === 'kn' ? answers.answer_kn : answers.answer_en, language),
    language,
    used_ai_synthesis,
    follow_up_questions_en: followUps.en,
    follow_up_questions_kn: followUps.kn,
    matched_schemes: matched,
    disclaimer_en: DISCLAIMER_EN,
    disclaimer_kn: DISCLAIMER_KN,
  };
}
