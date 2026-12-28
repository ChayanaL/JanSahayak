export type Language = 'en' | 'kn';

export type GovernmentLevel = 'Central' | 'Karnataka State';

export type SchemeCategory =
  | 'Agriculture'
  | 'Education'
  | 'Healthcare'
  | 'Women & Child Welfare'
  | 'Employment'
  | 'Financial Assistance'
  | 'Housing'
  | 'Social Welfare';

export type VerificationStatus = 'verified' | 'partial' | 'needs_review';

export type GenderRestriction = 'any' | 'female' | 'male';

export interface Scheme {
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
  eligible_states: string[];
  occupations: string[];
  target_groups: string[];
  gender_restriction: GenderRestriction;
  required_documents_en: string[];
  required_documents_kn: string[];
  benefits_en: string;
  benefits_kn: string | null;
  application_steps_en: string[];
  application_steps_kn: string[];
  warnings_en: string | null;
  warnings_kn: string | null;
  official_application_url: string;
  official_source_url: string;
  last_verified_date: string;
  verification_status: VerificationStatus;
  missing_fields_note: string | null;
  keywords: string;
  created_at?: string;
  updated_at?: string;
}

export interface SchemeInput {
  slug?: string;
  name_en: string;
  name_kn?: string | null;
  description_en: string;
  description_kn?: string | null;
  government_level: GovernmentLevel;
  department_en: string;
  department_kn?: string | null;
  category: SchemeCategory;
  eligibility_summary_en: string;
  eligibility_summary_kn?: string | null;
  min_age?: number | null;
  max_age?: number | null;
  income_limit?: number | null;
  income_note_en?: string | null;
  income_note_kn?: string | null;
  eligible_states: string[];
  occupations: string[];
  target_groups: string[];
  gender_restriction?: GenderRestriction;
  required_documents_en: string[];
  required_documents_kn?: string[];
  benefits_en: string;
  benefits_kn?: string | null;
  application_steps_en: string[];
  application_steps_kn?: string[];
  warnings_en?: string | null;
  warnings_kn?: string | null;
  official_application_url: string;
  official_source_url: string;
  last_verified_date: string;
  verification_status: VerificationStatus;
  missing_fields_note?: string | null;
  keywords?: string;
}

export interface CitizenProfile {
  age?: number | null;
  state?: string;
  district?: string;
  occupation?: string;
  annual_income?: number | null;
  gender?: 'female' | 'male' | 'other' | '';
  is_farmer?: boolean;
  is_student?: boolean;
  is_bpl?: boolean;
  is_senior_citizen?: boolean;
  is_unemployed?: boolean;
  has_girl_child?: boolean;
  needs_text?: string;
}

export interface EligibilityConditionResult {
  field: string;
  label_en: string;
  label_kn: string;
  status: 'satisfied' | 'not_satisfied' | 'missing' | 'note';
  detail_en: string;
  detail_kn: string;
}

export interface EligibilityEvaluation {
  scheme: Scheme;
  overall_status: 'potentially_eligible' | 'needs_more_info' | 'not_matched';
  match_score: number;
  satisfied: EligibilityConditionResult[];
  not_satisfied: EligibilityConditionResult[];
  missing: EligibilityConditionResult[];
  notes: EligibilityConditionResult[];
  explanation_en: string;
  explanation_kn: string;
}

export interface SchemeRecommendation {
  scheme: Scheme;
  relevance_score: number;
  reason_en: string;
  reason_kn: string;
  eligibility_status: 'potentially_eligible' | 'needs_more_info' | 'not_matched';
  missing_details_en?: string[];
  missing_details_kn?: string[];
  satisfied_details_en?: string[];
  satisfied_details_kn?: string[];
}

export interface AssistantResponse {
  intent: string;
  answer_en: string;
  answer_kn: string;
  spoken_text: string;
  language: Language;
  used_ai_synthesis: boolean;
  follow_up_questions_en: string[];
  follow_up_questions_kn: string[];
  matched_schemes: Scheme[];
  disclaimer_en: string;
  disclaimer_kn: string;
}

export interface KnowledgeGraphData {
  nodes: Array<{
    id: string;
    label_en: string;
    label_kn: string;
    type: 'scheme' | 'category' | 'department' | 'beneficiary' | 'level';
    scheme_id?: number;
  }>;
  edges: Array<{
    source: string;
    target: string;
    relation: string;
  }>;
}

export interface ServerSpeechCapabilities {
  gnaniConfigured: boolean;
  ttsConfigured: boolean;
  sttConfigured: boolean;
  ttsProvider: 'gnani-timbre-v2.5' | 'none';
  sttProvider: 'gnani-prisma' | 'none';
  ttsModel: string;
  sttModel: string;
  kannadaVoiceName: string;
  englishVoiceName: string;
  kannadaTtsLanguage: string;
  englishTtsLanguage: string;
  configWarnings?: string[];
  setupNotice: string;
}

export interface CloudTtsResponse {
  audioContent: string;
  audioSegments?: string[];
  mimeType: string;
  provider: 'gnani-timbre-v2.5';
  voiceName: string;
  languageCode: string;
}

export interface CloudSttResponse {
  transcript: string;
  confidence: number | null;
  provider: 'gnani-prisma';
  languageCode: string;
  detectedLanguageCode?: string;
}

export interface MonitorSource {
  id: number;
  source_url: string;
  source_name: string;
  content_hash: string | null;
  last_checked_at: string | null;
  last_changed_at: string | null;
  last_status: string;
  created_at: string;
}

export interface MonitorCheckResultItem {
  source: string;
  status: 'changed' | 'unchanged' | 'error';
  message?: string;
}

export interface MonitorUpdateCandidate {
  id: number;
  source_id: number;
  source_name: string;
  source_title: string;
  source_url: string;
  content_hash: string;
  summary: string | null;
  status: 'pending' | 'reviewed' | 'dismissed';
  detected_at: string;
}

