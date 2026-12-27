import type { SchemeInput } from '../../src/types/scheme.ts';

export const VERIFIED_SCHEMES: SchemeInput[] = [
  {
    slug: 'pm-kisan',
    name_en: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    name_kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ (ಪಿಎಂ-ಕಿಸಾನ್)',
    description_en:
      'Central Sector income support scheme providing direct financial assistance to landholding farmer families across India to support agricultural input and domestic needs.',
    description_kn:
      'ದೇಶದಾದ್ಯಂತ ಭೂಹಿಡುವಳಿ ಹೊಂದಿರುವ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ಕೃಷಿ ವೆಚ್ಚ ಮತ್ತು ಕುಟುಂಬದ ಅಗತ್ಯಗಳನ್ನು ಪೂರೈಸಲು ನೇರ ಆರ್ಥಿಕ ನೆರವು ನೀಡುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    government_level: 'Central',
    department_en: 'Ministry of Agriculture & Farmers Welfare, Government of India',
    department_kn: 'ಕೃಷಿ ಮತ್ತು ರೈತ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    category: 'Agriculture',
    eligibility_summary_en:
      'Cultivable landholding farmer families as per state land records, subject to exclusion criteria (institutional landholders, constitutional post holders, income-tax payers, and certain pensioners are excluded).',
    eligibility_summary_kn:
      'ರಾಜ್ಯ ಭೂ ದಾಖಲೆಗಳ ಪ್ರಕಾರ ಕೃಷಿ ಯೋಗ್ಯ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತ ಕುಟುಂಬಗಳು ಅರ್ಹರು (ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರು, ಸಾಂವಿಧಾನಿಕ ಹುದ್ದೆದಾರರು ಮತ್ತು ಸಾಂಸ್ಥಿಕ ಭೂಮಾಲೀಕರಿಗೆ ವಿನಾಯಿತಿ ಇದೆ).',
    min_age: 18,
    max_age: null,
    income_limit: null,
    income_note_en: 'No fixed income ceiling, but income-tax payers and high-income institutional/professional categories are excluded under official guidelines.',
    income_note_kn: 'ನಿರ್ದಿಷ್ಟ ಆದಾಯ ಮಿತಿ ಇಲ್ಲ, ಆದರೆ ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರು ಮತ್ತು ಸರ್ಕಾರಿ ಉನ್ನತ ಹುದ್ದೆದಾರರು ಅನರ್ಹರಾಗಿರುತ್ತಾರೆ.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['farmer'],
    target_groups: ['farmer', 'rural_household'],
    gender_restriction: 'any',
    required_documents_en: [
      'Aadhaar Card (e-KYC mandatory)',
      'Landholding ownership records (RTC / Pahani in Karnataka)',
      'Aadhaar-seeded active bank account',
      'Mobile number linked to Aadhaar',
    ],
    required_documents_kn: [
      'ಆಧಾರ್ ಕಾರ್ಡ್ (ಇ-ಕೆವೈಸಿ ಕಡ್ಡಾಯ)',
      'ಜಮೀನು ಮಾಲೀಕತ್ವದ ದಾಖಲೆಗಳು (ಕರ್ನಾಟಕದಲ್ಲಿ ಪಹಣಿ / RTC)',
      'ಆಧಾರ್ ಲಿಂಕ್ ಆದ ಚಾಲ್ತಿಯಲ್ಲಿರುವ ಬ್ಯಾಂಕ್ ಖಾತೆ',
      'ಆಧಾರ್‌ಗೆ ಜೋಡಣೆಯಾದ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    ],
    benefits_en:
      '₹6,000 per year transferred in three equal installments of ₹2,000 every four months via Direct Benefit Transfer (DBT).',
    benefits_kn:
      'ಪ್ರತಿ ವರ್ಷ ₹6,000 ಆರ್ಥಿಕ ನೆರವು (ನಾಲ್ಕು ತಿಂಗಳಿಗೊಮ್ಮೆ ₹2,000 ರಂತೆ ಮೂರು ಕಂತುಗಳಲ್ಲಿ ನೇರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆ).',
    application_steps_en: [
      'Visit the official PM-KISAN portal (pmkisan.gov.in) or nearest Common Service Centre (CSC) / Grama One center.',
      'Select New Farmer Registration and verify Aadhaar number and state (Karnataka).',
      'Enter land record details (Survey/Khata number from RTC/Pahani) and bank details.',
      'Complete Aadhaar e-KYC online via OTP or biometric verification at CSC.',
      'Check application and installment status under Know Your Status on the portal.',
    ],
    application_steps_kn: [
      'ಅಧಿಕೃತ ಪಿಎಂ-ಕಿಸಾನ್ ಪೋರ್ಟಲ್ (pmkisan.gov.in) ಅಥವಾ ಹತ್ತಿರದ ಗ್ರಾಮ ಒನ್ / CSC ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.',
      'ಹೊಸ ರೈತ ನೋಂದಣಿ (New Farmer Registration) ಆಯ್ಕೆ ಮಾಡಿ ಆಧಾರ್ ಮತ್ತು ರಾಜ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ.',
      'ಜಮೀನು ದಾಖಲೆ ವಿವರಗಳು (ಪಹಣಿ / ಸರ್ವೆ ಸಂಖ್ಯೆ) ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.',
      'ಒಟಿಪಿ ಅಥವಾ ಬಯೋಮೆಟ್ರಿಕ್ ಮೂಲಕ ಆಧಾರ್ ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಳಿಸಿ.',
      'ಪೋರ್ಟಲ್‌ನಲ್ಲಿ Know Your Status ಮೂಲಕ ಅರ್ಜಿಯ ಸ್ಥಿತಿಗತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
    ],
    warnings_en:
      'e-KYC and land seeding verification are mandatory to receive installments. Never share bank OTPs or pay unofficial middlemen.',
    warnings_kn:
      'ಕಂತುಗಳನ್ನು ಪಡೆಯಲು ಇ-ಕೆವೈಸಿ ಮತ್ತು ಭೂ ದಾಖಲೆ ಜೋಡಣೆ ಕಡ್ಡಾಯವಾಗಿದೆ. ಯಾರಿಗೂ ಒಟಿಪಿ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
    official_application_url: 'https://pmkisan.gov.in/',
    official_source_url: 'https://pmkisan.gov.in/Documents/RevisedPM-KISANOperationalGuidelines.pdf',
    last_verified_date: '2026-01-15',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'farmer agriculture raitha kisan krishi land dbt 6000 pmkisan ರೈತ ಕೃಷಿ ಪಿಎಂ ಕಿಸಾನ್ ಜಮೀನು',
  },
  {
    slug: 'pmfby',
    name_en: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    name_kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (ಬೆಳೆ ವಿಮೆ)',
    description_en:
      'Central Government crop insurance scheme protecting farmers against crop loss caused by natural calamities, pests, and diseases from pre-sowing to post-harvest stages.',
    description_kn:
      'ಪ್ರಕೃತಿ ವಿಕೋಪಗಳು, ಕೀಟಗಳು ಮತ್ತು ರೋಗಗಳಿಂದ ಉಂಟಾಗುವ ಬೆಳೆ ನಷ್ಟದಿಂದ ರೈತರಿಗೆ ರಕ್ಷಣೆ ನೀಡುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಬೆಳೆ ವಿಮಾ ಯೋಜನೆ.',
    government_level: 'Central',
    department_en: 'Ministry of Agriculture & Farmers Welfare, Government of India',
    department_kn: 'ಕೃಷಿ ಮತ್ತು ರೈತ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    category: 'Agriculture',
    eligibility_summary_en:
      'All farmers including sharecroppers and tenant farmers growing notified crops in notified areas of Karnataka/India during Kharif and Rabi seasons.',
    eligibility_summary_kn:
      'ಅಧಿಸೂಚಿತ ಪ್ರದೇಶಗಳಲ್ಲಿ ಅಧಿಸೂಚಿತ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುವ ಮಾಲೀಕರು, ಗೇಣಿದಾರರು ಮತ್ತು ಪಾಲುದಾರ ರೈತರು ಅರ್ಹರು.',
    min_age: 18,
    max_age: null,
    income_limit: null,
    income_note_en: 'No income cap. Farmer premium share is capped at 2% for Kharif, 1.5% for Rabi, and 5% for commercial/horticultural crops.',
    income_note_kn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲ. ರೈತರ ವಿಮಾ ಕಂತು ಖಾರಿಫ್‌ಗೆ 2%, ರಬಿಗೆ 1.5% ಮತ್ತು ತೋಟಗಾರಿಕಾ ಬೆಳೆಗಳಿಗೆ 5% ಮೀರದಂತೆ ನಿಗದಿಯಾಗಿದೆ.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['farmer'],
    target_groups: ['farmer', 'rural_household'],
    gender_restriction: 'any',
    required_documents_en: [
      'Aadhaar Card',
      'Land Record (RTC / Pahani) or registered tenancy agreement',
      'Bank passbook copy',
      'Sowing certificate / crop declaration (Samrakshane portal in Karnataka)',
    ],
    required_documents_kn: [
      'ಆಧಾರ್ ಕಾರ್ಡ್',
      'ಪಹಣಿ (RTC) ಅಥವಾ ಗೇಣಿ ಒಪ್ಪಂದ ಪತ್ರ',
      'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಪ್ರತಿ',
      'ಬಿತ್ತನೆ ಪ್ರಮಾಣಪತ್ರ / ಬೆಳೆ ವಿವರ (ಕರ್ನಾಟಕದ ಸಂರಕ್ಷಣೆ ಪೋರ್ಟಲ್)',
    ],
    benefits_en:
      'Comprehensive insurance compensation for yield loss, prevented sowing, localized calamities (hailstorm/landslide), and post-harvest losses.',
    benefits_kn:
      'ಇಳುವರಿ ನಷ್ಟ, ಬಿತ್ತನೆ ವೈಫಲ್ಯ, ಆಲಿಕಲ್ಲು ಮಳೆ/ಭೂಕುಸಿತ ಮತ್ತು ಕೊಯ್ಲಿನ ನಂತರದ ನಷ್ಟಗಳಿಗೆ ಸಮಗ್ರ ಬೆಳೆ ವಿಮಾ ಪರಿಹಾರ.',
    application_steps_en: [
      'In Karnataka, farmers can apply via Samrakshane portal (samrakshane.karnataka.gov.in) or pmfby.gov.in, or through banks/PACS/Grama One.',
      'Select season (Kharif/Rabi) and notified crop for your taluk/hobli.',
      'Upload Aadhaar, land RTC details, and bank account details before the notified seasonal cut-off date.',
      'Pay the subsidized farmer premium share and keep the receipt/policy number.',
    ],
    application_steps_kn: [
      'ಕರ್ನಾಟಕದಲ್ಲಿ ಸಂರಕ್ಷಣೆ ಪೋರ್ಟಲ್ (samrakshane.karnataka.gov.in), pmfby.gov.in ಅಥವಾ ಬ್ಯಾಂಕ್/ಗ್ರಾಮ ಒನ್ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      'ನಿಮ್ಮ ತಾಲ್ಲೂಕು/ಹೋಬಳಿಗೆ ಅಧಿಸೂಚಿತವಾದ ಹಂಗಾಮು ಮತ್ತು ಬೆಳೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.',
      'ನಿಗದಿತ ಕೊನೆಯ ದಿನಾಂಕದೊಳಗೆ ಆಧಾರ್, ಪಹಣಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಿ.',
      'ರೈತರ ಪಾಲಿನ ವಿಮಾ ಕಂತನ್ನು ಪಾವತಿಸಿ ರಶೀದಿ ಪಡೆಯಿರಿ.',
    ],
    warnings_en:
      'Cut-off dates vary by crop and season in each district. Verify exact seasonal enrollment deadlines on the Karnataka Samrakshane or PMFBY portal.',
    warnings_kn:
      'ಪ್ರತಿ ಜಿಲ್ಲೆ ಮತ್ತು ಬೆಳೆಗೆ ಅರ್ಜಿ ಕೊನೆಯ ದಿನಾಂಕ ಬದಲಾಗುತ್ತದೆ; ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
    official_application_url: 'https://pmfby.gov.in/',
    official_source_url: 'https://samrakshane.karnataka.gov.in/',
    last_verified_date: '2026-01-15',
    verification_status: 'partial',
    missing_fields_note: 'Seasonal enrollment cut-off dates vary by crop and district; verify on Samrakshane portal.',
    keywords: 'crop insurance fasal bima bele vime samrakshane farmer agriculture ಬೆಳೆ ವಿಮೆ ರೈತ ಕೃಷಿ ಸಂರಕ್ಷಣೆ',
  },
  {
    slug: 'gruha-lakshmi-karnataka',
    name_en: 'Gruha Lakshmi Scheme (Karnataka)',
    name_kn: 'ಗೃಹ ಲಕ್ಷ್ಮಿ ಯೋಜನೆ (ಕರ್ನಾಟಕ)',
    description_en:
      'Karnataka State flagship welfare guarantee scheme providing monthly financial assistance directly to the woman head of eligible households.',
    description_kn:
      'ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಅರ್ಹ ಕುಟುಂಬಗಳ ಯಜಮಾನಿ ಮಹಿಳೆಯರಿಗೆ ಪ್ರತಿ ತಿಂಗಳು ನೇರ ಆರ್ಥಿಕ ನೆರವು ನೀಡುವ ಪ್ರಮುಖ ಗ್ಯಾರಂಟಿ ಯೋಜನೆ.',
    government_level: 'Karnataka State',
    department_en: 'Department of Women and Child Development, Government of Karnataka',
    department_kn: 'ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಅಭಿವೃದ್ಧಿ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    category: 'Women & Child Welfare',
    eligibility_summary_en:
      'Woman designated as head of household on a Karnataka BPL, APL, or Antyodaya ration card. Excluded if the woman or her spouse is an income-tax payer or GST-registered dealer.',
    eligibility_summary_kn:
      'ಕರ್ನಾಟಕದ ಬಿಪಿಎಲ್, ಎಪಿಎಲ್ ಅಥವಾ ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಕುಟುಂಬದ ಯಜಮಾನಿ ಎಂದು ನಮೂದಾದ ಮಹಿಳೆಯರು ಅರ್ಹರು (ಮಹಿಳೆ ಅಥವಾ ಪತಿ ಆದಾಯ ತೆರಿಗೆ / ಜಿಎಸ್‌ಟಿ ಪಾವತಿದಾರರಾಗಿರಬಾರದು).',
    min_age: 18,
    max_age: null,
    income_limit: null,
    income_note_en: 'No fixed rupee ceiling; eligibility is determined by ration card status and exclusion of Income Tax / GST payers.',
    income_note_kn: 'ನಿಗದಿತ ರೂಪಾಯಿ ಮಿತಿ ಬದಲು ಪಡಿತರ ಚೀಟಿ ಮತ್ತು ಆದಾಯ ತೆರಿಗೆ/ಜಿಎಸ್‌ಟಿ ವಿನಾಯಿತಿ ನಿಯಮ ಅನ್ವಯವಾಗುತ್ತದೆ.',
    eligible_states: ['Karnataka'],
    occupations: ['any', 'homemaker', 'farmer', 'daily_wage', 'self_employed'],
    target_groups: ['woman', 'bpl', 'rural_household'],
    gender_restriction: 'female',
    required_documents_en: [
      'Ration Card (Antyodaya, BPL, or APL) issued in Karnataka',
      'Aadhaar Card of the woman head of household',
      'Aadhaar Card of spouse (if married)',
      'Aadhaar-linked bank account details',
      'Active mobile number',
    ],
    required_documents_kn: [
      'ಕರ್ನಾಟಕದಲ್ಲಿ ನೀಡಲಾದ ಪಡಿತರ ಚೀಟಿ (ಅಂತ್ಯೋದಯ, ಬಿಪಿಎಲ್ ಅಥವಾ ಎಪಿಎಲ್)',
      'ಕುಟುಂಬದ ಯಜಮಾನಿ ಮಹಿಳೆಯ ಆಧಾರ್ ಕಾರ್ಡ್',
      'ಪತಿಯ ಆಧಾರ್ ಕಾರ್ಡ್ (ವಿವಾಹಿತರಾಗಿದ್ದರೆ)',
      'ಆಧಾರ್ ಜೋಡಣೆಯಾದ ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ',
      'ಚಾಲ್ತಿಯಲ್ಲಿರುವ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    ],
    benefits_en: '₹2,000 per month transferred directly via DBT to the bank account of the woman head of the family.',
    benefits_kn: 'ಕುಟುಂಬದ ಯಜಮಾನಿ ಮಹಿಳೆಯ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಪ್ರತಿ ತಿಂಗಳು ₹2,000 ನೇರ ನಗದು ವರ್ಗಾವಣೆ (DBT).',
    application_steps_en: [
      'Register through Seva Sindhu Guarantee Scheme portal (sevasindhugs.karnataka.gov.in) or visit Grama One / Bangalore One / Karnataka One / Bapuji Seva Kendra.',
      'Provide Ration Card number and verify the woman head of family.',
      'Complete Aadhaar verification via OTP or biometric authentication.',
      'Ensure bank account e-KYC and Aadhaar seeding (NPCI mapping) are active at your bank.',
    ],
    application_steps_kn: [
      'ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್ (sevasindhugs.karnataka.gov.in) ಅಥವಾ ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್ / ಬಾಪೂಜಿ ಸೇವಾ ಕೇಂದ್ರದ ಮೂಲಕ ನೋಂದಾಯಿಸಿ.',
      'ಪಡಿತರ ಚೀಟಿ ಸಂಖ್ಯೆಯನ್ನು ನೀಡಿ ಕುಟುಂಬದ ಯಜಮಾನಿಯನ್ನು ದೃಢೀಕರಿಸಿ.',
      'ಒಟಿಪಿ ಅಥವಾ ಬಯೋಮೆಟ್ರಿಕ್ ಮೂಲಕ ಆಧಾರ್ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ.',
      'ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಆಧಾರ್ ಸೀಡಿಂಗ್ (NPCI) ಆಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    ],
    warnings_en:
      'Registration is completely free at official centers. Ensure Aadhaar-bank NPCI seeding is active to avoid DBT failures.',
    warnings_kn:
      'ಅಧಿಕೃತ ಕೇಂದ್ರಗಳಲ್ಲಿ ನೋಂದಣಿ ಉಚಿತವಾಗಿದೆ. ಹಣ ಜಮೆಯಾಗಲು ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಆಧಾರ್ NPCI ಸೀಡಿಂಗ್ ಕಡ್ಡಾಯ.',
    official_application_url: 'https://sevasindhugs.karnataka.gov.in/',
    official_source_url: 'https://dwcd.karnataka.gov.in/',
    last_verified_date: '2026-01-15',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'gruha lakshmi women 2000 karnataka ration card housewife mahila ಗೃಹ ಲಕ್ಷ್ಮಿ ಮಹಿಳೆ ಕರ್ನಾಟಕ 2000',
  },
  {
    slug: 'gruha-jyothi-karnataka',
    name_en: 'Gruha Jyothi Scheme (Karnataka)',
    name_kn: 'ಗೃಹ ಜ್ಯೋತಿ ಯೋಜನೆ (ಕರ್ನಾಟಕ)',
    description_en:
      'Karnataka State domestic electricity subsidy scheme providing free electricity up to 200 units per month for eligible residential households.',
    description_kn:
      'ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಅರ್ಹ ಗೃಹ ಬಳಕೆದಾರರಿಗೆ ತಿಂಗಳಿಗೆ ಗರಿಷ್ಠ 200 ಯೂನಿಟ್‌ಗಳವರೆಗೆ ಉಚಿತ ವಿದ್ಯುತ್ ನೀಡುವ ಯೋಜನೆ.',
    government_level: 'Karnataka State',
    department_en: 'Energy Department, Government of Karnataka (BESCOM / MESCOM / HESCOM / GESCOM / CESC)',
    department_kn: 'ಇಂಧನ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    category: 'Housing',
    eligibility_summary_en:
      'Domestic electricity consumers (including tenants) in Karnataka whose monthly consumption is within their 12-month historical average + 10% buffer, up to a maximum cap of 200 units per month.',
    eligibility_summary_kn:
      'ಕರ್ನಾಟಕದ ಗೃಹ ವಿದ್ಯುತ್ ಬಳಕೆದಾರರು (ಬಾಡಿಗೆದಾರರು ಸೇರಿ) ತಮ್ಮ ಕಳೆದ 12 ತಿಂಗಳ ಸರಾಸರಿ ಬಳಕೆ + 10% ಮಿತಿಯೊಳಗೆ ಗರಿಷ್ಠ 200 ಯೂನಿಟ್‌ಗಳವರೆಗೆ ಉಚಿತ ವಿದ್ಯುತ್ ಪಡೆಯಲು ಅರ್ಹರು.',
    min_age: null,
    max_age: null,
    income_limit: null,
    income_note_en: 'No income limit; applies only to residential domestic meters (one meter per Aadhaar/household). Commercial connections excluded.',
    income_note_kn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲ; ಕೇವಲ ಗೃಹ ವಿದ್ಯುತ್ ಸಂಪರ್ಕಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯ (ಪ್ರತಿ ಮನೆಗೆ ಒಂದು ಮೀಟರ್).',
    eligible_states: ['Karnataka'],
    occupations: ['any'],
    target_groups: ['rural_household', 'general', 'bpl'],
    gender_restriction: 'any',
    required_documents_en: [
      'Aadhaar Card of consumer/tenant',
      'Electricity Account ID / RR Number from ESCOM bill',
      'Rental agreement (if tenant)',
      'Active mobile number for OTP',
    ],
    required_documents_kn: [
      'ಬಳಕೆದಾರರ / ಬಾಡಿಗೆದಾರರ ಆಧಾರ್ ಕಾರ್ಡ್',
      'ವಿದ್ಯುತ್ ಬಿಲ್‌ನಲ್ಲಿರುವ ಖಾತೆ ಸಂಖ್ಯೆ (Account ID / RR Number)',
      'ಬಾಡಿಗೆ ಕರಾರು ಪತ್ರ (ಬಾಡಿಗೆದಾರರಾಗಿದ್ದರೆ)',
      'ಒಟಿಪಿಗಾಗಿ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    ],
    benefits_en:
      'Zero electricity bill up to entitled units (12-month average + 10%, max 200 units/month). If usage exceeds entitlement but is ≤200 units, consumer pays only the excess units; if >200 units, full bill applies.',
    benefits_kn:
      'ಅರ್ಹ ಯೂನಿಟ್‌ಗಳವರೆಗೆ (ಸರಾಸರಿ + 10%, ಗರಿಷ್ಠ 200 ಯೂನಿಟ್) ಶೂನ್ಯ ವಿದ್ಯುತ್ ಬಿಲ್. 200 ಯೂನಿಟ್ ಮೀರಿದರೆ ಪೂರ್ಣ ಬಿಲ್ ಪಾವತಿಸಬೇಕು.',
    application_steps_en: [
      'Open Seva Sindhu Gruha Jyothi portal (sevasindhugs.karnataka.gov.in) or visit Grama One / Karnataka One.',
      'Select your ESCOM (BESCOM, MESCOM, HESCOM, GESCOM, or CESC) and enter your Account ID.',
      'Enter Aadhaar number and verify via OTP.',
      'Submit and download the acknowledgment receipt.',
    ],
    application_steps_kn: [
      'ಸೇವಾ ಸಿಂಧು ಗೃಹ ಜ್ಯೋತಿ ಪೋರ್ಟಲ್ (sevasindhugs.karnataka.gov.in) ಅಥವಾ ಗ್ರಾಮ ಒನ್ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.',
      'ನಿಮ್ಮ ವಿದ್ಯುತ್ ಕಂಪನಿ (BESCOM/MESCOM/HESCOM/GESCOM/CESC) ಮತ್ತು Account ID ನಮೂದಿಸಿ.',
      'ಆಧಾರ್ ಸಂಖ್ಯೆ ನೀಡಿ ಒಟಿಪಿ ಮೂಲಕ ದೃಢೀಕರಿಸಿ.',
      'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಸ್ವೀಕೃತಿ ಪತ್ರವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.',
    ],
    warnings_en:
      'Consumption above 200 units in a billing cycle makes the entire bill payable for that month.',
    warnings_kn:
      'ತಿಂಗಳಿಗೆ 200 ಯೂನಿಟ್‌ಗಿಂತ ಹೆಚ್ಚು ವಿದ್ಯುತ್ ಬಳಸಿದರೆ ಆ ತಿಂಗಳ ಪೂರ್ಣ ಬಿಲ್ ಪಾವತಿಸಬೇಕಾಗುತ್ತದೆ.',
    official_application_url: 'https://sevasindhugs.karnataka.gov.in/',
    official_source_url: 'https://energy.karnataka.gov.in/',
    last_verified_date: '2026-01-15',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'gruha jyothi electricity current bill free 200 units bescom hescom karnataka ಗೃಹ ಜ್ಯೋತಿ ವಿದ್ಯುತ್ ಉಚಿತ',
  },
  {
    slug: 'shakti-karnataka',
    name_en: 'Shakti Scheme — Free Bus Travel for Women (Karnataka)',
    name_kn: 'ಶಕ್ತಿ ಯೋಜನೆ — ಮಹಿಳೆಯರಿಗೆ ಉಚಿತ ಬಸ್ ಪ್ರಯಾಣ (ಕರ್ನಾಟಕ)',
    description_en:
      'Karnataka State Transport guarantee scheme offering free bus travel for women and girl students domiciled in Karnataka across non-AC state road transport buses.',
    description_kn:
      'ಕರ್ನಾಟಕದ ನಿವಾಸಿ ಮಹಿಳೆಯರು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ ರಾಜ್ಯದ ನಾನ್-ಎಸಿ ಸರ್ಕಾರಿ ಬಸ್‌ಗಳಲ್ಲಿ ಉಚಿತ ಪ್ರಯಾಣ ಒದಗಿಸುವ ಶಕ್ತಿ ಯೋಜನೆ.',
    government_level: 'Karnataka State',
    department_en: 'Transport Department, Government of Karnataka (KSRTC, BMTC, NWKRTC, KKRTC)',
    department_kn: 'ಸಾರಿಗೆ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    category: 'Women & Child Welfare',
    eligibility_summary_en:
      'Women, girl students, and gender minorities domiciled in Karnataka traveling within Karnataka state borders on ordinary/express non-AC KSRTC, BMTC, NWKRTC, and KKRTC buses.',
    eligibility_summary_kn:
      'ಕರ್ನಾಟಕದ ನಿವಾಸಿ ಮಹಿಳೆಯರು, ವಿದ್ಯಾರ್ಥಿನಿಯರು ಮತ್ತು ಲಿಂಗತ್ವ ಅಲ್ಪಸಂಖ್ಯಾತರು ರಾಜ್ಯದೊಳಗೆ ಸಾಮಾನ್ಯ ಮತ್ತು ವೇಗದೂತ ನಾನ್-ಎಸಿ ಸರ್ಕಾರಿ ಬಸ್‌ಗಳಲ್ಲಿ ಪ್ರಯಾಣಿಸಲು ಅರ್ಹರು.',
    min_age: null,
    max_age: null,
    income_limit: null,
    income_note_en: 'No income limit; Karnataka domicile photo ID is required during travel.',
    income_note_kn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲ; ಪ್ರಯಾಣದ ವೇಳೆ ಕರ್ನಾಟಕ ವಿಳಾಸವಿರುವ ಗುರುತಿನ ಚೀಟಿ ತೋರಿಸಬೇಕು.',
    eligible_states: ['Karnataka'],
    occupations: ['any', 'student', 'farmer', 'employed'],
    target_groups: ['woman', 'student'],
    gender_restriction: 'female',
    required_documents_en: [
      'Valid Karnataka photo ID showing Karnataka address (Aadhaar, Voter ID, Driving License, or Shakti Smart Card when issued)',
    ],
    required_documents_kn: [
      'ಕರ್ನಾಟಕ ವಿಳಾಸವಿರುವ ಮಾನ್ಯ ಫೋಟೋ ಗುರುತಿನ ಚೀಟಿ (ಆಧಾರ್ ಕಾರ್ಡ್, ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ, ಡಿಎಲ್ ಇತ್ಯಾದಿ)',
    ],
    benefits_en:
      '100% fare-free travel (zero-value Shakti ticket) within Karnataka on City, Ordinary, and Express non-AC RTC buses.',
    benefits_kn:
      'ಕರ್ನಾಟಕದೊಳಗೆ ಸಿಟಿ, ಸಾಮಾನ್ಯ ಮತ್ತು ವೇಗದೂತ (Non-AC) ಸರ್ಕಾರಿ ಬಸ್‌ಗಳಲ್ಲಿ ಸಂಪೂರ್ಣ ಉಚಿತ ಪ್ರಯಾಣ.',
    application_steps_en: [
      'No separate advance application is required for general travel with a valid Karnataka address ID.',
      'Board any eligible non-AC KSRTC, BMTC, NWKRTC, or KKRTC bus within Karnataka.',
      'Present your Aadhaar or Karnataka domicile photo ID to the conductor to receive a zero-fare ticket.',
    ],
    application_steps_kn: [
      'ಸಾಮಾನ್ಯ ಪ್ರಯಾಣಕ್ಕೆ ಪ್ರತ್ಯೇಕ ಅರ್ಜಿ ಅಗತ್ಯವಿಲ್ಲ.',
      'ಕರ್ನಾಟಕದೊಳಗಿನ KSRTC, BMTC, NWKRTC ಅಥವಾ KKRTC ನಾನ್-ಎಸಿ ಬಸ್‌ಗಳಲ್ಲಿ ಪ್ರಯಾಣಿಸಿ.',
      'ನಿರ್ವಾಹಕರಿಗೆ ಆಧಾರ್ ಅಥವಾ ಕರ್ನಾಟಕ ನಿವಾಸಿ ಗುರುತಿನ ಚೀಟಿ ತೋರಿಸಿ ಶೂನ್ಯ ದರದ ಟಿಕೆಟ್ ಪಡೆಯಿರಿ.',
    ],
    warnings_en:
      'Not applicable on AC, luxury/sleeper buses (e.g., Airavat, Ambari) or interstate routes outside Karnataka.',
    warnings_kn:
      'ಎಸಿ, ಐಷಾರಾಮಿ ಬಸ್‌ಗಳು ಮತ್ತು ಅಂತರರಾಜ್ಯ ಮಾರ್ಗಗಳಿಗೆ (ಕರ್ನಾಟಕದಿಂದ ಹೊರಗೆ) ಈ ಯೋಜನೆ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.',
    official_application_url: 'https://sevasindhu.karnataka.gov.in/',
    official_source_url: 'https://ksrtc.karnataka.gov.in/',
    last_verified_date: '2026-01-15',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'shakti bus free travel women ksrtc bmtc karnataka ಶಕ್ತಿ ಯೋಜನೆ ಉಚಿತ ಬಸ್ ಪ್ರಯಾಣ ಮಹಿಳೆ',
  },
  {
    slug: 'yuva-nidhi-karnataka',
    name_en: 'Yuva Nidhi Scheme (Karnataka)',
    name_kn: 'ಯುವ ನಿಧಿ ಯೋಜನೆ (ಕರ್ನಾಟಕ)',
    description_en:
      'Karnataka State unemployment allowance supporting unemployed graduates and diploma holders domiciled in Karnataka for up to 24 months while they seek employment.',
    description_kn:
      'ಕರ್ನಾಟಕದ ನಿರುದ್ಯೋಗಿ ಪದವೀಧರರು ಮತ್ತು ಡಿಪ್ಲೊಮಾ ಪದವೀಧರರಿಗೆ ಉದ್ಯೋಗ ದೊರೆಯುವವರೆಗೆ ಗರಿಷ್ಠ 24 ತಿಂಗಳ ಕಾಲ ಮಾಸಿಕ ನಿರುದ್ಯೋಗ ಭತ್ಯೆ ನೀಡುವ ಯೋಜನೆ.',
    government_level: 'Karnataka State',
    department_en: 'Department of Skill Development, Entrepreneurship and Livelihood, Government of Karnataka',
    department_kn: 'ಕೌಶಲ್ಯಾಭಿವೃದ್ಧಿ, ಉದ್ಯಮಶೀಲತೆ ಮತ್ತು ಜೀವನೋಪಾಯ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    category: 'Employment',
    eligibility_summary_en:
      'Karnataka-domiciled youth who passed a degree or diploma in the eligible recent academic year and remain unemployed 6 months after passing, not pursuing higher education or self-employment loans.',
    eligibility_summary_kn:
      'ಅರ್ಹ ಶೈಕ್ಷಣಿಕ ವರ್ಷದಲ್ಲಿ ಪದವಿ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಉತ್ತೀರ್ಣರಾಗಿ 6 ತಿಂಗಳು ಕಳೆದರೂ ಉದ್ಯೋಗ ಸಿಗದ, ಉನ್ನತ ವ್ಯಾಸಂಗ ಮಾಡದ ಕರ್ನಾಟಕದ ನಿವಾಸಿ ಯುವಕರು ಅರ್ಹರು.',
    min_age: 18,
    max_age: 35,
    income_limit: null,
    income_note_en: 'Must not be employed in government/private sector, self-employed, or receiving ESI/PF/other unemployment benefits. Verify eligible graduation year on Seva Sindhu.',
    income_note_kn: 'ಸರ್ಕಾರಿ/ಖಾಸಗಿ ಉದ್ಯೋಗ, ಸ್ವಯಂ ಉದ್ಯೋಗ ಅಥವಾ ಇಎಸ್‌ಐ/ಪಿಎಫ್ ಸೌಲಭ್ಯ ಪಡೆಯುತ್ತಿರಬಾರದು.',
    eligible_states: ['Karnataka'],
    occupations: ['unemployed', 'student'],
    target_groups: ['unemployed', 'student'],
    gender_restriction: 'any',
    required_documents_en: [
      'Aadhaar Card',
      'Degree or Diploma marks cards / provisional certificate',
      'Karnataka Domicile / Study Certificate (minimum 6 years study in Karnataka)',
      'Aadhaar-linked bank account',
      'Monthly self-declaration of unemployment on Seva Sindhu',
    ],
    required_documents_kn: [
      'ಆಧಾರ್ ಕಾರ್ಡ್',
      'ಪದವಿ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಅಂಕಪಟ್ಟಿ / ಪ್ರಮಾಣಪತ್ರ',
      'ಕರ್ನಾಟಕದಲ್ಲಿ ಕನಿಷ್ಠ 6 ವರ್ಷ ಅಧ್ಯಯನ ಮಾಡಿದ ಪ್ರಮಾಣಪತ್ರ / ನಿವಾಸಿ ದಾಖಲೆ',
      'ಆಧಾರ್ ಜೋಡಣೆಯಾದ ಬ್ಯಾಂಕ್ ಖಾತೆ',
      'ಪ್ರತಿ ತಿಂಗಳು ಸೇವಾ ಸಿಂಧುವಿನಲ್ಲಿ ಸ್ವಯಂ ಘೋಷಣೆ',
    ],
    benefits_en:
      '₹3,000 per month for degree graduates and ₹1,500 per month for diploma holders for up to 24 months or until employed.',
    benefits_kn:
      'ಪದವೀಧರರಿಗೆ ಪ್ರತಿ ತಿಂಗಳು ₹3,000 ಮತ್ತು ಡಿಪ್ಲೊಮಾ ಪದವೀಧರರಿಗೆ ₹1,500 ಭತ್ಯೆ (ಗರಿಷ್ಠ 24 ತಿಂಗಳು ಅಥವಾ ಉದ್ಯೋಗ ಸಿಗುವವರೆಗೆ).',
    application_steps_en: [
      'Apply online via Seva Sindhu (sevasindhugs.karnataka.gov.in) or visit Grama One / Karnataka One.',
      'Verify Aadhaar and fetch academic records via NAD/DigiLocker or university details.',
      'Submit bank account details and domicile proof.',
      'Submit mandatory monthly unemployment self-declaration between the 1st and 25th (check current portal schedule) to continue DBT.',
    ],
    application_steps_kn: [
      'ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್ (sevasindhugs.karnataka.gov.in) ಅಥವಾ ಗ್ರಾಮ ಒನ್ ಕೇಂದ್ರದಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      'ಆಧಾರ್ ಪರಿಶೀಲಿಸಿ ಶೈಕ್ಷಣಿಕ ಪ್ರಮಾಣಪತ್ರ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.',
      'ಬ್ಯಾಂಕ್ ಖಾತೆ ಮತ್ತು ನಿವಾಸಿ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
      'ಪ್ರತಿ ತಿಂಗಳು ನಿರುದ್ಯೋಗ ಸ್ವಯಂ ಘೋಷಣೆಯನ್ನು ಸಲ್ಲಿಸುವುದನ್ನು ಮರೆಯಬೇಡಿ.',
    ],
    warnings_en:
      'Eligible graduation academic years are notified by the Government of Karnataka; verify current cohort eligibility on Seva Sindhu before applying.',
    warnings_kn:
      'ಅರ್ಹ ಪದವಿ ಉತ್ತೀರ್ಣ ವರ್ಷಗಳ ವಿವರವನ್ನು ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೃಢೀಕರಿಸಿಕೊಳ್ಳಿ.',
    official_application_url: 'https://sevasindhugs.karnataka.gov.in/',
    official_source_url: 'https://kaushalkar.karnataka.gov.in/',
    last_verified_date: '2026-01-15',
    verification_status: 'partial',
    missing_fields_note: 'Eligible academic graduation year cohort must be verified against current Karnataka Government notification on Seva Sindhu.',
    keywords: 'yuva nidhi unemployed graduate diploma 3000 1500 youth job karnataka ಯುವ ನಿಧಿ ನಿರುದ್ಯೋಗ ಪದವಿ ಡಿಪ್ಲೊಮಾ',
  },
  {
    slug: 'anna-bhagya-karnataka',
    name_en: 'Anna Bhagya Scheme (Karnataka)',
    name_kn: 'ಅನ್ನ ಭಾಗ್ಯ ಯೋಜನೆ (ಕರ್ನಾಟಕ)',
    description_en:
      'Karnataka State food security scheme providing free foodgrains (and/or DBT equivalent as notified) to Antyodaya Anna Yojana (AAY) and Priority Household (BPL) ration card beneficiaries.',
    description_kn:
      'ಕರ್ನಾಟಕದ ಅಂತ್ಯೋದಯ ಅನ್ನ ಯೋಜನೆ (AAY) ಮತ್ತು ಆದ್ಯತಾ ಕುಟುಂಬಗಳ (BPL) ಪಡಿತರ ಚೀಟಿದಾರರಿಗೆ ಉಚಿತ ಆಹಾರ ಧಾನ್ಯ / ಆಹಾರ ಭದ್ರತೆ ಒದಗಿಸುವ ಯೋಜನೆ.',
    government_level: 'Karnataka State',
    department_en: 'Department of Food, Civil Supplies and Consumer Affairs, Government of Karnataka',
    department_kn: 'ಆಹಾರ, ನಾಗರಿಕ ಸರಬರಾಜು ಮತ್ತು ಗ್ರಾಹಕರ ವ್ಯವಹಾರಗಳ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    category: 'Social Welfare',
    eligibility_summary_en:
      'Holders of valid Karnataka Antyodaya Anna Yojana (AAY) or Priority Household (BPL) ration cards with completed Aadhaar e-KYC for family members.',
    eligibility_summary_kn:
      'ಕುಟುಂಬದ ಸದಸ್ಯರ ಆಧಾರ್ ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಂಡಿರುವ ಮಾನ್ಯ ಕರ್ನಾಟಕ ಅಂತ್ಯೋದಯ (AAY) ಅಥವಾ ಬಿಪಿಎಲ್ (BPL) ಪಡಿತರ ಚೀಟಿದಾರರು ಅರ್ಹರು.',
    min_age: null,
    max_age: null,
    income_limit: 120000,
    income_note_en: 'BPL ration card eligibility in Karnataka generally requires annual family income below ₹1,20,000 along with non-possession of excluded assets; verify exact BPL criteria on Ahara portal.',
    income_note_kn: 'ಬಿಪಿಎಲ್ ಪಡಿತರ ಚೀಟಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ₹1,20,000 ಒಳಗಿರಬೇಕು; ನಿಖರ ನಿಯಮಗಳನ್ನು ಆಹಾರ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
    eligible_states: ['Karnataka'],
    occupations: ['any'],
    target_groups: ['bpl', 'rural_household'],
    gender_restriction: 'any',
    required_documents_en: [
      'Valid Karnataka BPL (PHH) or Antyodaya (AAY) Ration Card',
      'Aadhaar Cards of all family members (e-KYC completed)',
      'Aadhaar-seeded bank account of head of family (for DBT where applicable)',
    ],
    required_documents_kn: [
      'ಮಾನ್ಯ ಕರ್ನಾಟಕ ಬಿಪಿಎಲ್ (BPL) ಅಥವಾ ಅಂತ್ಯೋದಯ (AAY) ಪಡಿತರ ಚೀಟಿ',
      'ಕುಟುಂಬದ ಎಲ್ಲಾ ಸದಸ್ಯರ ಆಧಾರ್ ಕಾರ್ಡ್ (ಇ-ಕೆವೈಸಿ ಆಗಿರಬೇಕು)',
      'ಕುಟುಂಬದ ಮುಖ್ಯಸ್ಥರ ಆಧಾರ್ ಲಿಂಕ್ ಆದ ಬ್ಯಾಂಕ್ ಖಾತೆ',
    ],
    benefits_en:
      'Total 10 kg foodgrain entitlement per beneficiary per month (combining NFSA allocation and State allocation/DBT as per active Government of Karnataka order). Verify current grain vs DBT split at Fair Price Shop / Ahara portal.',
    benefits_kn:
      'ಪ್ರತಿ ಸದಸ್ಯರಿಗೆ ತಿಂಗಳಿಗೆ ಒಟ್ಟು 10 ಕೆ.ಜಿ ಆಹಾರ ಧಾನ್ಯದ ಹಕ್ಕು (ಸರ್ಕಾರದ ಚಾಲ್ತಿ ಆದೇಶದಂತೆ ಧಾನ್ಯ ಅಥವಾ ನಗದು ವರ್ಗಾವಣೆ — ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿ/ಆಹಾರ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ).',
    application_steps_en: [
      'Ensure you hold an active BPL or AAY ration card listed on ahara.karnataka.gov.in.',
      'Complete Aadhaar e-KYC for every family member at your Fair Price Shop (Nyaya Bele Angadi).',
      'Collect monthly ration entitlement at the Fair Price Shop or verify DBT status on Ahara portal.',
    ],
    application_steps_kn: [
      'ahara.karnataka.gov.in ನಲ್ಲಿ ನಿಮ್ಮ ಬಿಪಿಎಲ್ ಅಥವಾ ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿ ಸಕ್ರಿಯವಾಗಿರುವುದನ್ನು ಪರಿಶೀಲಿಸಿ.',
      'ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿಯಲ್ಲಿ ಕುಟುಂಬದ ಎಲ್ಲಾ ಸದಸ್ಯರ ಆಧಾರ್ ಇ-ಕೆವೈಸಿ ಮಾಡಿಸಿ.',
      'ಪ್ರತಿ ತಿಂಗಳು ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿಯಿಂದ ಪಡಿತರ ಪಡೆಯಿರಿ ಅಥವಾ ಆಹಾರ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ.',
    ],
    warnings_en:
      'Whether the additional 5 kg is delivered as grain or cash DBT depends on active state procurement notifications; check ahara.karnataka.gov.in.',
    warnings_kn:
      'ಹೆಚ್ಚುವರಿ 5 ಕೆ.ಜಿ ಧಾನ್ಯ ರೂಪದಲ್ಲೋ ಅಥವಾ ನಗದು ರೂಪದಲ್ಲೋ ಎಂಬುದನ್ನು ಆಹಾರ ಇಲಾಖೆಯ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
    official_application_url: 'https://ahara.karnataka.gov.in/',
    official_source_url: 'https://ahara.karnataka.gov.in/',
    last_verified_date: '2026-01-15',
    verification_status: 'partial',
    missing_fields_note: 'Grain vs DBT cash split may vary per active State notification; verify on Ahara portal.',
    keywords: 'anna bhagya ration rice bpl aay food grain karnataka ahara ಅನ್ನ ಭಾಗ್ಯ ಪಡಿತರ ಅಕ್ಕಿ ಬಿಪಿಎಲ್',
  },
  {
    slug: 'ab-pmjay-arogya-karnataka',
    name_en: 'Ayushman Bharat – Arogya Karnataka (AB-PMJAY)',
    name_kn: 'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ – ಆರೋಗ್ಯ ಕರ್ನಾಟಕ (AB-PMJAY)',
    description_en:
      'Joint Central and Karnataka State health assurance scheme providing cashless secondary and tertiary hospitalization coverage at empanelled public and private hospitals.',
    description_kn:
      'ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಜಂಟಿ ಆರೋಗ್ಯ ವಿಮಾ ಯೋಜನೆಯಾಗಿದ್ದು, ನೋಂದಾಯಿತ ಸರ್ಕಾರಿ ಮತ್ತು ಖಾಸಗಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ನಗದು ರಹಿತ ಚಿಕಿತ್ಸೆ ಒದಗಿಸುತ್ತದೆ.',
    government_level: 'Karnataka State',
    department_en: 'Suvarna Arogya Suraksha Trust (Karnataka) / National Health Authority (GoI)',
    department_kn: 'ಸುವರ್ಣ ಆರೋಗ್ಯ ಸುರಕ್ಷಾ ಟ್ರಸ್ಟ್ / ರಾಷ್ಟ್ರೀಯ ಆರೋಗ್ಯ ಪ್ರಾಧಿಕಾರ',
    category: 'Healthcare',
    eligibility_summary_en:
      'Karnataka BPL / SECC-listed families receive full cashless coverage up to ₹5 lakh/year; APL families in Karnataka are eligible on a co-payment basis (30% coverage up to ₹1.5 lakh/year as per state norms). Senior citizens 70+ have additional central AB-PMJAY Vaya Vandana provisions.',
    eligibility_summary_kn:
      'ಕರ್ನಾಟಕದ ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹5 ಲಕ್ಷದವರೆಗೆ ಉಚಿತ ಚಿಕಿತ್ಸೆ; ಎಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ಸಹ-ಪಾವತಿ (Co-payment) ಆಧಾರದ ಮೇಲೆ ₹1.5 ಲಕ್ಷದವರೆಗೆ ಸೌಲಭ್ಯ.',
    min_age: null,
    max_age: null,
    income_limit: null,
    income_note_en: 'Coverage depends on BPL/SECC ration card vs APL status rather than a single rupee cutoff.',
    income_note_kn: 'ಬಿಪಿಎಲ್ ಅಥವಾ ಎಪಿಎಲ್ ಪಡಿತರ ಚೀಟಿ ಆಧಾರದ ಮೇಲೆ ಚಿಕಿತ್ಸಾ ವೆಚ್ಚದ ಮಿತಿ ನಿರ್ಧರಿಸಲ್ಪಡುತ್ತದೆ.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['any'],
    target_groups: ['bpl', 'senior_citizen', 'rural_household', 'general'],
    gender_restriction: 'any',
    required_documents_en: [
      'Aadhaar Card',
      'Karnataka Ration Card (BPL or APL)',
      'AB-ArK / Ayushman Card (generated at Grama One, Karnataka One, or Arogya Mitra desk at hospitals)',
    ],
    required_documents_kn: [
      'ಆಧಾರ್ ಕಾರ್ಡ್',
      'ಕರ್ನಾಟಕ ಪಡಿತರ ಚೀಟಿ (ಬಿಪಿಎಲ್ ಅಥವಾ ಎಪಿಎಲ್)',
      'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ – ಆರೋಗ್ಯ ಕರ್ನಾಟಕ ಕಾರ್ಡ್',
    ],
    benefits_en:
      'Cashless hospitalization for covered secondary and tertiary procedures up to ₹5,00,000 per family per year for eligible BPL/SECC households.',
    benefits_kn:
      'ಅರ್ಹ ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಪ್ರತಿ ವರ್ಷ ₹5,00,000 ವರೆಗೆ ನಗದು ರಹಿತ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಮತ್ತು ಒಳರೋಗಿ ಚಿಕಿತ್ಸೆ.',
    application_steps_en: [
      'Check eligibility on beneficiary.nha.gov.in or arogya.karnataka.gov.in.',
      'Visit nearest Grama One, Karnataka One, or hospital Arogya Mitra counter with Aadhaar and Ration Card to get your AB-ArK Health Card.',
      'For treatment, visit a government hospital first (or get referral as per state referral rules for private empanelled hospitals).',
    ],
    application_steps_kn: [
      'beneficiary.nha.gov.in ಅಥವಾ arogya.karnataka.gov.in ನಲ್ಲಿ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ.',
      'ಆಧಾರ್ ಮತ್ತು ಪಡಿತರ ಚೀಟಿಯೊಂದಿಗೆ ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್ ಅಥವಾ ಆಸ್ಪತ್ರೆಯ ಆರೋಗ್ಯ ಮಿತ್ರ ಕೇಂದ್ರದಲ್ಲಿ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ.',
      'ಚಿಕಿತ್ಸೆಗಾಗಿ ಮೊದಲು ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗೆ ಭೇಟಿ ನೀಡಿ (ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ಖಾಸಗಿ ಆಸ್ಪತ್ರೆಗೆ ರೆಫರಲ್ ಪಡೆಯಿರಿ).',
    ],
    warnings_en:
      'Referral from a government hospital is generally required before visiting private empanelled hospitals except in specified emergencies. Verify rules at Arogya Mitra desk.',
    warnings_kn:
      'ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಹೊರತುಪಡಿಸಿ ಖಾಸಗಿ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆಗೆ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಯ ರೆಫರಲ್ ಅಗತ್ಯವಿರುತ್ತದೆ.',
    official_application_url: 'https://beneficiary.nha.gov.in/',
    official_source_url: 'https://arogya.karnataka.gov.in/',
    last_verified_date: '2026-01-15',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'ayushman bharat arogya karnataka health hospital medical insurance 5 lakh ಆಯುಷ್ಮಾನ್ ಆರೋಗ್ಯ ಕರ್ನಾಟಕ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆ',
  },
  {
    slug: 'raitha-vidya-nidhi-karnataka',
    name_en: 'Raitha Vidya Nidhi Scholarship (Karnataka)',
    name_kn: 'ರೈತ ವಿದ್ಯಾನಿಧಿ ವಿದ್ಯಾರ್ಥಿವೇತನ (ಕರ್ನಾಟಕ)',
    description_en:
      'Karnataka State scholarship scheme supporting higher education for children of farmers pursuing post-matric, ITI, diploma, undergraduate, and postgraduate courses.',
    description_kn:
      'ಕರ್ನಾಟಕದ ರೈತರ ಮಕ್ಕಳ ಉನ್ನತ ಶಿಕ್ಷಣವನ್ನು (ಪಿಯುಸಿ, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ, ಪದವಿ ಮತ್ತು ಸ್ನಾತಕೋತ್ತರ) ಪ್ರೋತ್ಸಾಹಿಸಲು ನೀಡುವ ರಾಜ್ಯ ಸರ್ಕಾರದ ವಿದ್ಯಾರ್ಥಿವೇತನ.',
    government_level: 'Karnataka State',
    department_en: 'Department of Agriculture, Government of Karnataka',
    department_kn: 'ಕೃಷಿ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    category: 'Education',
    eligibility_summary_en:
      'Children of farmers registered in Karnataka FRUITS database (holding agricultural land), enrolled in recognized Class 11/PUC, ITI, Diploma, Degree, or PG courses in Karnataka.',
    eligibility_summary_kn:
      'ಕರ್ನಾಟಕದ FRUITS ತಂತ್ರಾಂಶದಲ್ಲಿ ನೋಂದಾಯಿತ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತರ ಮಕ್ಕಳು (ಪಿಯುಸಿ, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ, ಪದವಿ, ಸ್ನಾತಕೋತ್ತರ ವಿದ್ಯಾರ್ಥಿಗಳು) ಅರ್ಹರು.',
    min_age: 15,
    max_age: 30,
    income_limit: null,
    income_note_en: 'No separate family income cap under Raitha Vidya Nidhi; parent must have valid Farmer ID in FRUITS portal.',
    income_note_kn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲ, ಆದರೆ ಪೋಷಕರು FRUITS ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ರೈತ ಗುರುತಿನ ಸಂಖ್ಯೆ (FID) ಹೊಂದಿರಬೇಕು.',
    eligible_states: ['Karnataka'],
    occupations: ['student'],
    target_groups: ['student', 'farmer'],
    gender_restriction: 'any',
    required_documents_en: [
      'Student Aadhaar Card',
      'Parent Farmer ID (FRUITS ID) linked to RTC/Pahani',
      'SSLC / previous academic marks card and current college admission ID (SATS / University ID)',
      'Aadhaar-seeded student bank account',
    ],
    required_documents_kn: [
      'ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಕಾರ್ಡ್',
      'ಪೋಷಕರ FRUITS ರೈತ ಗುರುತಿನ ಸಂಖ್ಯೆ (FID)',
      'ಹಿಂದಿನ ತರಗತಿ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಪ್ರಸ್ತುತ ಕಾಲೇಜು ದಾಖಲಾತಿ ವಿವರ',
      'ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಜೋಡಣೆಯಾದ ಬ್ಯಾಂಕ್ ಖಾತೆ',
    ],
    benefits_en:
      'Annual scholarship ranging from ₹2,500 to ₹11,000 depending on course level and gender (check current active slab on Karnataka SSP portal).',
    benefits_kn:
      'ಕೋರ್ಸ್ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿ/ವಿದ್ಯಾರ್ಥಿನಿ ವರ್ಗಕ್ಕೆ ಅನುಗುಣವಾಗಿ ವಾರ್ಷಿಕ ₹2,500 ರಿಂದ ₹11,000 ವರೆಗೆ ವಿದ್ಯಾರ್ಥಿವೇತನ (ಪ್ರಸ್ತುತ ದರವನ್ನು SSP ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ).',
    application_steps_en: [
      'Ensure parent farmer details are registered with a FRUITS ID at local Raitha Samparka Kendra.',
      'Register/login on the Karnataka State Scholarship Portal (ssp.postmatric.karnataka.gov.in).',
      'Enter student Aadhaar, college SATS/registration details, and parent FRUITS ID.',
      'Verify and submit the application before the notified academic deadline.',
    ],
    application_steps_kn: [
      'ಪೋಷಕರ ಹೆಸರು ಹತ್ತಿರದ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರದ FRUITS ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನೋಂದಣಿಯಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
      'ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (ssp.postmatric.karnataka.gov.in) ನಲ್ಲಿ ಲಾಗಿನ್ ಆಗಿ.',
      'ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್, ಕಾಲೇಜು ವಿವರ ಮತ್ತು ಪೋಷಕರ FRUITS ID ನಮೂದಿಸಿ.',
      'ನಿಗದಿತ ದಿನಾಂಕದೊಳಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
    ],
    warnings_en:
      'Verify current academic-year budget continuity and slab amounts directly on ssp.postmatric.karnataka.gov.in.',
    warnings_kn:
      'ಪ್ರಸ್ತುತ ಶೈಕ್ಷಣಿಕ ವರ್ಷದ ವಿದ್ಯಾರ್ಥಿವೇತನ ದರ ಮತ್ತು ಕೊನೆಯ ದಿನಾಂಕವನ್ನು SSP ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೃಢೀಕರಿಸಿ.',
    official_application_url: 'https://ssp.postmatric.karnataka.gov.in/',
    official_source_url: 'https://raitamitra.karnataka.gov.in/',
    last_verified_date: '2026-01-15',
    verification_status: 'partial',
    missing_fields_note: 'Annual slab continuity and application deadlines should be confirmed each academic year on SSP.',
    keywords: 'raitha vidya nidhi farmer student scholarship education fruits ssp karnataka ರೈತ ವಿದ್ಯಾನಿಧಿ ವಿದ್ಯಾರ್ಥಿ ಶಿಕ್ಷಣ',
  },
  {
    slug: 'karnataka-ssp-scholarships',
    name_en: 'Karnataka State Scholarship Portal (SSP) — Unified Scholarship Resource',
    name_kn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ತಂತ್ರಾಂಶ (SSP) — ಏಕೀಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್',
    description_en:
      'Unified Karnataka State Government e-governance portal and resource (not a single standalone scheme) hosting Pre-Matric and Post-Matric scholarships and fee reimbursements from Social Welfare, Tribal Welfare, Backward Classes Welfare, Minority Welfare, Technical/Collegiate/Medical/AYUSH Education, Disability Welfare, and allied Boards.',
    description_kn:
      'ಸಮಾಜ ಕಲ್ಯಾಣ, ಪರಿಶಿಷ್ಟ ವರ್ಗ, ಹಿಂದುಳಿದ ವರ್ಗ, ಅಲ್ಪಸಂಖ್ಯಾತ ಕಲ್ಯಾಣ, ತಾಂತ್ರಿಕ/ಕಾಲೇಜು ಶಿಕ್ಷಣ ಮತ್ತು ಅಂಗವಿಕಲರ ಕಲ್ಯಾಣ ಇಲಾಖೆಗಳ ಪ್ರೀ-ಮೆಟ್ರಿಕ್ ಮತ್ತು ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಒಂದೇ ಕಡೆ ಒದಗಿಸುವ ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಏಕೀಕೃತ ಪೋರ್ಟಲ್/ಸಂಪನ್ಮೂಲ.',
    government_level: 'Karnataka State',
    department_en: 'Centre for e-Governance / Social Welfare, Tribal Welfare, Backward Classes & Minority Welfare Departments, GoK',
    department_kn: 'ಇ-ಆಡಳಿತ ಕೇಂದ್ರ / ಸಮಾಜ ಕಲ್ಯಾಣ, ಹಿಂದುಳಿದ ವರ್ಗ ಮತ್ತು ಅಲ್ಪಸಂಖ್ಯಾತರ ಕಲ್ಯಾಣ ಇಲಾಖೆಗಳು, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    category: 'Education',
    eligibility_summary_en:
      'Resource for Karnataka-domiciled students (Classes 1–10 Pre-Matric and Post-Class 10/ITI/Diploma/Degree/PG/Professional Post-Matric) belonging to SC, ST, OBC (Cat-1, 2A, 2B, 3A, 3B), Minority, Disability, or eligible farmer-child categories; exact eligibility and family income ceilings depend on the specific department scheme selected inside SSP.',
    eligibility_summary_kn:
      'ಕರ್ನಾಟಕದ ನಿವಾಸಿ ವಿದ್ಯಾರ್ಥಿಗಳು (1ರಿಂದ 10ನೇ ತರಗತಿ ಪ್ರೀ-ಮೆಟ್ರಿಕ್ ಹಾಗೂ ಪಿಯುಸಿ/ಐಟಿಐ/ಡಿಪ್ಲೊಮಾ/ಪದವಿ/ಸ್ನಾತಕೋತ್ತರ ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್) ಆಯಾ ಇಲಾಖೆಯ ಜಾತಿ, ಆದಾಯ ಮಿತಿ ಮತ್ತು ಕೋರ್ಸ್ ನಿಯಮಗಳಿಗೆ ಒಳಪಟ್ಟು SSP ಪೋರ್ಟಲ್ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
    min_age: 6,
    max_age: 35,
    income_limit: 250000,
    income_note_en: 'Portal-wide reference ceiling only: individual department schemes on SSP enforce separate income limits (e.g., ₹1,00,000 to ₹2,50,000+/year depending on SC/ST/OBC/Minority category and scheme).',
    income_note_kn: 'ಇದು ಪೋರ್ಟಲ್ ಉಲ್ಲೇಖ ಮಿತಿ ಮಾತ್ರ; ಪ್ರತಿ ಇಲಾಖೆಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆಗೆ ಪ್ರತ್ಯೇಕ ಆದಾಯ ಮಿತಿ (₹1,00,000 ರಿಂದ ₹2,50,000+) ಅನ್ವಯವಾಗುತ್ತದೆ.',
    eligible_states: ['Karnataka'],
    occupations: ['student'],
    target_groups: ['student', 'bpl'],
    gender_restriction: 'any',
    required_documents_en: [
      'Student Aadhaar Card (Aadhaar-seeded active bank account mandatory for DBT)',
      'Valid Karnataka Caste & Income Certificate (RD number from Nadakacheri)',
      'SATS ID (school students) or College/University Registration Number',
      'e-Attestation ID / Fee Receipt / Hostel Certificate (for Post-Matric & Vidyasiri)',
      'Active Aadhaar-linked mobile number for OTP verification',
    ],
    required_documents_kn: [
      'ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಕಾರ್ಡ್ (DBT ಗಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಆಧಾರ್ ಸೀಡಿಂಗ್ ಕಡ್ಡಾಯ)',
      'ನಾಡಕಚೇರಿಯಿಂದ ಪಡೆದ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (RD ಸಂಖ್ಯೆ)',
      'SATS ID (ಶಾಲಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ) ಅಥವಾ ಕಾಲೇಜು/ವಿಶ್ವವಿದ್ಯಾಲಯ ನೋಂದಣಿ ಸಂಖ್ಯೆ',
      'ಇ-ಅಟೆಸ್ಟೇಶನ್ ID / ಶುಲ್ಕ ರಶೀದಿ / ವಸತಿ ನಿಲಯ ಪ್ರಮಾಣಪತ್ರ (ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ ಮತ್ತು ವಿದ್ಯಾಸಿರಿ)',
      'ಒಟಿಪಿಗಾಗಿ ಆಧಾರ್ ಲಿಂಕ್ ಆದ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    ],
    benefits_en:
      'Single-window portal access to multiple Karnataka department scholarships including tuition/examination fee reimbursement, maintenance allowance, and Vidyasiri food & accommodation assistance.',
    benefits_kn:
      'ಕರ್ನಾಟಕದ ವಿವಿಧ ಇಲಾಖೆಗಳ ಬೋಧನಾ/ಪರೀಕ್ಷಾ ಶುಲ್ಕ ಮರುಪಾವತಿ, ನಿರ್ವಹಣಾ ಭತ್ಯೆ ಮತ್ತು ವಿದ್ಯಾಸಿರಿ ವಸತಿ-ಊಟದ ನೆರವಿನ ಯೋಜನೆಗಳಿಗೆ ಒಂದೇ ಪೋರ್ಟಲ್ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಸೌಲಭ್ಯ.',
    application_steps_en: [
      'Obtain valid Caste & Income Certificates (with RD numbers) from Nadakacheri / Atalji Janasnehi Kendra.',
      'Ensure the student bank account is Aadhaar-seeded (NPCI mapped) for DBT.',
      'Create an SSP ID on ssp.karnataka.gov.in (Pre-Matric) or ssp.postmatric.karnataka.gov.in (Post-Matric).',
      'Link Aadhaar, RD number, SATS/College Registration ID, and complete e-Attestation if required before submitting to the relevant department.',
    ],
    application_steps_kn: [
      'ನಾಡಕಚೇರಿಯಿಂದ RD ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಮಾನ್ಯ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು ಪಡೆಯಿರಿ.',
      'ವಿದ್ಯಾರ್ಥಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಆಧಾರ್ ಸೀಡಿಂಗ್ (NPCI) ಆಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
      'ಪ್ರೀ-ಮೆಟ್ರಿಕ್‌ಗೆ ssp.karnataka.gov.in ಅಥವಾ ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್‌ಗೆ ssp.postmatric.karnataka.gov.in ನಲ್ಲಿ SSP ಖಾತೆ ತೆರೆಯಿರಿ.',
      'ಆಧಾರ್, RD ಸಂಖ್ಯೆ, SATS/ಕಾಲೇಜು ವಿವರ ಮತ್ತು ಇ-ಅಟೆಸ್ಟೇಶನ್ ಪೂರ್ಣಗೊಳಿಸಿ ಸಂಬಂಧಪಟ್ಟ ಇಲಾಖೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
    ],
    warnings_en:
      'SSP is a multi-department scholarship portal, not a single scheme. Income thresholds, eligible courses, and submission deadlines are published separately by each department on SSP.',
    warnings_kn:
      'SSP ಒಂದೇ ಯೋಜನೆಯಲ್ಲ; ಇದು ಹಲವು ಇಲಾಖೆಗಳ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ ಆಗಿದೆ. ಆದಾಯ ಮಿತಿ ಮತ್ತು ಕೊನೆಯ ದಿನಾಂಕವನ್ನು ಆಯಾ ಇಲಾಖೆಯ ಅಧಿಸೂಚನೆಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
    official_application_url: 'https://ssp.postmatric.karnataka.gov.in/',
    official_source_url: 'https://ssp.karnataka.gov.in/',
    last_verified_date: '2026-12-13',
    verification_status: 'partial',
    missing_fields_note: 'Portal/resource aggregating multiple department schemes; specific amounts, income limits, and open deadlines vary per department notification on SSP.',
    keywords: 'ssp portal scholarship resource student college school sc st obc minority vidyasiri karnataka ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ ಕಾಲೇಜು ಶಾಲೆ ವಿದ್ಯಾಸಿರಿ',
  },
  {
    slug: 'pmay-gramin',
    name_en: 'Pradhan Mantri Awaas Yojana – Gramin (PMAY-G)',
    name_kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ – ಗ್ರಾಮೀಣ (PMAY-G)',
    description_en:
      'Central Government flagship rural housing scheme providing financial unit assistance to houseless families and households living in zero, one, or two-room kutcha houses to build pucca homes with basic amenities.',
    description_kn:
      'ಗ್ರಾಮೀಣ ಭಾಗದ ವಸತಿ ರಹಿತರು ಮತ್ತು ಕಚ್ಚಾ/ಶಿಥಿಲ ಮನೆಗಳಲ್ಲಿ ವಾಸಿಸುವ ಕುಟುಂಬಗಳಿಗೆ ಮೂಲಸೌಕರ್ಯಗಳೊಂದಿಗೆ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಿಸಲು ಕೇಂದ್ರ ಸರ್ಕಾರ ನೀಡುವ ಆರ್ಥಿಕ ನೆರವಿನ ಯೋಜನೆ.',
    government_level: 'Central',
    department_en: 'Ministry of Rural Development, Government of India',
    department_kn: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    category: 'Housing',
    eligibility_summary_en:
      'Rural houseless households or those living in kutcha walls/kutcha roof houses identified via SECC housing deprivation parameters and Awaas+ surveys, verified by Gram Sabhas (subject to official motorized-vehicle, mechanized-equipment, and income/tax exclusions).',
    eligibility_summary_kn:
      'SECC / Awaas+ ಸಮೀಕ್ಷೆಯಲ್ಲಿ ಗುರುತಿಸಲಾದ ಮತ್ತು ಗ್ರಾಮ ಸಭೆಯಿಂದ ಅನುಮೋದಿಸಲ್ಪಟ್ಟ ಗ್ರಾಮೀಣ ವಸತಿ ರಹಿತ ಅಥವಾ ಕಚ್ಚಾ ಮನೆ ಹೊಂದಿರುವ ಕುಟುಂಬಗಳು ಅರ್ಹರು (ಮೋಟಾರ್ ವಾಹನ/ಸರ್ಕಾರಿ ಉದ್ಯೋಗಿಗಳಿಗೆ ವಿನಾಯಿತಿ ಇದೆ).',
    min_age: 18,
    max_age: null,
    income_limit: null,
    income_note_en: 'Beneficiary selection uses SECC / Awaas+ deprivation lists and exclusion criteria (e.g., government employees, motorized vehicles, income-tax payers excluded) rather than an open self-application income cutoff.',
    income_note_kn: 'ಆಯ್ಕೆಯು SECC / Awaas+ ಸಮೀಕ್ಷೆ ಪಟ್ಟಿ ಮತ್ತು ಗ್ರಾಮ ಸಭೆ ಅನುಮೋದನೆಯನ್ನು ಆಧರಿಸಿದೆ.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['any', 'farmer', 'daily_wage'],
    target_groups: ['bpl', 'rural_household', 'woman'],
    gender_restriction: 'any',
    required_documents_en: [
      'Aadhaar Card of beneficiary and family members',
      'Aadhaar-linked active Bank / Post Office Passbook (for DBT)',
      'Self-declaration / affidavit confirming no pucca house ownership',
      'Land / site record (where applicable for construction)',
      'MGNREGA Job Card & Swachh Bharat Mission (SBM-G) details for convergence benefits',
    ],
    required_documents_kn: [
      'ಫಲಾನುಭವಿ ಮತ್ತು ಕುಟುಂಬ ಸದಸ್ಯರ ಆಧಾರ್ ಕಾರ್ಡ್',
      'ಆಧಾರ್ ಲಿಂಕ್ ಆದ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಖಾತೆ ಪುಸ್ತಕ',
      'ಪಕ್ಕಾ ಮನೆ ಹೊಂದಿಲ್ಲ ಎಂಬ ಸ್ವಯಂ ಘೋಷಣೆ',
      'ಜಮೀನು / ನಿವೇಶನ ದಾಖಲೆ (ಲಭ್ಯವಿದ್ದರೆ)',
      'ಮನರೇಗಾ ಉದ್ಯೋಗ ಚೀಟಿ ಮತ್ತು ಸ್ವಚ್ಛ ಭಾರತ್ ಮಿಷನ್ ವಿವರಗಳು (ಸಂಯೋಜನೆಗಾಗಿ)',
    ],
    benefits_en:
      'Unit assistance of ₹1,20,000 in plain areas (₹1,30,000 in hilly/difficult/IAP areas) credited via DBT, plus ₹12,000 toilet assistance through SBM-G convergence and 90/95 person-days of unskilled MGNREGS wage support.',
    benefits_kn:
      'ಸಮತಟ್ಟು ಪ್ರದೇಶದಲ್ಲಿ ₹1,20,000 (ಗುಡ್ಡಗಾಡು/ದುರ್ಗಮ ಪ್ರದೇಶದಲ್ಲಿ ₹1,30,000) ಮನೆ ನಿರ್ಮಾಣ ನೆರವು, ಜೊತೆಗೆ ಸ್ವಚ್ಛ ಭಾರತ್ ಮಿಷನ್ ಅಡಿ ಶೌಚಾಲಯಕ್ಕೆ ₹12,000 ಹಾಗೂ ಮನರೇಗಾ ಕೂಲಿ ದಿನಗಳ ಬೆಂಬಲ.',
    application_steps_en: [
      'Beneficiaries are identified from SECC / Awaas+ lists and verified by the Gram Sabha—there is no independent public online form.',
      'Visit pmayg.nic.in -> Stakeholders -> IAY/PMAYG Beneficiary (or AwaasPlus) to check your registration and waitlist status.',
      'If listed, submit Aadhaar, bank passbook, and consent details through your Gram Panchayat / Block Development Office for geo-tagged sanction.',
    ],
    application_steps_kn: [
      'SECC / Awaas+ ಸಮೀಕ್ಷೆ ಪಟ್ಟಿ ಮತ್ತು ಗ್ರಾಮ ಸಭೆಯ ಮೂಲಕ ಫಲಾನುಭವಿಗಳನ್ನು ಗುರುತಿಸಲಾಗುತ್ತದೆ.',
      'pmayg.nic.in ನಲ್ಲಿ Stakeholders -> IAY/PMAYG Beneficiary ಮೂಲಕ ಪಟ್ಟಿಯಲ್ಲಿ ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
      'ಪಟ್ಟಿಯಲ್ಲಿ ಹೆಸರಿದ್ದರೆ ಗ್ರಾಮ ಪಂಚಾಯತಿ / ತಾಲ್ಲೂಕು ಪಂಚಾಯತ್ ಮೂಲಕ ಆಧಾರ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ದಾಖಲೆ ಸಲ್ಲಿಸಿ.',
    ],
    warnings_en:
      'Open direct self-applications are not accepted outside official Awaas+ surveys and Gram Sabha approvals. Verify status only on pmayg.nic.in.',
    warnings_kn:
      'Awaas+ ಸಮೀಕ್ಷೆ ಮತ್ತು ಗ್ರಾಮ ಸಭೆ ಅನುಮೋದನೆ ಇಲ್ಲದೆ ಪ್ರತ್ಯೇಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ; ಮಧ್ಯವರ್ತಿಗಳನ್ನು ನಂಬಬೇಡಿ.',
    official_application_url: 'https://pmayg.nic.in/',
    official_source_url: 'https://rural.gov.in/',
    last_verified_date: '2026-12-13',
    verification_status: 'partial',
    missing_fields_note: 'Beneficiary selection depends on SECC / Awaas+ survey waitlist and Gram Sabha verification cycles; check local Gram Panchayat / pmayg.nic.in.',
    keywords: 'pmayg pmay gramin awas yojana rural housing pucca house 120000 awaas+ ಗ್ರಾಮೀಣ ವಸತಿ ಆವಾಸ್ ಮನೆ',
  },
  {
    slug: 'basava-vasati-karnataka',
    name_en: 'Basava Vasati Yojana (Karnataka Housing Scheme)',
    name_kn: 'ಬಸವ ವಸತಿ ಯೋಜನೆ (ಕರ್ನಾಟಕ ವಸತಿ ಯೋಜನೆ)',
    description_en:
      'Karnataka State rural housing assistance scheme administered by Rajiv Gandhi Housing Corporation Limited (RGRHCL) to help houseless and economically weaker families construct permanent homes.',
    description_kn:
      'ಕರ್ನಾಟಕ ರಾಜ್ಯದ ವಸತಿ ರಹಿತ ಮತ್ತು ಆರ್ಥಿಕವಾಗಿ ಹಿಂದುಳಿದ ಕುಟುಂಬಗಳಿಗೆ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಿಸಿಕೊಳ್ಳಲು ರಾಜೀವ್ ಗಾಂಧಿ ವಸತಿ ನಿಗಮ (RGRHCL) ಮೂಲಕ ನೆರವು ನೀಡುವ ರಾಜ್ಯ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    government_level: 'Karnataka State',
    department_en: 'Rajiv Gandhi Housing Corporation Limited (RGRHCL), Housing Department, Government of Karnataka',
    department_kn: 'ರಾಜೀವ್ ಗಾಂಧಿ ವಸತಿ ನಿಗಮ ನಿಯಮಿತ (RGRHCL), ವಸತಿ ಇಲಾಖೆ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    category: 'Housing',
    eligibility_summary_en:
      'Permanent residents of Karnataka who are homeless or live in kutcha houses and do not own a pucca house anywhere in India, belonging to BPL/EWS/SC/ST/OBC/Minority categories as selected through Gram Panchayat / Ashraya Committee.',
    eligibility_summary_kn:
      'ಭಾರತದಲ್ಲಿ ಎಲ್ಲಿಯೂ ಪಕ್ಕಾ ಮನೆ ಹೊಂದಿರದ ಕರ್ನಾಟಕದ ಕಾಯಂ ನಿವಾಸಿ ಬಡ/ಬಿಪಿಎಲ್/ವಸತಿ ರಹಿತ ಕುಟುಂಬಗಳು ಗ್ರಾಮ ಪಂಚಾಯತಿ / ಆಶ್ರಯ ಸಮಿತಿ ಆಯ್ಕೆಯ ಮೂಲಕ ಅರ್ಹರಾಗುತ್ತಾರೆ.',
    min_age: 18,
    max_age: null,
    income_limit: 32000,
    income_note_en: 'Standard notified Basava Vasati annual income cap is ₹32,000/year (confirm any updated RGRHCL circular/BPL norms at Gram Panchayat or ashraya.karnataka.gov.in).',
    income_note_kn: 'ಬಸವ ವಸತಿ ಯೋಜನೆಯಡಿ ಸಾಮಾನ್ಯ ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿ ₹32,000 (ಹೊಸ ಸುತ್ತೋಲೆಗಳನ್ನು ಗ್ರಾಮ ಪಂಚಾಯತಿ ಅಥವಾ ಆಶ್ರಯ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೃಢೀಕರಿಸಿ).',
    eligible_states: ['Karnataka'],
    occupations: ['any', 'farmer', 'daily_wage'],
    target_groups: ['bpl', 'rural_household', 'woman'],
    gender_restriction: 'any',
    required_documents_en: [
      'Aadhaar Card',
      'Valid Income Certificate (from Nadakacheri / Revenue Department) & BPL Ration Card',
      'Caste Certificate (if applying under SC/ST/OBC/Minority quota)',
      'Site ownership / Hakku Patra / Gram Panchayat land record',
      'Aadhaar-seeded Bank Account Passbook & Passport photo',
    ],
    required_documents_kn: [
      'ಆಧಾರ್ ಕಾರ್ಡ್',
      'ನಾಡಕಚೇರಿಯ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಬಿಪಿಎಲ್ ಪಡಿತರ ಚೀಟಿ',
      'ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (ಅನ್ವಯವಾದರೆ)',
      'ನಿವೇಶನ ಹಕ್ಕುಪತ್ರ / ಜಮೀನು ದಾಖಲೆ',
      'ಆಧಾರ್ ಲಿಂಕ್ ಆದ ಬ್ಯಾಂಕ್ ಖಾತೆ ಪುಸ್ತಕ ಮತ್ತು ಭಾವಚಿತ್ರ',
    ],
    benefits_en:
      'Financial assistance for house construction typically ranging from ₹1.20 lakh to ₹1.50 lakh (released in construction-stage DBT installments, with a significant share routed via approved raw material support/Nirmithi Kendra norms as per RGRHCL guidelines).',
    benefits_kn:
      'ಮನೆ ನಿರ್ಮಾಣಕ್ಕೆ ಹಂತ ಹಂತವಾಗಿ ₹1.20 ಲಕ್ಷದಿಂದ ₹1.50 ಲಕ್ಷದವರೆಗೆ ಆರ್ಥಿಕ ನೆರವು ಮತ್ತು ಕಟ್ಟಡ ಸಾಮಗ್ರಿ ಬೆಂಬಲ (RGRHCL ಮಾರ್ಗಸೂಚಿಗಳ ಪ್ರಕಾರ).',
    application_steps_en: [
      'Submit application during Gram Panchayat / Ashraya beneficiary selection window with site, income, and BPL documents.',
      'Ashraya Committee / Gram Sabha finalizes the constituency/village target list.',
      'Track beneficiary approval and stage-wise DBT release on ashraya.karnataka.gov.in using Beneficiary ID or Ration Card details.',
    ],
    application_steps_kn: [
      'ಗ್ರಾಮ ಪಂಚಾಯತಿ / ಆಶ್ರಯ ಸಮಿತಿ ಅರ್ಜಿ ಆಹ್ವಾನಿಸಿದಾಗ ನಿವೇಶನ, ಆದಾಯ ಮತ್ತು ಬಿಪಿಎಲ್ ದಾಖಲೆಗಳೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      'ಆಶ್ರಯ ಸಮಿತಿ / ಗ್ರಾಮ ಸಭೆ ಫಲಾನುಭವಿಗಳ ಪಟ್ಟಿಯನ್ನು ಅಂತಿಮಗೊಳಿಸುತ್ತದೆ.',
      'ashraya.karnataka.gov.in ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಫಲಾನುಭವಿ ಸ್ಥಿತಿ ಮತ್ತು ಕಂತುಗಳ ಬಿಡುಗಡೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
    ],
    warnings_en:
      'Target allotments and income revisions depend on active RGRHCL cycles and Gram Panchayat / MLA Ashraya committee approvals; confirm current opening locally.',
    warnings_kn:
      'ಮನೆ ಹಂಚಿಕೆಯು ಗ್ರಾಮ ಪಂಚಾಯತಿ / ಆಶ್ರಯ ಸಮಿತಿಯ ಗುರಿ ಮತ್ತು ಚಾಲ್ತಿ ಸುತ್ತೋಲೆಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.',
    official_application_url: 'https://ashraya.karnataka.gov.in/',
    official_source_url: 'https://ashraya.karnataka.gov.in/',
    last_verified_date: '2026-12-13',
    verification_status: 'partial',
    missing_fields_note: 'Verify current RGRHCL income cap revisions, subsidy bracket, and active Gram Panchayat allotment windows on ashraya.karnataka.gov.in.',
    keywords: 'basava vasati yojana rgrhcl ashraya karnataka housing house ಮನೆ ಬಸವ ವಸತಿ ಆಶ್ರಯ ಕರ್ನಾಟಕ',
  },
  {
    slug: 'sandhya-suraksha-karnataka',
    name_en: 'Sandhya Suraksha Yojana (Senior Citizen Pension, Karnataka)',
    name_kn: 'ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಯೋಜನೆ (ವೃದ್ಧಾಪ್ಯ ವೇತನ, ಕರ್ನಾಟಕ)',
    description_en:
      'Karnataka State monthly social security pension for economically weaker senior citizens (including small/marginal farmers, weavers, fishermen, and unorganized sector elderly).',
    description_kn:
      'ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಆರ್ಥಿಕವಾಗಿ ಹಿಂದುಳಿದ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ (ಸಣ್ಣ ರೈತರು, ನೇಕಾರರು, ಮೀನುಗಾರರು, ಅಸಂಘಟಿತ ಕಾರ್ಮಿಕರು) ಪ್ರತಿ ತಿಂಗಳು ನೀಡುವ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿ ಯೋಜನೆ.',
    government_level: 'Karnataka State',
    department_en: 'Directorate of Social Security and Pensions, Revenue Department, GoK',
    department_kn: 'ಸಾಮಾಜಿಕ ಭದ್ರತೆ ಮತ್ತು ಪಿಂಚಣಿ ನಿರ್ದೇಶನಾಲಯ, ಕಂದಾಯ ಇಲಾಖೆ, ಕರ್ನಾಟಕ',
    category: 'Social Welfare',
    eligibility_summary_en:
      'Senior citizens aged 65 years and above residing in Karnataka whose combined annual income (self and spouse) does not exceed the notified threshold and who are not receiving other government pensions.',
    eligibility_summary_kn:
      'ಕರ್ನಾಟಕದ 65 ವರ್ಷ ಮತ್ತು ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ವಯಸ್ಸಿನ, ನಿಗದಿತ ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿಯೊಳಗಿರುವ ಮತ್ತು ಬೇರೆ ಯಾವುದೇ ಪಿಂಚಣಿ ಪಡೆಯದ ಹಿರಿಯ ನಾಗರಿಕರು ಅರ್ಹರು.',
    min_age: 65,
    max_age: null,
    income_limit: 20000,
    income_note_en: 'Historical Sandhya Suraksha income limit is ₹20,000/year (revised notifications or Indira Gandhi National Old Age Pension BPL rules may differ — verify at Nadakacheri).',
    income_note_kn: 'ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಆದಾಯ ಮಿತಿ ₹20,000/ವರ್ಷ (ಇತ್ತೀಚಿನ ಆದೇಶಗಳನ್ನು ನಾಡಕಚೇರಿಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ).',
    eligible_states: ['Karnataka'],
    occupations: ['any', 'farmer', 'daily_wage', 'unemployed'],
    target_groups: ['senior_citizen', 'bpl', 'farmer'],
    gender_restriction: 'any',
    required_documents_en: [
      'Aadhaar Card',
      'Age proof (Voter ID, Birth Certificate, SSLC, or Medical Age Certificate)',
      'Income Certificate from Nadakacheri / Tahsildar',
      'Bank passbook / Post Office account',
      'Passport-size photograph',
    ],
    required_documents_kn: [
      'ಆಧಾರ್ ಕಾರ್ಡ್',
      'ವಯಸ್ಸಿನ ದೃಢೀಕರಣ ಪತ್ರ (ಮತದಾರರ ಚೀಟಿ, ಜನನ ಪ್ರಮಾಣಪತ್ರ ಇತ್ಯಾದಿ)',
      'ನಾಡಕಚೇರಿ / ತಹಶೀಲ್ದಾರ್ ಅವರಿಂದ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ',
      'ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿ ಖಾತೆ ಪುಸ್ತಕ',
      'ಪಾಸ್‌ಪೋರ್ಟ್ ಅಳತೆಯ ಭಾವಚಿತ್ರ',
    ],
    benefits_en:
      'Monthly pension transferred to beneficiary bank/post office account (exact current monthly amount — e.g. ₹1,200/month under Karnataka social security pension revisions — should be verified at Nadakacheri).',
    benefits_kn:
      'ಅರ್ಹ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಪ್ರತಿ ತಿಂಗಳು ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಖಾತೆಗೆ ಮಾಸಿಕ ಪಿಂಚಣಿ (ಪ್ರಸ್ತುತ ನಿಖರ ಮೊತ್ತವನ್ನು ನಾಡಕಚೇರಿಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ).',
    application_steps_en: [
      'Visit your local Nadakacheri (Atalji Janasnehi Kendra) or apply via Seva Sindhu.',
      'Submit age proof, Karnataka residence proof, income certificate, and bank details.',
      'Revenue Inspector / Village Accountant verifies eligibility.',
      'Track sanction status on nadakacheri.karnataka.gov.in.',
    ],
    application_steps_kn: [
      'ಹತ್ತಿರದ ನಾಡಕಚೇರಿ (ಅಟಲ್‌ಜಿ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರ) ಅಥವಾ ಸೇವಾ ಸಿಂಧು ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      'ವಯಸ್ಸು, ವಿಳಾಸ, ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಿ.',
      'ಕಂದಾಯ ಅಧಿಕಾರಿಗಳ ಪರಿಶೀಲನೆಯ ನಂತರ ಪಿಂಚಣಿ ಮಂಜೂರಾಗುತ್ತದೆ.',
      'nadakacheri.karnataka.gov.in ನಲ್ಲಿ ಅರ್ಜಿ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ.',
    ],
    warnings_en:
      'Do not apply simultaneously for multiple old-age pensions. Verify exact current monthly pension rate and income ceiling at Nadakacheri.',
    warnings_kn:
      'ಒಂದೇ ಸಮಯದಲ್ಲಿ ಎರಡು ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಪಡೆಯುವಂತಿಲ್ಲ. ನಿಖರ ಪಿಂಚಣಿ ಮೊತ್ತವನ್ನು ನಾಡಕಚೇರಿಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
    official_application_url: 'https://nadakacheri.karnataka.gov.in/',
    official_source_url: 'https://dssp.karnataka.gov.in/',
    last_verified_date: '2026-01-15',
    verification_status: 'partial',
    missing_fields_note: 'Verify current revised monthly pension amount and income ceiling at Nadakacheri / DSSP.',
    keywords: 'senior citizen old age pension sandhya suraksha elderly 65 nadakacheri karnataka ವೃದ್ಧಾಪ್ಯ ವೇತನ ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಹಿರಿಯ ನಾಗರಿಕರು ಪಿಂಚಣಿ',
  },
  {
    slug: 'pm-mudra-yojana',
    name_en: 'Pradhan Mantri Mudra Yojana (PMMY)',
    name_kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಮುದ್ರಾ ಯೋಜನೆ (PMMY)',
    description_en:
      'Central Government micro-credit initiative enabling small business owners, artisans, shopkeepers, and service providers to access collateral-free loans through banks, MFIs, and NBFCs.',
    description_kn:
      'ಸಣ್ಣ ವ್ಯಾಪಾರಿಗಳು, ಕುಶಲಕರ್ಮಿಗಳು, ಅಂಗಡಿಯವರು ಮತ್ತು ಸ್ವಯಂ ಉದ್ಯೋಗಿಗಳಿಗೆ ಯಾವುದೇ ಆಸ್ತಿ ಅಡಮಾನವಿಲ್ಲದೆ ಸಾಲ ಸೌಲಭ್ಯ ಒದಗಿಸುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    government_level: 'Central',
    department_en: 'Ministry of Finance, Government of India (MUDRA)',
    department_kn: 'ಹಣಕಾಸು ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    category: 'Financial Assistance',
    eligibility_summary_en:
      'Any Indian citizen with a viable non-farm income-generating business plan in manufacturing, trading, services, or allied agriculture activities, without existing loan defaults.',
    eligibility_summary_kn:
      'ವ್ಯಾಪಾರ, ತಯಾರಿಕೆ, ಸೇವೆ ಅಥವಾ ಕೃಷಿ ಪೂರಕ ಚಟುವಟಿಕೆ ಆರಂಭಿಸಲು ಅಥವಾ ವಿಸ್ತರಿಸಲು ಬಯಸುವ, ಬ್ಯಾಂಕ್ ಸುಸ್ತಿದಾರರಲ್ಲದ ಭಾರತೀಯ ನಾಗರಿಕರು ಅರ್ಹರು.',
    min_age: 18,
    max_age: null,
    income_limit: null,
    income_note_en: 'No strict income ceiling; creditworthiness and business viability are assessed by the lending bank/NBFC.',
    income_note_kn: 'ನಿರ್ದಿಷ್ಟ ಆದಾಯ ಮಿತಿ ಇಲ್ಲ; ಸಾಲ ನೀಡುವ ಬ್ಯಾಂಕ್ ವ್ಯವಹಾರದ ಯೋಜನೆ ಮತ್ತು ಮರುಪಾವತಿ ಸಾಮರ್ಥ್ಯವನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['self_employed', 'micro_entrepreneur', 'unemployed', 'artisan'],
    target_groups: ['general', 'woman', 'unemployed'],
    gender_restriction: 'any',
    required_documents_en: [
      'Aadhaar Card & PAN Card (KYC)',
      'Business plan / quotation for machinery or stock',
      'Address proof & business establishment proof (where applicable)',
      'Bank statements (if existing business)',
    ],
    required_documents_kn: [
      'ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಪ್ಯಾನ್ ಕಾರ್ಡ್',
      'ವ್ಯಾಪಾರ ಯೋಜನೆ / ಯಂತ್ರೋಪಕರಣ ಅಥವಾ ಸಾಮಗ್ರಿ ದರಪಟ್ಟಿ (Quotation)',
      'ವಿಳಾಸ ಮತ್ತು ಉದ್ಯಮದ ದಾಖಲೆ',
      'ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ (ಹಿಂದಿನ ವಹಿವಾಟು ಇದ್ದರೆ)',
    ],
    benefits_en:
      'Collateral-free business loans across categories: Shishu (up to ₹50,000), Kishore (₹50,000 to ₹5 lakh), and Tarun (₹5 lakh to ₹10 lakh; Tarun Plus rules up to ₹20 lakh for prior Tarun repayers per notified guidelines — verify with bank).',
    benefits_kn:
      'ಅಡಮಾನ ರಹಿತ ವ್ಯಾಪಾರ ಸಾಲ: ಶಿಶು (₹50,000 ವರೆಗೆ), ಕಿಶೋರ್ (₹50,000 ದಿಂದ ₹5 ಲಕ್ಷ), ತರುಣ್ (₹5 ಲಕ್ಷದಿಂದ ₹10 ಲಕ್ಷ; ನಿಗದಿತ ನಿಯಮಗಳಂತೆ ಹೆಚ್ಚುವರಿ ಮಿತಿ ಬ್ಯಾಂಕಿನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ).',
    application_steps_en: [
      'Prepare a clear business cost and revenue estimate.',
      'Apply via JanSamarth portal (jansamarth.in) or visit your nearest commercial bank, Regional Rural Bank (Karnataka Gramin Bank), or cooperative bank branch.',
      'Submit KYC and business proposal; loan sanction is decided by the bank after appraisal.',
    ],
    application_steps_kn: [
      'ನಿಮ್ಮ ಉದ್ಯಮದ ವೆಚ್ಚ ಮತ್ತು ಆದಾಯದ ಸರಳ ಯೋಜನೆಯನ್ನು ಸಿದ್ಧಪಡಿಸಿ.',
      'ಜನ್‌ಸಮರ್ಥ್ ಪೋರ್ಟಲ್ (jansamarth.in) ಮೂಲಕ ಅಥವಾ ಹತ್ತಿರದ ಬ್ಯಾಂಕ್ / ಕರ್ನಾಟಕ ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      'ಕೆವೈಸಿ ಮತ್ತು ವ್ಯಾಪಾರ ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಿ ಬ್ಯಾಂಕ್ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ.',
    ],
    warnings_en:
      'Mudra is a repayable loan, NOT a free grant or subsidy. Interest rates vary by bank. Only apply through official banks or jansamarth.in.',
    warnings_kn:
      'ಮುದ್ರಾ ಯೋಜನೆಯು ಮರುಪಾವತಿ ಮಾಡಬೇಕಾದ ಸಾಲವಾಗಿದ್ದು, ಉಚಿತ ಸಹಾಯಧನವಲ್ಲ. ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಮೂಲಕ ಮಾತ್ರ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
    official_application_url: 'https://www.jansamarth.in/',
    official_source_url: 'https://www.mudra.org.in/',
    last_verified_date: '2026-01-15',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'mudra loan business shop self employed micro enterprise finance jansamarth ಮುದ್ರಾ ಸಾಲ ವ್ಯಾಪಾರ ಸ್ವಯಂ ಉದ್ಯೋಗ',
  },
  {
    slug: 'sukanya-samriddhi-yojana',
    name_en: 'Sukanya Samriddhi Yojana (SSY)',
    name_kn: 'ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ (SSY)',
    description_en:
      'Central Government small-savings scheme dedicated to securing the education and future financial needs of a girl child through tax-benefited high-interest deposits.',
    description_kn:
      'ಹೆಣ್ಣು ಮಕ್ಕಳ ಶಿಕ್ಷಣ ಮತ್ತು ಭವಿಷ್ಯದ ಆರ್ಥಿಕ ಭದ್ರತೆಗಾಗಿ ಕೇಂದ್ರ ಸರ್ಕಾರ ಜಾರಿಗೊಳಿಸಿರುವ ಅಧಿಕ ಬಡ್ಡಿದರದ ಉಳಿತಾಯ ಯೋಜನೆ.',
    government_level: 'Central',
    department_en: 'Ministry of Finance / Department of Posts, Government of India',
    department_kn: 'ಹಣಕಾಸು ಸಚಿವಾಲಯ / ಅಂಚೆ ಇಲಾಖೆ, ಭಾರತ ಸರ್ಕಾರ',
    category: 'Women & Child Welfare',
    eligibility_summary_en:
      'Account may be opened by parents or legal guardians in the name of a girl child below 10 years of age (maximum two accounts per family, with exceptions for twin/triplet girls).',
    eligibility_summary_kn:
      '10 ವರ್ಷದೊಳಗಿನ ಹೆಣ್ಣು ಮಗುವಿನ ಹೆಸರಿನಲ್ಲಿ ಪೋಷಕರು ಅಥವಾ ಕಾನೂನುಬದ್ಧ ಪಾಲಕರು ಖಾತೆ ತೆರೆಯಬಹುದು (ಒಂದು ಕುಟುಂಬದಲ್ಲಿ ಗರಿಷ್ಠ ಎರಡು ಹೆಣ್ಣು ಮಕ್ಕಳಿಗೆ).',
    min_age: 0,
    max_age: 10,
    income_limit: null,
    income_note_en: 'No income ceiling. Minimum annual deposit ₹250; maximum ₹1,50,000 per financial year.',
    income_note_kn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲ. ವರ್ಷಕ್ಕೆ ಕನಿಷ್ಠ ₹250 ರಿಂದ ಗರಿಷ್ಠ ₹1,50,000 ವರೆಗೆ ಜಮೆ ಮಾಡಬಹುದು.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['any'],
    target_groups: ['girl_child', 'woman'],
    gender_restriction: 'female',
    required_documents_en: [
      'Birth Certificate of the girl child',
      'Aadhaar Card / PAN / Address proof of parent or legal guardian',
      'Passport-size photographs',
      'Initial deposit (minimum ₹250)',
    ],
    required_documents_kn: [
      'ಹೆಣ್ಣು ಮಗುವಿನ ಜನನ ಪ್ರಮಾಣಪತ್ರ',
      'ಪೋಷಕರ ಆಧಾರ್ ಕಾರ್ಡ್ / ಪ್ಯಾನ್ / ವಿಳಾಸ ಪುರಾವೆ',
      'ಭಾವಚಿತ್ರಗಳು',
      'ಆರಂಭಿಕ ಠೇವಣಿ (ಕನಿಷ್ಠ ₹250)',
    ],
    benefits_en:
      'Government-backed interest rate notified quarterly by Ministry of Finance (tax-exempt under Section 80C rules as applicable); partial withdrawal permitted after age 18 for higher education.',
    benefits_kn:
      'ಕೇಂದ್ರ ಸರ್ಕಾರದಿಂದ ತ್ರೈಮಾಸಿಕವಾಗಿ ನಿಗದಿಪಡಿಸುವ ಆಕರ್ಷಕ ಬಡ್ಡಿದರ; ಮಗಳಿಗೆ 18 ವರ್ಷ ತುಂಬಿದ ನಂತರ ಉನ್ನತ ಶಿಕ್ಷಣಕ್ಕಾಗಿ ಭಾಗಶಃ ಹಣ ಹಿಂಪಡೆಯಲು ಅವಕಾಶ.',
    application_steps_en: [
      'Visit any India Post Office or authorized public/private sector bank branch.',
      'Fill the Sukanya Samriddhi Account opening form with girl child birth certificate and parent KYC.',
      'Deposit initial amount (₹250+) and collect passbook.',
    ],
    application_steps_kn: [
      'ಹತ್ತಿರದ ಅಂಚೆ ಕಚೇರಿ (Post Office) ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.',
      'ಮಗುವಿನ ಜನನ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಪೋಷಕರ ಕೆವೈಸಿ ದಾಖಲೆಗಳೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      'ಕನಿಷ್ಠ ₹250 ಜಮೆ ಮಾಡಿ ಪಾಸ್‌ಬುಕ್ ಪಡೆಯಿರಿ.',
    ],
    warnings_en:
      'Interest rates are revised quarterly by the Ministry of Finance. Check the current quarter rate on nsiindia.gov.in or India Post.',
    warnings_kn:
      'ಬಡ್ಡಿದರವನ್ನು ಪ್ರತಿ ತ್ರೈಮಾಸಿಕದಲ್ಲಿ ಹಣಕಾಸು ಸಚಿವಾಲಯ ಪರಿಷ್ಕರಿಸುತ್ತದೆ; ಅಂಚೆ ಕಚೇರಿಯಲ್ಲಿ ಪ್ರಸ್ತುತ ದರ ಪರಿಶೀಲಿಸಿ.',
    official_application_url: 'https://www.indiapost.gov.in/',
    official_source_url: 'https://www.nsiindia.gov.in/',
    last_verified_date: '2026-01-15',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'sukanya samriddhi girl child daughter savings post office education ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಹೆಣ್ಣು ಮಗು ಉಳಿತಾಯ',
  },
  {
    slug: 'pm-vishwakarma-yojana',
    name_en: 'PM Vishwakarma Scheme',
    name_kn: 'ಪಿಎಂ ವಿಶ್ವಕರ್ಮ ಯೋಜನೆ',
    description_en:
      'Central Sector scheme supporting traditional artisans and craftspeople (carpenters, blacksmiths, potters, tailors, goldsmiths, masons, barbers, etc.) with skill training, toolkit grant, and concessional credit.',
    description_kn:
      'ಸಾಂಪ್ರದಾಯಿಕ ಕುಶಲಕರ್ಮಿಗಳಿಗೆ (ಬಡಗಿ, ಕಮ್ಮಾರ, ಕುಂಬಾರ, ದರ್ಜಿ, ಅಕ್ಕಸಾಲಿಗ, ಗಾರೆ ಕೆಲಸಗಾರರು ಇತ್ಯಾದಿ) ಕೌಶಲ್ಯ ತರಬೇತಿ, ಉಪಕರಣ ಕಿಟ್ ಮತ್ತು ರಿಯಾಯಿತಿ ದರದ ಸಾಲ ನೀಡುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    government_level: 'Central',
    department_en: 'Ministry of Micro, Small & Medium Enterprises (MSME), Government of India',
    department_kn: 'ಸೂಕ್ಷ್ಮ, ಸಣ್ಣ ಮತ್ತು ಮಧ್ಯಮ ಉದ್ಯಮಗಳ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    category: 'Employment',
    eligibility_summary_en:
      'Self-employed artisans/craftspeople aged 18+ working with hands and tools in 18 notified traditional trades in the unorganized sector; one member per family, excluding government employees.',
    eligibility_summary_kn:
      'ಅಸಂಘಟಿತ ವಲಯದಲ್ಲಿ 18 ಅಧಿಸೂಚಿತ ಸಾಂಪ್ರದಾಯಿಕ ವೃತ್ತಿಗಳಲ್ಲಿ ಸ್ವಯಂ ಉದ್ಯೋಗದಲ್ಲಿರುವ 18+ ವರ್ಷದ ಕುಶಲಕರ್ಮಿಗಳು ಅರ್ಹರು (ಕುಟುಂಬದಲ್ಲಿ ಒಬ್ಬರಿಗೆ ಮಾತ್ರ).',
    min_age: 18,
    max_age: null,
    income_limit: null,
    income_note_en: 'No fixed rupee income limit; excludes government service employees and their family members.',
    income_note_kn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲ; ಸರ್ಕಾರಿ ನೌಕರರು ಮತ್ತು ಅವರ ಕುಟುಂಬ ಸದಸ್ಯರಿಗೆ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['artisan', 'self_employed', 'daily_wage'],
    target_groups: ['general', 'rural_household'],
    gender_restriction: 'any',
    required_documents_en: [
      'Aadhaar Card (biometric e-KYC at CSC)',
      'Ration Card / Family ID',
      'Aadhaar-linked bank account',
      'Mobile number linked to Aadhaar',
    ],
    required_documents_kn: [
      'ಆಧಾರ್ ಕಾರ್ಡ್ (CSC ಕೇಂದ್ರದಲ್ಲಿ ಬಯೋಮೆಟ್ರಿಕ್ ಇ-ಕೆವೈಸಿ)',
      'ಪಡಿತರ ಚೀಟಿ',
      'ಆಧಾರ್ ಜೋಡಣೆಯಾದ ಬ್ಯಾಂಕ್ ಖಾತೆ',
      'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    ],
    benefits_en:
      'PM Vishwakarma Certificate & ID card, skill training stipend (₹500/day during training), toolkit e-voucher incentive up to ₹15,000, and collateral-free enterprise loan support (up to ₹1 lakh first tranche and ₹2 lakh second tranche at concessional interest).',
    benefits_kn:
      'ವಿಶ್ವಕರ್ಮ ಪ್ರಮಾಣಪತ್ರ, ತರಬೇತಿ ಅವಧಿಯಲ್ಲಿ ದಿನಕ್ಕೆ ₹500 ಭತ್ಯೆ, ₹15,000 ವರೆಗಿನ ಉಪಕರಣ ಕಿಟ್ ಇ-ವೋಚರ್ ಮತ್ತು ರಿಯಾಯಿತಿ ಬಡ್ಡಿದರದಲ್ಲಿ ಸಾಲ ಸೌಲಭ್ಯ.',
    application_steps_en: [
      'Visit your nearest Common Service Centre (CSC) or Grama One center with Aadhaar and bank details.',
      'Complete biometric registration on pmvishwakarma.gov.in under your traditional trade.',
      'Applications undergo Gram Panchayat / ULB, District, and State verification.',
    ],
    application_steps_kn: [
      'ಆಧಾರ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳೊಂದಿಗೆ ಹತ್ತಿರದ CSC / ಗ್ರಾಮ ಒನ್ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.',
      'pmvishwakarma.gov.in ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಸಾಂಪ್ರದಾಯಿಕ ವೃತ್ತಿಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ನೋಂದಾಯಿಸಿ.',
      'ಗ್ರಾಮ ಪಂಚಾಯತಿ / ನಗರ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆ ಮತ್ತು ಜಿಲ್ಲಾ ಮಟ್ಟದ ಪರಿಶೀಲನೆ ನಂತರ ಸೌಲಭ್ಯ ಲಭ್ಯವಾಗುತ್ತದೆ.',
    ],
    warnings_en:
      'Only the 18 notified traditional trades are eligible. Verification by Gram Panchayat/ULB is mandatory before approval.',
    warnings_kn:
      'ಕೇವಲ 18 ಅಧಿಸೂಚಿತ ಸಾಂಪ್ರದಾಯಿಕ ವೃತ್ತಿಗಳಿಗೆ ಮಾತ್ರ ಈ ಯೋಜನೆ ಅನ್ವಯಿಸುತ್ತದೆ.',
    official_application_url: 'https://pmvishwakarma.gov.in/',
    official_source_url: 'https://pmvishwakarma.gov.in/',
    last_verified_date: '2026-01-15',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'vishwakarma artisan carpenter tailor potter mason barber toolkit loan ಕುಶಲಕರ್ಮಿ ವಿಶ್ವಕರ್ಮ ಬಡಗಿ ದರ್ಜಿ ತರಬೇತಿ',
  },
  {
    slug: 'mgnrega',
    name_en: 'Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)',
    name_kn: 'ಮಹಾತ್ಮ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಮೀಣ ಉದ್ಯೋಗ ಖಾತ್ರಿ ಯೋಜನೆ (ಮನರೇಗಾ / MGNREGA)',
    description_en:
      'Statutory rural wage-employment guarantee scheme providing up to 100 days of unskilled manual work per financial year to every rural household whose adult members volunteer.',
    description_kn:
      'ಗ್ರಾಮೀಣ ಪ್ರದೇಶದ ಪ್ರತಿಯೊಂದು ಕುಟುಂಬದ ವಯಸ್ಕ ಸದಸ್ಯರಿಗೆ ಪ್ರತಿ ಆರ್ಥಿಕ ವರ್ಷದಲ್ಲಿ ಕನಿಷ್ಠ 100 ದಿನಗಳ ಕೌಶಲ್ಯರಹಿತ ಕೂಲಿ ಉದ್ಯೋಗವನ್ನು ಕಾನೂನುಬದ್ಧವಾಗಿ ಖಾತರಿಪಡಿಸುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    government_level: 'Central',
    department_en: 'Ministry of Rural Development, Government of India',
    department_kn: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    category: 'Employment',
    eligibility_summary_en:
      'Adult members (18 years and above) of any rural household across India (including all Karnataka rural districts) willing to perform unskilled manual work. No BPL or upper income cap applies for Job Card registration.',
    eligibility_summary_kn:
      'ಗ್ರಾಮೀಣ ಪ್ರದೇಶದ 18 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ, ಕೌಶಲ್ಯರಹಿತ ದೈಹಿಕ ಶ್ರಮದ ಕೆಲಸ ಮಾಡಲು ಸಿದ್ಧವಿರುವ ಯಾವುದೇ ಕುಟುಂಬದ ವಯಸ್ಕ ಸದಸ್ಯರು ಉದ್ಯೋಗ ಚೀಟಿಗೆ ಅರ್ಹರು.',
    min_age: 18,
    max_age: null,
    income_limit: null,
    income_note_en: 'No household income limit; open to all adult rural residents willing to do unskilled manual labor.',
    income_note_kn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲ; ಗ್ರಾಮೀಣ ಭಾಗದ ಎಲ್ಲಾ ವಯಸ್ಕ ನಿವಾಸಿಗಳಿಗೆ ಮುಕ್ತವಾಗಿದೆ.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['daily_wage', 'farmer', 'unemployed', 'any'],
    target_groups: ['rural_household', 'bpl', 'woman', 'unemployed'],
    gender_restriction: 'any',
    required_documents_en: [
      'Aadhaar Card / Voter ID / Ration Card (Proof of Identity, Age & Rural Residence)',
      'Passport-size photographs of adult household members',
      'Active Aadhaar-seeded Bank or Post Office Savings Account passbook (for DBT wages)',
    ],
    required_documents_kn: [
      'ಆಧಾರ್ ಕಾರ್ಡ್ / ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ / ಪಡಿತರ ಚೀಟಿ (ಗ್ರಾಮೀಣ ವಿಳಾಸ ಮತ್ತು ವಯಸ್ಸಿನ ದಾಖಲೆ)',
      'ಕೆಲಸ ಮಾಡಲು ಇಚ್ಛಿಸುವ ವಯಸ್ಕ ಸದಸ್ಯರ ಭಾವಚಿತ್ರಗಳು',
      'ಆಧಾರ್ ಸೀಡಿಂಗ್ ಆದ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿ ಖಾತೆ ಪುಸ್ತಕ (DBT ಕೂಲಿ ಜಮೆಗೆ)',
    ],
    benefits_en:
      'Up to 100 days of guaranteed wage employment per rural household per financial year (notified state daily wage rates via DBT, equal wages for men and women, work within 5 km or 10% extra allowance, worksite water/shade/first-aid, and unemployment allowance if work is not allotted within 15 days of demand).',
    benefits_kn:
      'ಪ್ರತಿ ಗ್ರಾಮೀಣ ಕುಟುಂಬಕ್ಕೆ ವರ್ಷಕ್ಕೆ ಗರಿಷ್ಠ 100 ದಿನಗಳ ಉದ್ಯೋಗ ಖಾತ್ರಿ, ಮಹಿಳೆ ಮತ್ತು ಪುರುಷರಿಗೆ ಸಮಾನ ಕೂಲಿ, ನೇರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ವೇತನ, 5 ಕಿ.ಮೀ ಒಳಗೆ ಕೆಲಸ (ಹೆಚ್ಚು ದೂರವಾದರೆ 10% ಹೆಚ್ಚುವರಿ ಭತ್ಯೆ) ಹಾಗೂ 15 ದಿನದೊಳಗೆ ಕೆಲಸ ಸಿಗದಿದ್ದರೆ ನಿರುದ್ಯೋಗ ಭತ್ಯೆ.',
    application_steps_en: [
      'Submit a written or verbal application for a Job Card with household member details and photos at your Gram Panchayat or Gram Rozgar Sahayak.',
      'Gram Panchayat verifies rural residence and issues the free MGNREGA Job Card within 15 days.',
      'Submit a dated work demand application to receive employment within 15 days, and track Job Card, muster rolls, and wage DBT on nrega.nic.in.',
    ],
    application_steps_kn: [
      'ನಿಮ್ಮ ಗ್ರಾಮ ಪಂಚಾಯತಿ ಅಥವಾ ಗ್ರಾಮ ರೋಜ್‌ಗಾರ್ ಸಹಾಯಕರ ಬಳಿ ವಯಸ್ಕ ಸದಸ್ಯರ ವಿವರ ಮತ್ತು ಫೋಟೋ ನೀಡಿ ಉದ್ಯೋಗ ಚೀಟಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      'ಪರಿಶೀಲನೆಯ ನಂತರ 15 ದಿನಗಳೊಳಗೆ ಉಚಿತ ಮನರೇಗಾ ಉದ್ಯೋಗ ಚೀಟಿ ನೀಡಲಾಗುತ್ತದೆ.',
      'ಉದ್ಯೋಗ ಚೀಟಿಯೊಂದಿಗೆ ಕೆಲಸಕ್ಕೆ ಬೇಡಿಕೆ ಸಲ್ಲಿಸಿ ಹಾಗೂ nrega.nic.in ನಲ್ಲಿ ಹಾಜರಾತಿ ಮತ್ತು ಕೂಲಿ ಪಾವತಿ ವಿವರ ಪರಿಶೀಲಿಸಿ.',
    ],
    warnings_en:
      'Job Cards are issued free of cost by the Gram Panchayat. Notified daily wage rates vary by state and financial year; verify current Karnataka wage rates on nrega.nic.in.',
    warnings_kn:
      'ಗ್ರಾಮ ಪಂಚಾಯತಿಯಿಂದ ಉದ್ಯೋಗ ಚೀಟಿ ಉಚಿತವಾಗಿ ನೀಡಲಾಗುತ್ತದೆ; ಪ್ರಸ್ತುತ ಕರ್ನಾಟಕದ ದಿನಗೂಲಿ ದರವನ್ನು nrega.nic.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
    official_application_url: 'https://nrega.nic.in/',
    official_source_url: 'https://rural.gov.in/',
    last_verified_date: '2026-12-13',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'mgnrega nrega rural employment 100 days job card wage labor panchayat ಮನರೇಗಾ ಉದ್ಯೋಗ ಖಾತ್ರಿ ಕೂಲಿ ಪಂಚಾಯತಿ',
  },
  {
    slug: 'kisan-credit-card',
    name_en: 'Kisan Credit Card (KCC)',
    name_kn: 'ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (KCC)',
    description_en:
      'Central Government agricultural credit scheme providing timely, affordable banking credit through a single window for crop cultivation, post-harvest needs, farm maintenance, and allied activities like dairy and fisheries.',
    description_kn:
      'ರೈತರಿಗೆ ಬೆಳೆ ಸಾಗುವಳಿ, ಕೊಯ್ಲಿನ ನಂತರದ ವೆಚ್ಚ, ಕೃಷಿ ಸಲಕರಣೆ ನಿರ್ವಹಣೆ ಹಾಗೂ ಹೈನುಗಾರಿಕೆ/ಮೀನುಗಾರಿಕೆ ಮುಂತಾದ ಪೂರಕ ಚಟುವಟಿಕೆಗಳಿಗೆ ಬ್ಯಾಂಕ್‌ಗಳಿಂದ ಸುಲಭ ಮತ್ತು ಕಡಿಮೆ ಬಡ್ಡಿದರದಲ್ಲಿ ಸಾಲ ಒದಗಿಸುವ ಯೋಜನೆ.',
    government_level: 'Central',
    department_en: 'Ministry of Agriculture & Farmers Welfare / Department of Financial Services, GoI',
    department_kn: 'ಕೃಷಿ ಮತ್ತು ರೈತ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ / ಹಣಕಾಸು ಸೇವೆಗಳ ಇಲಾಖೆ, ಭಾರತ ಸರ್ಕಾರ',
    category: 'Agriculture',
    eligibility_summary_en:
      'Individual/joint owner-cultivator farmers, tenant farmers, oral lessees, sharecroppers, and Self-Help Groups (SHGs) or Joint Liability Groups (JLGs) of farmers engaged in crop production or allied activities (dairy, poultry, fisheries).',
    eligibility_summary_kn:
      'ಸ್ವಂತ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತರು, ಗೇಣಿದಾರರು, ಪಾಲುದಾರ ರೈತರು, ಸ್ವಸಹಾಯ ಸಂಘಗಳು (SHGs) ಹಾಗೂ ಜಂಟಿ ಹೊಣೆಗಾರಿಕೆ ಗುಂಪುಗಳು (JLGs) ಹಾಗೂ ಹೈನುಗಾರಿಕೆ/ಮೀನುಗಾರಿಕೆ ರೈತರು ಅರ್ಹರು.',
    min_age: 18,
    max_age: 75,
    income_limit: null,
    income_note_en: 'No fixed family income ceiling; credit limit is assessed by the financing bank based on operational landholding, crop scale of finance, or allied asset requirement.',
    income_note_kn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲ; ಜಮೀನು ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಬೆಳೆ ವೆಚ್ಚದ ಆಧಾರದ ಮೇಲೆ ಬ್ಯಾಂಕ್ ಸಾಲದ ಮಿತಿಯನ್ನು ನಿಗದಿಪಡಿಸುತ್ತದೆ.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['farmer'],
    target_groups: ['farmer', 'rural_household'],
    gender_restriction: 'any',
    required_documents_en: [
      'Filled KCC Application Form (simplified 1-page form available via pmkisan.gov.in for PM-KISAN farmers)',
      'Aadhaar Card / Voter ID / PAN Card (Identity & Address Proof)',
      'Landholding records (RTC / Pahani in Karnataka) or lease/tenancy proof',
      'Passport-size photographs',
    ],
    required_documents_kn: [
      'ಭರ್ತಿ ಮಾಡಿದ KCC ಅರ್ಜಿ ನಮೂನೆ (ಪಿಎಂ-ಕಿಸಾನ್ ಫಲಾನುಭವಿಗಳಿಗೆ ಸರಳ 1-ಪುಟದ ಅರ್ಜಿ ಲಭ್ಯ)',
      'ಆಧಾರ್ ಕಾರ್ಡ್ / ಮತದಾರರ ಚೀಟಿ / ಪ್ಯಾನ್ ಕಾರ್ಡ್',
      'ಜಮೀನು ದಾಖಲೆಗಳು (ಕರ್ನಾಟಕದಲ್ಲಿ ಪಹಣಿ / RTC) ಅಥವಾ ಗೇಣಿ ಒಪ್ಪಂದ',
      'ಪಾಸ್‌ಪೋರ್ಟ್ ಅಳತೆಯ ಭಾವಚಿತ್ರಗಳು',
    ],
    benefits_en:
      'Short-term crop and allied working capital credit up to ₹3,00,000 at a benchmark interest rate of 7% p.a., with an additional 3% p.a. Prompt Repayment Incentive reducing effective interest to 4% p.a. on timely repayment within one year.',
    benefits_kn:
      '₹3,00,000 ವರೆಗಿನ ಅಲ್ಪಾವಧಿ ಬೆಳೆ ಸಾಲಕ್ಕೆ ವಾರ್ಷಿಕ 7% ಬಡ್ಡಿದರ; ಒಂದು ವರ್ಷದೊಳಗೆ ಸಕಾಲದಲ್ಲಿ ಮರುಪಾವತಿ ಮಾಡಿದರೆ ಹೆಚ್ಚುವರಿ 3% ಬಡ್ಡಿ ಸಹಾಯಧನದೊಂದಿಗೆ ಪರಿಣಾಮಕಾರಿ ಬಡ್ಡಿದರ ಕೇವಲ 4%.',
    application_steps_en: [
      'PM-KISAN beneficiaries can download the simplified KCC form from Farmers Corner on pmkisan.gov.in or apply online via jansamarth.in.',
      'Alternatively, visit your nearest Commercial Bank, Karnataka Gramin Bank, or Cooperative Bank / PACS branch with Aadhaar and RTC/Pahani.',
      'Submit KYC, land/allied activity documents, and complete bank appraisal for card issuance.',
    ],
    application_steps_kn: [
      'ಪಿಎಂ-ಕಿಸಾನ್ ರೈತರು pmkisan.gov.in ನಲ್ಲಿ ಸರಳ KCC ಅರ್ಜಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದು ಅಥವಾ jansamarth.in ಮೂಲಕ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
      'ಅಥವಾ ಆಧಾರ್ ಮತ್ತು ಪಹಣಿಯೊಂದಿಗೆ ಹತ್ತಿರದ ಬ್ಯಾಂಕ್ / ಕರ್ನಾಟಕ ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್ / ಸಹಕಾರ ಸಂಘಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.',
      'ಕೆವೈಸಿ ಮತ್ತು ಭೂ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಿ ಬ್ಯಾಂಕ್ ಪರಿಶೀಲನೆ ನಂತರ KCC ಕಾರ್ಡ್ ಪಡೆಯಿರಿ.',
    ],
    warnings_en:
      'KCC is a repayable agricultural credit facility; timely repayment within 12 months is necessary to qualify for the 3% prompt repayment interest subvention.',
    warnings_kn:
      'KCC ಮರುಪಾವತಿಸಬೇಕಾದ ಕೃಷಿ ಸಾಲವಾಗಿದೆ; 4% ರಿಯಾಯಿತಿ ಬಡ್ಡಿದರ ಪಡೆಯಲು ನಿಗದಿತ ಅವಧಿಯಲ್ಲಿ ಸಾಲ ಮರುಪಾವತಿ ಕಡ್ಡಾಯ.',
    official_application_url: 'https://www.jansamarth.in/',
    official_source_url: 'https://www.myscheme.gov.in/schemes/kcc',
    last_verified_date: '2026-12-13',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'kcc kisan credit card crop loan farmer finance interest 4% agriculture pmkisan ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಬೆಳೆ ಸಾಲ ರೈತ ಕೃಷಿ',
  },
  {
    slug: 'pm-kusum',
    name_en: 'PM-KUSUM (Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan)',
    name_kn: 'ಪಿಎಂ-ಕುಸುಮ್ ಯೋಜನೆ (ರೈತರಿಗೆ ಸೌರ ಪಂಪ್ ಮತ್ತು ಸೌರಶಕ್ತಿ ಯೋಜನೆ)',
    description_en:
      'Central Government renewable-energy agriculture scheme supporting farmers to install grid-connected solar plants (Component A), standalone off-grid solar water pumps (Component B), and solarization of existing grid-connected agriculture pumps (Component C).',
    description_kn:
      'ರೈತರಿಗೆ ಸೌರಶಕ್ತಿ ಆಧಾರಿತ ನೀರಾವರಿ ಪಂಪ್‌ಸೆಟ್‌ಗಳ ಅಳವಡಿಕೆ, ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಗ್ರಿಡ್ ಪಂಪ್‌ಗಳ ಸೌರೀಕರಣ ಹಾಗೂ ಕೃಷಿ ಭೂಮಿಯಲ್ಲಿ ಸಣ್ಣ ಸೌರ ವಿದ್ಯುತ್ ಘಟಕ ಸ್ಥಾಪನೆಗೆ ಸಹಾಯಧನ ನೀಡುವ ಕೇಂದ್ರ ಯೋಜನೆ.',
    government_level: 'Central',
    department_en: 'Ministry of New and Renewable Energy (MNRE), Government of India / State Agencies',
    department_kn: 'ಹೊಸ ಮತ್ತು ನವೀಕರಿಸಬಹುದಾದ ಇಂಧನ ಸಚಿವಾಲಯ (MNRE), ಭಾರತ ಸರ್ಕಾರ',
    category: 'Agriculture',
    eligibility_summary_en:
      'Individual farmers, groups of farmers, cooperatives, panchayats, FPOs, and Water User Associations (Component A); individual farmers needing irrigation pumps (Component B); and farmers with existing grid-connected agricultural pumps (Component C).',
    eligibility_summary_kn:
      'ವೈಯಕ್ತಿಕ ರೈತರು, ರೈತ ಗುಂಪುಗಳು, ಸಹಕಾರ ಸಂಘಗಳು, ಎಫ್‌ಪಿಒಗಳು (ಘಟಕ A), ಹೊಸ ಸೌರ ಪಂಪ್ ಬಯಸುವ ರೈತರು (ಘಟಕ B) ಹಾಗೂ ಗ್ರಿಡ್ ವಿದ್ಯುತ್ ಪಂಪ್ ಹೊಂದಿರುವ ರೈತರು (ಘಟಕ C) ಅರ್ಹರು.',
    min_age: 18,
    max_age: null,
    income_limit: null,
    income_note_en: 'No income cap; farmer share (typically ~30% under Component B, balance via bank loan/own funds) depends on central CFA + state matching subsidy notification.',
    income_note_kn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲ; ರೈತರ ಪಾಲಿನ ವೆಚ್ಚ (ಸಾಮಾನ್ಯವಾಗಿ ~30%) ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಸಹಾಯಧನದ ಆಧಾರದ ಮೇಲೆ ನಿರ್ಧರಿಸಲ್ಪಡುತ್ತದೆ.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['farmer'],
    target_groups: ['farmer', 'rural_household'],
    gender_restriction: 'any',
    required_documents_en: [
      'Aadhaar Card & Passport-size Photograph',
      'Land ownership record (RTC / Pahani / Khatauni)',
      'Bank Passbook / Cancelled Cheque (Aadhaar-seeded)',
      'Existing agriculture pump electricity bill / RR number (for Component C)',
      'Micro-irrigation declaration (where mandated in dark/water-stressed zones)',
    ],
    required_documents_kn: [
      'ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಭಾವಚಿತ್ರ',
      'ಜಮೀನು ಮಾಲೀಕತ್ವದ ದಾಖಲೆ (ಪಹಣಿ / RTC)',
      'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ / ರದ್ದುಪಡಿಸಿದ ಚೆಕ್',
      'ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಕೃಷಿ ಪಂಪ್ ವಿದ್ಯುತ್ ಬಿಲ್ / RR ಸಂಖ್ಯೆ (ಘಟಕ C ಗೆ)',
      'ಸೂಕ್ಷ್ಮ ನೀರಾವರಿ ಘೋಷಣೆ (ಅನ್ವಯವಾಗುವ ಪ್ರದೇಶಗಳಲ್ಲಿ)',
    ],
    benefits_en:
      'Component A: sell power from 500 kW–2 MW solar plants on barren/agricultural land to DISCOM. Component B: 30% Central Financial Assistance (up to 50% in special states) + ~30% State subsidy for standalone solar pumps. Component C: Central + State subsidy (typically 60%–80% combined) to solarize grid-connected agricultural pumps and earn from surplus power.',
    benefits_kn:
      'ಘಟಕ A: ಸೌರ ವಿದ್ಯುತ್ ಘಟಕದಿಂದ ಡಿಸ್ಕಾಂಗಳಿಗೆ ವಿದ್ಯುತ್ ಮಾರಾಟ; ಘಟಕ B: ಸ್ವತಂತ್ರ ಸೌರ ನೀರಾವರಿ ಪಂಪ್‌ಗೆ 30% ಕೇಂದ್ರ + ~30% ರಾಜ್ಯ ಸಹಾಯಧನ; ಘಟಕ C: ಗ್ರಿಡ್ ಕೃಷಿ ಪಂಪ್‌ಗಳ ಸೌರೀಕರಣಕ್ಕೆ ಸಬ್ಸಿಡಿ ಮತ್ತು ಹೆಚ್ಚುವರಿ ವಿದ್ಯುತ್ ಮಾರಾಟ ಆದಾಯ.',
    application_steps_en: [
      'Visit the official portal pmkusum.mnre.gov.in and check your State Implementing Agency (in Karnataka, KREDL / ESCOM notifications).',
      'Register using Aadhaar and select the applicable component (A, B, or C) during an active state window.',
      'Upload land records, bank details, and electricity RR details (if Component C) and track approval through state agency.',
    ],
    application_steps_kn: [
      'pmkusum.mnre.gov.in ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ ರಾಜ್ಯ ಅನುಷ್ಠಾನ ಸಂಸ್ಥೆಯ (ಕರ್ನಾಟಕದಲ್ಲಿ KREDL / ESCOM) ಅಧಿಸೂಚನೆ ಪರಿಶೀಲಿಸಿ.',
      'ಆಧಾರ್ ಬಳಸಿ ನೋಂದಾಯಿಸಿ ಸೂಕ್ತ ಘಟಕವನ್ನು (A, B ಅಥವಾ C) ಆಯ್ಕೆ ಮಾಡಿ.',
      'ಪಹಣಿ, ಬ್ಯಾಂಕ್ ವಿವರ ಮತ್ತು ವಿದ್ಯುತ್ ಬಿಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
    ],
    warnings_en:
      'Never pay third-party private websites claiming instant PM-KUSUM registration; check official state agency notices via pmkusum.mnre.gov.in.',
    warnings_kn:
      'ನಕಲಿ ವೆಬ್‌ಸೈಟ್‌ಗಳಿಗೆ ಹಣ ಪಾವತಿಸಬೇಡಿ; ಅಧಿಕೃತ pmkusum.mnre.gov.in ಮತ್ತು ರಾಜ್ಯ ಸಂಸ್ಥೆಯ ಮೂಲಕ ಮಾತ್ರ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
    official_application_url: 'https://pmkusum.mnre.gov.in/',
    official_source_url: 'https://mnre.gov.in/',
    last_verified_date: '2026-12-13',
    verification_status: 'partial',
    missing_fields_note: 'State-level implementation windows, farmer share, and DISCOM feeder selection under Components A, B, and C vary by active Karnataka tender notifications.',
    keywords: 'pm kusum solar pump renewable energy farmer irrigation agriculture kredl escom ಸೌರ ಪಂಪ್ ಸೋಲಾರ್ ಕುಸುಮ್ ರೈತ ಕೃಷಿ',
  },
  {
    slug: 'nsap',
    name_en: 'National Social Assistance Programme (NSAP)',
    name_kn: 'ರಾಷ್ಟ್ರೀಯ ಸಾಮಾಜಿಕ ನೆರವು ಕಾರ್ಯಕ್ರಮ (NSAP ಪಿಂಚಣಿ ಯೋಜನೆಗಳು)',
    description_en:
      'Centrally Sponsored social security pension programme (IGNOAPS for elderly 60+, IGNWPS for widows 40–79, IGNDPS for persons with severe/multiple disabilities, NFBS, and Annapurna) supporting BPL households.',
    description_kn:
      'ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳ ಹಿರಿಯ ನಾಗರಿಕರು, ವಿಧವೆಯರು, ತೀವ್ರ ಅಂಗವಿಕಲರು ಹಾಗೂ ಕುಟುಂಬದ ಆಧಾರಸ್ತಂಭ ಕಳೆದುಕೊಂಡವರಿಗೆ ಮಾಸಿಕ ಪಿಂಚಣಿ ಮತ್ತು ಆರ್ಥಿಕ ನೆರವು ನೀಡುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಯೋಜನೆ.',
    government_level: 'Central',
    department_en: 'Ministry of Rural Development, Government of India',
    department_kn: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    category: 'Social Welfare',
    eligibility_summary_en:
      'Members of Below Poverty Line (BPL) households satisfying sub-scheme criteria: IGNOAPS (age 60+), IGNWPS (widows aged 40–79), IGNDPS (persons aged 18–79 with severe or multiple disabilities), and NFBS (one-time grant upon death of primary breadwinner aged 18–59).',
    eligibility_summary_kn:
      'ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳ ಅರ್ಹರು: ವೃದ್ಧಾಪ್ಯ ವೇತನ (IGNOAPS: 60+ ವರ್ಷ), ವಿಧವಾ ವೇತನ (IGNWPS: 40–79 ವರ್ಷ), ಅಂಗವಿಕಲ ವೇತನ (IGNDPS: 18–79 ವರ್ಷ ತೀವ್ರ ಅಂಗವೈಕಲ್ಯ) ಮತ್ತು ರಾಷ್ಟ್ರೀಯ ಕುಟುಂಬ ನೆರವು (NFBS).',
    min_age: 18,
    max_age: null,
    income_limit: null,
    income_note_en: 'Applicant household must be listed under BPL criteria as per State/Gram Panchayat records; States including Karnataka may provide additional state top-ups over the Central pension share.',
    income_note_kn: 'ಅರ್ಜಿದಾರರು ಬಿಪಿಎಲ್ ಕುಟುಂಬ ಪಟ್ಟಿಯಲ್ಲಿರಬೇಕು; ಕೇಂದ್ರ ಪಿಂಚಣಿ ಪಾಲಿನ ಜೊತೆಗೆ ರಾಜ್ಯ ಸರ್ಕಾರಗಳು ಹೆಚ್ಚುವರಿ ಮೊತ್ತ ಸೇರಿಸಬಹುದು.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['any'],
    target_groups: ['bpl', 'senior_citizen', 'woman'],
    gender_restriction: 'any',
    required_documents_en: [
      'Aadhaar Card',
      'BPL Ration Card / BPL Inclusion Proof',
      'Age Proof (Voter ID / Birth Certificate / Medical Certificate)',
      'Bank or Post Office Passbook (Aadhaar-seeded)',
      'Widow / Death Certificate (for IGNWPS/NFBS) or Disability Certificate (for IGNDPS)',
    ],
    required_documents_kn: [
      'ಆಧಾರ್ ಕಾರ್ಡ್',
      'ಬಿಪಿಎಲ್ ಪಡಿತರ ಚೀಟಿ',
      'ವಯಸ್ಸಿನ ಪ್ರಮಾಣಪತ್ರ',
      'ಆಧಾರ್ ಲಿಂಕ್ ಆದ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಖಾತೆ ಪುಸ್ತಕ',
      'ಮರಣ ಪ್ರಮಾಣಪತ್ರ (ವಿಧವಾ/ಕುಟುಂಬ ನೆರವಿಗೆ) ಅಥವಾ ಅಂಗವೈಕಲ್ಯ ಪ್ರಮಾಣಪತ್ರ (IGNDPS)',
    ],
    benefits_en:
      'Central assistance share: IGNOAPS ₹200/month (age 60–79) and ₹500/month (age 80+); IGNWPS ₹300/month (40–79 yrs) and ₹500/month (80+); IGNDPS ₹300/month (18–79 yrs); NFBS ₹20,000 one-time grant; Annapurna 10 kg free foodgrains/month (plus applicable State top-up in Karnataka).',
    benefits_kn:
      'ಕೇಂದ್ರ ಪಾಲು: ವೃದ್ಧಾಪ್ಯ ವೇತನ ತಿಂಗಳಿಗೆ ₹200 (60–79 ವರ್ಷ) / ₹500 (80+ ವರ್ಷ); ವಿಧವಾ ವೇತನ ₹300 / ₹500 (80+); ಅಂಗವಿಕಲ ವೇತನ ₹300; ಕುಟುಂಬ ನೆರವು ₹20,000 ಒಮ್ಮೆಲೆ ನೆರವು (ಕರ್ನಾಟಕದಲ್ಲಿ ರಾಜ್ಯ ಸರ್ಕಾರದ ಹೆಚ್ಚುವರಿ ಪಿಂಚಣಿ ಪಾಲು ಸೇರಿರಬಹುದು).',
    application_steps_en: [
      'Apply locally through your Gram Panchayat / Municipality / Nadakacheri (in Karnataka) or nearest CSC.',
      'Submit BPL proof, Aadhaar, bank details, and sub-scheme certificates (age, widowhood, or disability).',
      'Track beneficiary sanction and pension disbursement status on nsap.nic.in (or dssp.karnataka.gov.in in Karnataka).',
    ],
    application_steps_kn: [
      'ಗ್ರಾಮ ಪಂಚಾಯತಿ / ನಗರಸಭೆ ಅಥವಾ ಕರ್ನಾಟಕದಲ್ಲಿ ನಾಡಕಚೇರಿ / CSC ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      'ಬಿಪಿಎಲ್ ದಾಖಲೆ, ಆಧಾರ್, ಬ್ಯಾಂಕ್ ಖಾತೆ ಮತ್ತು ಅಗತ್ಯ ಪ್ರಮಾಣಪತ್ರಗಳನ್ನು (ವಯಸ್ಸು/ವಿಧವಾ/ಅಂಗವೈಕಲ್ಯ) ಸಲ್ಲಿಸಿ.',
      'nsap.nic.in ಅಥವಾ dssp.karnataka.gov.in ನಲ್ಲಿ ಮಂಜೂರಾತಿ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
    ],
    warnings_en:
      'Central NSAP rates represent the minimum Government of India share; verify combined Central + Karnataka State pension rate at Nadakacheri / dssp.karnataka.gov.in.',
    warnings_kn:
      'ಇಲ್ಲಿ ನೀಡಿರುವುದು ಕೇಂದ್ರ ಸರ್ಕಾರದ ಮೂಲ ಪಾಲು ಮಾತ್ರ; ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಹೆಚ್ಚುವರಿ ಪಾಲು ಸೇರಿದ ಒಟ್ಟು ಪಿಂಚಣಿಯನ್ನು ನಾಡಕಚೇರಿಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
    official_application_url: 'https://nsap.nic.in/',
    official_source_url: 'https://nsap.nic.in/',
    last_verified_date: '2026-12-13',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'nsap old age widow disability pension ignoaps ignwps igndps nfbs bpl social welfare ಪಿಂಚಣಿ ವೃದ್ಧಾಪ್ಯ ವಿಧವಾ ಅಂಗವಿಕಲ',
  },
  {
    slug: 'pmjjby',
    name_en: 'Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)',
    name_kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಜೀವನ್ ಜ್ಯೋತಿ ಬಿಮಾ ಯೋಜನೆ (PMJJBY)',
    description_en:
      'Central Government low-cost one-year renewable life insurance scheme providing death coverage (due to any cause) to bank and post office savings account holders.',
    description_kn:
      'ಬ್ಯಾಂಕ್ ಮತ್ತು ಅಂಚೆ ಕಚೇರಿ ಖಾತೆದಾರರಿಗೆ ಕಡಿಮೆ ವಾರ್ಷಿಕ ಕಂತಿನಲ್ಲಿ ಯಾವುದೇ ಕಾರಣದಿಂದಾಗುವ ಮರಣಕ್ಕೆ ಜೀವ ವಿಮಾ ರಕ್ಷಣೆ ನೀಡುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    government_level: 'Central',
    department_en: 'Department of Financial Services, Ministry of Finance, Government of India',
    department_kn: 'ಹಣಕಾಸು ಸೇವೆಗಳ ಇಲಾಖೆ, ಹಣಕಾಸು ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    category: 'Financial Assistance',
    eligibility_summary_en:
      'Individuals aged 18 to 50 years (completed birthdays) holding an individual savings bank or post office account who give consent to join and enable annual auto-debit (policy renewable up to age 55 once enrolled).',
    eligibility_summary_kn:
      'ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಉಳಿತಾಯ ಖಾತೆ ಹೊಂದಿರುವ 18 ರಿಂದ 50 ವರ್ಷ ವಯಸ್ಸಿನ ವ್ಯಕ್ತಿಗಳು ವಾರ್ಷಿಕ ಆಟೋ-ಡೆಬಿಟ್ ಒಪ್ಪಿಗೆ ನೀಡಿ ನೋಂದಾಯಿಸಿಕೊಳ್ಳಬಹುದು (55 ವರ್ಷದವರೆಗೆ ನವೀಕರಿಸಬಹುದು).',
    min_age: 18,
    max_age: 50,
    income_limit: null,
    income_note_en: 'No income ceiling; open to all eligible savings bank / India Post account holders aged 18–50.',
    income_note_kn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲ; 18–50 ವರ್ಷದ ಎಲ್ಲಾ ಬ್ಯಾಂಕ್/ಅಂಚೆ ಖಾತೆದಾರರು ಅರ್ಹರು.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['any'],
    target_groups: ['general', 'rural_household', 'farmer', 'woman'],
    gender_restriction: 'any',
    required_documents_en: [
      'Active Savings Bank or Post Office Savings Account',
      'Aadhaar Card (linked KYC to bank account)',
      'Signed PMJJBY Consent-cum-Declaration Form with Nominee details',
    ],
    required_documents_kn: [
      'ಚಾಲ್ತಿಯಲ್ಲಿರುವ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಉಳಿತಾಯ ಖಾತೆ',
      'ಆಧಾರ್ ಕಾರ್ಡ್ (ಬ್ಯಾಂಕ್ ಕೆವೈಸಿ ಪೂರ್ಣಗೊಂಡಿರಬೇಕು)',
      'ನಾಮಿನಿ (Nominee) ವಿವರಗಳೊಂದಿಗೆ ಸಹಿ ಮಾಡಿದ PMJJBY ಒಪ್ಪಿಗೆ ಅರ್ಜಿ',
    ],
    benefits_en:
      '₹2,00,000 life insurance sum assured payable to the nominee in case of death of the insured member due to any cause, at an annual premium of ₹436/year (auto-debited annually).',
    benefits_kn:
      'ವಾರ್ಷಿಕ ಕೇವಲ ₹436 ಪ್ರೀಮಿಯಂನಲ್ಲಿ, ವಿಮಾದಾರರು ಯಾವುದೇ ಕಾರಣದಿಂದ ಮೃತಪಟ್ಟರೆ ನಾಮಿನಿಗೆ ₹2,00,000 ಜೀವ ವಿಮಾ ಮೊತ್ತ.',
    application_steps_en: [
      'Visit your bank branch / Business Correspondent / India Post Office or use your bank’s netbanking/mobile app.',
      'Submit the PMJJBY enrollment and auto-debit consent form with nominee details (only one account can be linked per person).',
      'Maintain at least ₹436 balance during the annual renewal cycle (June 1 to May 31) and download the Certificate of Insurance via jansuraksha.gov.in or your bank.',
    ],
    application_steps_kn: [
      'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಶಾಖೆ, ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ಬ್ಯಾಂಕ್ ಮೊಬೈಲ್/ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್ ಮೂಲಕ ಅರ್ಜಿ ಪಡೆಯಿರಿ.',
      'ನಾಮಿನಿ ವಿವರಗಳೊಂದಿಗೆ PMJJBY ನೋಂದಣಿ ಮತ್ತು ಆಟೋ-ಡೆಬಿಟ್ ಒಪ್ಪಿಗೆ ನಮೂನೆ ಸಲ್ಲಿಸಿ.',
      'ವಾರ್ಷಿಕ ನವೀಕರಣ ಅವಧಿಯಲ್ಲಿ ಖಾತೆಯಲ್ಲಿ ₹436 ಬ್ಯಾಲೆನ್ಸ್ ಕಾಯ್ದುಕೊಳ್ಳಿ.',
    ],
    warnings_en:
      'Coverage applies to only one bank/post office account per individual; a 30-day initial lien period applies for non-accidental death after first enrollment as per official scheme rules.',
    warnings_kn:
      'ಒಬ್ಬ ವ್ಯಕ್ತಿಗೆ ಒಂದೇ ಖಾತೆಯ ಮೂಲಕ ಮಾತ್ರ ವಿಮೆ ಅನ್ವಯಿಸುತ್ತದೆ; ಮೊದಲ ಬಾರಿಯ ನೋಂದಣಿಗೆ 30 ದಿನಗಳ ಆರಂಭಿಕ ಕಾಯುವ ಅವಧಿ ಇರುತ್ತದೆ (ಅಪಘಾತ ಮರಣ ಹೊರತುಪಡಿಸಿ).',
    official_application_url: 'https://jansuraksha.gov.in/',
    official_source_url: 'https://jansuraksha.gov.in/',
    last_verified_date: '2026-12-13',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'pmjjby life insurance 436 2 lakh jansuraksha bank bima ಜೀವ ವಿಮೆ ಪ್ರಧಾನ ಮಂತ್ರಿ ಜೀವನ್ ಜ್ಯೋತಿ ಬ್ಯಾಂಕ್',
  },
  {
    slug: 'pmsby',
    name_en: 'Pradhan Mantri Suraksha Bima Yojana (PMSBY)',
    name_kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಸುರಕ್ಷಾ ಬಿಮಾ ಯೋಜನೆ (PMSBY ಅಪಘಾತ ವಿಮೆ)',
    description_en:
      'Central Government low-cost accidental death and disability insurance scheme for savings bank and post office account holders.',
    description_kn:
      'ಬ್ಯಾಂಕ್ ಮತ್ತು ಅಂಚೆ ಕಚೇರಿ ಖಾತೆದಾರರಿಗೆ ಅತ್ಯಂತ ಕಡಿಮೆ ವಾರ್ಷಿಕ ಪ್ರೀಮಿಯಂನಲ್ಲಿ ಅಪಘಾತ ಮರಣ ಮತ್ತು ಶಾಶ್ವತ ಅಂಗವೈಕಲ್ಯ ವಿಮಾ ರಕ್ಷಣೆ ನೀಡುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    government_level: 'Central',
    department_en: 'Department of Financial Services, Ministry of Finance, Government of India',
    department_kn: 'ಹಣಕಾಸು ಸೇವೆಗಳ ಇಲಾಖೆ, ಹಣಕಾಸು ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    category: 'Financial Assistance',
    eligibility_summary_en:
      'Individuals aged 18 to 70 years holding an individual savings bank or post office account who consent to join and enable annual auto-debit of the premium.',
    eligibility_summary_kn:
      'ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಉಳಿತಾಯ ಖಾತೆ ಹೊಂದಿರುವ 18 ರಿಂದ 70 ವರ್ಷ ವಯಸ್ಸಿನ ಎಲ್ಲಾ ನಾಗರಿಕರು ವಾರ್ಷಿಕ ಆಟೋ-ಡೆಬಿಟ್ ಒಪ್ಪಿಗೆ ನೀಡಿ ಸೇರಬಹುದು.',
    min_age: 18,
    max_age: 70,
    income_limit: null,
    income_note_en: 'No income limit; open to all eligible savings bank / post office account holders aged 18–70.',
    income_note_kn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲ; 18–70 ವರ್ಷದ ಎಲ್ಲಾ ಉಳಿತಾಯ ಖಾತೆದಾರರು ಅರ್ಹರು.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['any'],
    target_groups: ['general', 'rural_household', 'farmer', 'daily_wage', 'woman'],
    gender_restriction: 'any',
    required_documents_en: [
      'Active Savings Bank or Post Office Savings Account',
      'Aadhaar Card (KYC linked to bank account)',
      'Signed PMSBY Consent & Auto-Debit Form with Nominee details',
    ],
    required_documents_kn: [
      'ಚಾಲ್ತಿಯಲ್ಲಿರುವ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಉಳಿತಾಯ ಖಾತೆ',
      'ಆಧಾರ್ ಕಾರ್ಡ್ (ಬ್ಯಾಂಕ್ ಕೆವೈಸಿ)',
      'ನಾಮಿನಿ ವಿವರಗಳೊಂದಿಗೆ ಸಹಿ ಮಾಡಿದ PMSBY ಅರ್ಜಿ ನಮೂನೆ',
    ],
    benefits_en:
      'For ₹20/year premium: ₹2,00,000 for accidental death or total irrecoverable loss of both eyes/both hands or feet/one eye and one limb; ₹1,00,000 for total irrecoverable loss of sight of one eye or use of one hand or foot.',
    benefits_kn:
      'ವಾರ್ಷಿಕ ಕೇವಲ ₹20 ಪ್ರೀಮಿಯಂನಲ್ಲಿ: ಅಪಘಾತ ಮರಣ ಅಥವಾ ಎರಡೂ ಕಣ್ಣು/ಕೈ/ಕಾಲು ಸಂಪೂರ್ಣ ನಷ್ಟಕ್ಕೆ ₹2,00,000 ವಿಮೆ; ಒಂದು ಕಣ್ಣು ಅಥವಾ ಒಂದು ಕೈ/ಕಾಲು ಶಾಶ್ವತ ನಷ್ಟಕ್ಕೆ ₹1,00,000 ಪರಿಹಾರ.',
    application_steps_en: [
      'Visit your bank branch, Bank Mitra / Business Correspondent, India Post Office, or use your bank’s digital banking app.',
      'Complete the PMSBY enrollment form with nominee details and auto-debit authorization.',
      'Ensure ₹20 balance is available prior to the annual June 1 – May 31 renewal cycle.',
    ],
    application_steps_kn: [
      'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಶಾಖೆ, ಬ್ಯಾಂಕ್ ಮಿತ್ರ, ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್ ಮೂಲಕ PMSBY ಆಯ್ಕೆ ಮಾಡಿ.',
      'ನಾಮಿನಿ ವಿವರ ಮತ್ತು ಆಟೋ-ಡೆಬಿಟ್ ಒಪ್ಪಿಗೆ ಸಲ್ಲಿಸಿ.',
      'ವಾರ್ಷಿಕ ನವೀಕರಣಕ್ಕೆ ಖಾತೆಯಲ್ಲಿ ₹20 ಬ್ಯಾಲೆನ್ಸ್ ಇರುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ.',
    ],
    warnings_en:
      'Enrollment is permitted through one savings account only. Keep nominee details updated at your bank/post office.',
    warnings_kn:
      'ಒಬ್ಬ ವ್ಯಕ್ತಿಗೆ ಒಂದೇ ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಮೂಲಕ ಮಾತ್ರ ವಿಮೆ ಸಿಗುತ್ತದೆ; ನಾಮಿನಿ ವಿವರಗಳನ್ನು ಅಪ್‌ಡೇಟ್ ಮಾಡಿಡಿ.',
    official_application_url: 'https://jansuraksha.gov.in/',
    official_source_url: 'https://jansuraksha.gov.in/',
    last_verified_date: '2026-12-13',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'pmsby accident insurance 20 rupees 2 lakh jansuraksha suraksha bima ಅಪಘಾತ ವಿಮೆ ಸುರಕ್ಷಾ ಬಿಮಾ 20 ರೂಪಾಯಿ',
  },
  {
    slug: 'day-nrlm',
    name_en: 'DAY-NRLM (Deendayal Antyodaya Yojana – National Rural Livelihoods Mission)',
    name_kn: 'ದೀನ್‌ದಯಾಳ್ ಅಂತ್ಯೋದಯ ಯೋಜನೆ – ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಮೀಣ ಜೀವನೋಪಾಯ ಅಭಿಯಾನ (DAY-NRLM / ಸಂಜೀವಿನಿ)',
    description_en:
      'Central flagship rural poverty-alleviation mission (implemented in Karnataka as Sanjeevini KSRLPS) organizing rural poor women into Self-Help Groups (SHGs) with Revolving Funds, Community Investment Funds, skill training, and subsidized bank credit.',
    description_kn:
      'ಗ್ರಾಮೀಣ ಬಡ ಮಹಿಳೆಯರನ್ನು ಸ್ವಸಹಾಯ ಸಂಘಗಳಾಗಿ (SHG) ಸಂಘಟಿಸಿ, ಸುತ್ತು ನಿಧಿ, ಸಮುದಾಯ ಬಂಡವಾಳ ನಿಧಿ ಮತ್ತು ಕಡಿಮೆ ಬಡ್ಡಿದರದ ಬ್ಯಾಂಕ್ ಸಾಲದ ಮೂಲಕ ಸ್ವಾವಲಂಬಿ ಜೀವನೋಪಾಯ ಕಲ್ಪಿಸುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ (ಕರ್ನಾಟಕದಲ್ಲಿ ಸಂಜೀವಿನಿ).',
    government_level: 'Central',
    department_en: 'Ministry of Rural Development, GoI (Karnataka SRLM: Sanjeevini – KSRLPS)',
    department_kn: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ (ಕರ್ನಾಟಕ: ಸಂಜೀವಿನಿ – KSRLPS)',
    category: 'Employment',
    eligibility_summary_en:
      'Primarily rural women from poor/deprived households identified via SECC deprivation criteria or Participatory Identification of the Poor (PIP), organized into Self-Help Groups of 10–20 women (5 members in remote/tribal/PwD groups) following Panchasutra norms.',
    eligibility_summary_kn:
      'SECC ಅಥವಾ ಸಮುದಾಯ ಗುರುತಿಸುವಿಕೆ (PIP) ಮೂಲಕ ಆಯ್ಕೆಯಾದ ಗ್ರಾಮೀಣ ಬಡ ಕುಟುಂಬಗಳ ಮಹಿಳೆಯರು 10–20 ಸದಸ್ಯರ ಸ್ವಸಹಾಯ ಸಂಘ (SHG) ರಚಿಸಿ ಪಂಚಸೂತ್ರ ನಿಯಮ ಪಾಲಿಸುವುದರ ಮೂಲಕ ಅರ್ಹರಾಗುತ್ತಾರೆ.',
    min_age: 18,
    max_age: null,
    income_limit: null,
    income_note_en: 'Eligibility targets SECC-deprived / PIP-verified rural poor households (up to 30% marginal APL women allowed with group consent for social inclusion).',
    income_note_kn: 'SECC / ಸಮುದಾಯ ಪರಿಶೀಲಿತ ಗ್ರಾಮೀಣ ಬಡ ಕುಟುಂಬಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡಲಾಗುತ್ತದೆ.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['self_employed', 'farmer', 'daily_wage', 'homemaker', 'artisan'],
    target_groups: ['woman', 'bpl', 'rural_household'],
    gender_restriction: 'female',
    required_documents_en: [
      'Aadhaar Cards of SHG members',
      'Rural Identity & Address Proof (Ration Card / Voter ID)',
      'Joint Savings Bank Account Passbook in the name of the SHG',
      'SHG Meeting Minutes & Savings Registers (Books of Accounts)',
      'Passport-size photos of SHG office bearers',
    ],
    required_documents_kn: [
      'ಸ್ವಸಹಾಯ ಸಂಘದ ಸದಸ್ಯರ ಆಧಾರ್ ಕಾರ್ಡ್‌ಗಳು',
      'ಗ್ರಾಮೀಣ ವಿಳಾಸ ಮತ್ತು ಗುರುತಿನ ದಾಖಲೆ (ಪಡಿತರ ಚೀಟಿ / ಮತದಾರರ ಚೀಟಿ)',
      'ಸಂಘದ ಹೆಸರಿನಲ್ಲಿ ತೆರೆದ ಜಂಟಿ ಬ್ಯಾಂಕ್ ಖಾತೆ ಪುಸ್ತಕ',
      'ಸಭಾ ನಡಾವಳಿ ಪುಸ್ತಕ ಮತ್ತು ಉಳಿತಾಯ ಲೆಕ್ಕಪತ್ರ ಪುಸ್ತಕಗಳು',
      'ಪದಾಧಿಕಾರಿಗಳ ಭಾವಚಿತ್ರಗಳು',
    ],
    benefits_en:
      'Revolving Fund (₹20,000–₹30,000 per active SHG after 3–6 months of Panchasutra), Community Investment Fund (up to ₹2,50,000 per SHG), collateral-free bank loans scaling up to ₹20 lakh, and interest subvention on SHG bank loans up to ₹3 lakh (7% rate; effective 4% on prompt repayment in notified districts).',
    benefits_kn:
      'ಸಕ್ರಿಯ ಸ್ವಸಹಾಯ ಸಂಘಗಳಿಗೆ ₹20,000–₹30,000 ಸುತ್ತು ನಿಧಿ (Revolving Fund), ₹2.5 ಲಕ್ಷದವರೆಗೆ ಸಮುದಾಯ ಬಂಡವಾಳ ನಿಧಿ (CIF), ₹20 ಲಕ್ಷದವರೆಗೆ ಅಡಮಾನ ರಹಿತ ಬ್ಯಾಂಕ್ ಸಾಲ ಹಾಗೂ ₹3 ಲಕ್ಷದವರೆಗಿನ ಸಾಲಕ್ಕೆ 7%/4% ಬಡ್ಡಿ ಸಹಾಯಧನ.',
    application_steps_en: [
      'Contact local State Rural Livelihoods Mission (Sanjeevini in Karnataka) Community Resource Persons (CRPs) or Gram Panchayat.',
      'Join or form a 10–20 member women SHG and open a joint SHG savings bank account.',
      'Maintain Panchasutra (regular meetings, savings, internal lending, timely repayment, book-keeping) for 3–6 months to unlock RF, CIF, and bank linkage.',
    ],
    application_steps_kn: [
      'ಗ್ರಾಮ ಪಂಚಾಯತಿ ಅಥವಾ ಕರ್ನಾಟಕ ಸಂಜೀವಿನಿ (SRLM) ಸಮುದಾಯ ಸಂಪನ್ಮೂಲ ವ್ಯಕ್ತಿಗಳನ್ನು (CRP) ಸಂಪರ್ಕಿಸಿ.',
      '10–20 ಮಹಿಳೆಯರ ಸ್ವಸಹಾಯ ಸಂಘ (SHG) ರಚಿಸಿ ಜಂಟಿ ಬ್ಯಾಂಕ್ ಖಾತೆ ತೆರೆಯಿರಿ.',
      '3–6 ತಿಂಗಳು ಪಂಚಸೂತ್ರ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸಿ ಸುತ್ತು ನಿಧಿ, CIF ಮತ್ತು ಬ್ಯಾಂಕ್ ಸಾಲ ಸೌಲಭ್ಯ ಪಡೆಯಿರಿ.',
    ],
    warnings_en:
      'Revolving Fund, CIF, and bank linkages are routed strictly through graded SHGs and Village/Cluster Federations—not direct cash payouts to unorganized individuals.',
    warnings_kn:
      'ಸುತ್ತು ನಿಧಿ ಮತ್ತು ಸಾಲ ಸೌಲಭ್ಯಗಳು ನೋಂದಾಯಿತ ಸ್ವಸಹಾಯ ಸಂಘಗಳ ಮೂಲಕ ಮಾತ್ರ ದೊರೆಯುತ್ತವೆ.',
    official_application_url: 'https://aajeevika.gov.in/',
    official_source_url: 'https://nrlm.gov.in/',
    last_verified_date: '2026-12-13',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'day nrlm aajeevika shg self help group women rural livelihood sanjeevini loan ಸ್ವಸಹಾಯ ಸಂಘ ಮಹಿಳೆ ಸಂಜೀವಿನಿ ಜೀವನೋಪಾಯ',
  },
  {
    slug: 'pm-poshan',
    name_en: 'PM POSHAN (Pradhan Mantri Poshan Shakti Nirman)',
    name_kn: 'ಪಿಎಂ ಪೋಷಣ್ ಯೋಜನೆ (ಶಾಲಾ ಮಧ್ಯಾಹ್ನದ ಬಿಸಿ ಊಟದ ಯೋಜನೆ)',
    description_en:
      'Centrally Sponsored nutrition and school-meal programme (formerly Mid-Day Meal Scheme) providing one hot, freshly cooked nutritious meal every school day to children in Government and Government-aided schools.',
    description_kn:
      'ಸರ್ಕಾರಿ ಮತ್ತು ಸರ್ಕಾರಿ ಅನುದಾನಿತ ಶಾಲೆಗಳ ಮಕ್ಕಳಿಗೆ ಪೌಷ್ಟಿಕಾಂಶಯುಕ್ತ ಬಿಸಿ ಮಧ್ಯಾಹ್ನದ ಊಟವನ್ನು ಪ್ರತಿ ಶಾಲಾ ದಿನವೂ ಒದಗಿಸುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಶಿಕ್ಷಣ ಮತ್ತು ಪೋಷಣಾ ಯೋಜನೆ.',
    government_level: 'Central',
    department_en: 'Department of School Education & Literacy, Ministry of Education, Government of India',
    department_kn: 'ಶಾಲಾ ಶಿಕ್ಷಣ ಮತ್ತು ಸಾಕ್ಷರತಾ ಇಲಾಖೆ, ಶಿಕ್ಷಣ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    category: 'Education',
    eligibility_summary_en:
      'All children enrolled in Balvatika (pre-primary) and Classes I to VIII in Government schools, Government-aided schools, and Samagra Shiksha supported Special Training Centres / Madrasas & Maktabs, universally without caste, gender, or income barriers.',
    eligibility_summary_kn:
      'ಸರ್ಕಾರಿ ಮತ್ತು ಅನುದಾನಿತ ಶಾಲೆಗಳಲ್ಲಿ ಬಾಲವಾಟಿಕಾ ಹಾಗೂ 1 ರಿಂದ 8ನೇ ತರಗತಿಯಲ್ಲಿ ಓದುತ್ತಿರುವ ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಯಾವುದೇ ಜಾತಿ, ಲಿಂಗ ಅಥವಾ ಆದಾಯದ ಭೇದವಿಲ್ಲದೆ ಅನ್ವಯಿಸುತ್ತದೆ.',
    min_age: 5,
    max_age: 14,
    income_limit: null,
    income_note_en: 'Universal entitlement for all students enrolled in eligible Government and Government-aided schools (Classes Balvatika–VIII); no family income threshold.',
    income_note_kn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲ; ಸರ್ಕಾರಿ/ಅನುದಾನಿತ ಶಾಲೆಗೆ ದಾಖಲಾದ ಎಲ್ಲಾ ಅರ್ಹ ಮಕ್ಕಳಿಗೆ ಉಚಿತವಾಗಿ ಲಭ್ಯವಿದೆ.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['student'],
    target_groups: ['student', 'rural_household'],
    gender_restriction: 'any',
    required_documents_en: [
      'No separate scheme application required — school enrollment / admission in an eligible Government or Government-aided school (SATS ID in Karnataka)',
    ],
    required_documents_kn: [
      'ಪ್ರತ್ಯೇಕ ಅರ್ಜಿ ಅಗತ್ಯವಿಲ್ಲ — ಸರ್ಕಾರಿ ಅಥವಾ ಅನುದಾನಿತ ಶಾಲೆಯಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಯ ದಾಖಲಾತಿ (ಕರ್ನಾಟಕದಲ್ಲಿ SATS ID) ಸಾಕಾಗುತ್ತದೆ',
    ],
    benefits_en:
      'One hot cooked mid-day meal on every school working day meeting official nutrition norms: Primary (Balvatika & Classes I–V) min 450 Calories & 12g protein (100g food grains); Upper Primary (Classes VI–VIII) min 700 Calories & 20g protein (150g food grains), plus pulses, vegetables, oil, and micronutrients.',
    benefits_kn:
      'ಪ್ರತಿ ಶಾಲಾ ದಿನ ಪೌಷ್ಟಿಕ ಬಿಸಿ ಊಟ: ಪ್ರಾಥಮಿಕ (1–5ನೇ ತರಗತಿ) ಕನಿಷ್ಠ 450 ಕ್ಯಾಲೋರಿ ಮತ್ತು 12 ಗ್ರಾಂ ಪ್ರೋಟೀನ್; ಹಿರಿಯ ಪ್ರಾಥಮಿಕ (6–8ನೇ ತರಗತಿ) ಕನಿಷ್ಠ 700 ಕ್ಯಾಲೋರಿ ಮತ್ತು 20 ಗ್ರಾಂ ಪ್ರೋಟೀನ್.',
    application_steps_en: [
      'No individual online portal registration is needed from parents or students.',
      'Enroll the child in a Government or Government-aided school (Classes Balvatika through VIII).',
      'Meals are served directly at school on every working day; parents can raise feedback with the School Development and Monitoring Committee (SDMC) or school headmaster.',
    ],
    application_steps_kn: [
      'ಪೋಷಕರು ಪ್ರತ್ಯೇಕ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಅಗತ್ಯವಿಲ್ಲ.',
      'ಮಗುವನ್ನು ಸರ್ಕಾರಿ ಅಥವಾ ಸರ್ಕಾರಿ ಅನುದಾನಿತ ಶಾಲೆಗೆ (ಬಾಲವಾಟಿಕಾ–8ನೇ ತರಗತಿ) ದಾಖಲಿಸಿ.',
      'ಪ್ರತಿ ಶಾಲಾ ದಿನ ಶಾಲೆಯಲ್ಲಿಯೇ ಬಿಸಿ ಊಟ ನೀಡಲಾಗುತ್ತದೆ; ಗುಣಮಟ್ಟದ ಕುರಿತು ಶಾಲಾಭಿವೃದ್ಧಿ ಸಮಿತಿಗೆ (SDMC) ಮಾಹಿತಿ ನೀಡಬಹುದು.',
    ],
    warnings_en:
      'Entitlement is delivered exclusively through eligible Government/aided schools; private unaided schools are not covered.',
    warnings_kn:
      'ಈ ಸೌಲಭ್ಯ ಸರ್ಕಾರಿ ಮತ್ತು ಸರ್ಕಾರಿ ಅನುದಾನಿತ ಶಾಲೆಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.',
    official_application_url: 'https://pmposhan.education.gov.in/',
    official_source_url: 'https://pmposhan.education.gov.in/',
    last_verified_date: '2026-12-13',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'pm poshan mid day meal nutrition school student food children primary ಮಧ್ಯಾಹ್ನದ ಊಟ ಶಾಲೆ ಮಕ್ಕಳು ಪೋಷಣ್',
  },
  {
    slug: 'jal-jeevan-mission',
    name_en: 'Jal Jeevan Mission (JJM) – Har Ghar Jal',
    name_kn: 'ಜಲ ಜೀವನ್ ಮಿಷನ್ (JJM) – ಹರ್ ಘರ್ ಜಲ್ (ಮನೆ ಮನೆಗೆ ನಲ್ಲಿ ನೀರು)',
    description_en:
      'Flagship Central Government rural drinking-water programme implemented with State Governments and Gram Panchayats to provide every rural household with a Functional Household Tap Connection (FHTC) supplying safe potable water.',
    description_kn:
      'ಪ್ರತಿ ಗ್ರಾಮೀಣ ಮನೆಗೆ ಸುರಕ್ಷಿತ ಮತ್ತು ಶುದ್ಧ ಕುಡಿಯುವ ನೀರನ್ನು ಕ್ರಿಯಾತ್ಮಕ ನಲ್ಲಿ ಸಂಪರ್ಕದ (FHTC) ಮೂಲಕ ಒದಗಿಸುವ ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಸರ್ಕಾರಗಳ ಜಂಟಿ ಗ್ರಾಮೀಣ ಅಭಿವೃದ್ಧಿ ಯೋಜನೆ.',
    government_level: 'Central',
    department_en: 'Department of Drinking Water & Sanitation, Ministry of Jal Shakti, GoI',
    department_kn: 'ಕುಡಿಯುವ ನೀರು ಮತ್ತು ನೈರ್ಮಲ್ಯ ಇಲಾಖೆ, ಜಲ ಶಕ್ತಿ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    category: 'Social Welfare',
    eligibility_summary_en:
      'All rural households across India (and rural public institutions such as schools, Anganwadis, and Gram Panchayat / health buildings) covered under their village’s Village Action Plan (VAP) approved by the Gram Sabha / Pani Samiti (VWSC).',
    eligibility_summary_kn:
      'ಗ್ರಾಮ ಸಭೆ ಮತ್ತು ಪಾನಿ ಸಮಿತಿ (VWSC) ಅನುಮೋದಿಸಿದ ಗ್ರಾಮ ಕ್ರಿಯಾ ಯೋಜನೆಯಡಿ ಬರುವ ಎಲ್ಲಾ ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳು, ಶಾಲೆಗಳು ಮತ್ತು ಅಂಗನವಾಡಿ ಕೇಂದ್ರಗಳು ಅರ್ಹವಾಗಿವೆ.',
    min_age: null,
    max_age: null,
    income_limit: null,
    income_note_en: 'Universal rural infrastructure coverage without income barriers; Gram Sabha decides any nominal community contribution / monthly O&M user charge for sustainability.',
    income_note_kn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲ; ಎಲ್ಲಾ ಗ್ರಾಮೀಣ ಮನೆಗಳಿಗೆ ನಲ್ಲಿ ಸಂಪರ್ಕ ಗುರಿ ಹೊಂದಿದೆ (ಗ್ರಾಮ ಸಭೆ ನಿರ್ಧಾರದಂತೆ ಅಲ್ಪ ಮಾಸಿಕ ನಿರ್ವಹಣಾ ಶುಲ್ಕವಿರಬಹುದು).',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['any'],
    target_groups: ['rural_household', 'general', 'bpl'],
    gender_restriction: 'any',
    required_documents_en: [
      'Written request to Gram Panchayat / Pani Samiti (VWSC) if household was omitted from Village Action Plan',
      'Rural Residency / Identity Proof (Aadhaar Card / Voter ID / Ration Card if requested by Panchayat)',
    ],
    required_documents_kn: [
      'ಗ್ರಾಮ ಕ್ರಿಯಾ ಯೋಜನೆಯಲ್ಲಿ ಮನೆ ಬಿಟ್ಟುಹೋಗಿದ್ದರೆ ಗ್ರಾಮ ಪಂಚಾಯತಿ / ಪಾನಿ ಸಮಿತಿಗೆ (VWSC) ಲಿಖಿತ ಮನವಿ',
      'ಗ್ರಾಮೀಣ ವಿಳಾಸ ಮತ್ತು ಗುರುತಿನ ದಾಖಲೆ (ಆಧಾರ್ ಕಾರ್ಡ್ / ಮತದಾರರ ಚೀಟಿ / ಪಡಿತರ ಚೀಟಿ)',
    ],
    benefits_en:
      'Functional Household Tap Connection (FHTC) providing regular potable drinking water at a service standard of 55 litres per capita per day (lpcd) meeting BIS:10500 water quality standards, alongside local water-quality testing via Field Test Kits.',
    benefits_kn:
      'ಪ್ರತಿ ವ್ಯಕ್ತಿಗೆ ದಿನಕ್ಕೆ ಕನಿಷ್ಠ 55 ಲೀಟರ್ (55 lpcd) ಶುದ್ಧ ಮತ್ತು ಗುಣಮಟ್ಟದ ಕುಡಿಯುವ ನೀರನ್ನು (BIS:10500 ಮಾನದಂಡ) ಮನೆಯ ನಲ್ಲಿ ಸಂಪರ್ಕದ ಮೂಲಕ ಒದಗಿಸುವ ಸೌಲಭ್ಯ.',
    application_steps_en: [
      'There is no centralized national individual online application form—check your village coverage status on jaljeevanmission.gov.in / ejalshakti.gov.in.',
      'Contact your Gram Panchayat, ward member, or Village Water and Sanitation Committee (Pani Samiti / VWSC) to verify inclusion in the Village Action Plan (VAP).',
      'If your rural home lacks a tap connection under an active scheme, submit a written request with residency proof to the Gram Panchayat.',
    ],
    application_steps_kn: [
      'ವೈಯಕ್ತಿಕ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಪೋರ್ಟಲ್ ಇಲ್ಲ; ಮೊದಲು jaljeevanmission.gov.in ನಲ್ಲಿ ನಿಮ್ಮ ಗ್ರಾಮದ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
      'ನಿಮ್ಮ ಗ್ರಾಮ ಪಂಚಾಯತಿ ಅಥವಾ ಗ್ರಾಮ ನೀರು ಮತ್ತು ನೈರ್ಮಲ್ಯ ಸಮಿತಿ (ಪಾನಿ ಸಮಿತಿ) ಯನ್ನು ಸಂಪರ್ಕಿಸಿ ಗ್ರಾಮ ಕ್ರಿಯಾ ಯೋಜನೆಯಲ್ಲಿ ನಿಮ್ಮ ಮನೆ ಸೇರಿದೆಯೇ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
      'ಸಂಪರ್ಕ ಬೇಕಿದ್ದರೆ ವಿಳಾಸ ದಾಖಲೆಯೊಂದಿಗೆ ಗ್ರಾಮ ಪಂಚಾಯತಿಗೆ ಲಿಖಿತ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
    ],
    warnings_en:
      'Implemented at village/Gram Panchayat level; beware of unofficial sites collecting money for online tap registration.',
    warnings_kn:
      'ನಲ್ಲಿ ಸಂಪರ್ಕವನ್ನು ಗ್ರಾಮ ಪಂಚಾಯತಿ ಮೂಲಕ ಮಾತ್ರ ಅನುಷ್ಠಾನಗೊಳಿಸಲಾಗುತ್ತದೆ; ಅನಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗಳಿಗೆ ಹಣ ನೀಡಬೇಡಿ.',
    official_application_url: 'https://jaljeevanmission.gov.in/',
    official_source_url: 'https://jaljeevanmission.gov.in/',
    last_verified_date: '2026-12-13',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'jal jeevan mission jjm har ghar jal tap water drinking water rural panchayat pani samiti ಜಲ ಜೀವನ್ ಮಿಷನ್ ಕುಡಿಯುವ ನೀರು ನಲ್ಲಿ',
  },
  {
    slug: 'pmegp',
    name_en: "Prime Minister's Employment Generation Programme (PMEGP)",
    name_kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿಗಳ ಉದ್ಯೋಗ ಸೃಷ್ಟಿ ಕಾರ್ಯಕ್ರಮ (PMEGP)',
    description_en:
      'Credit-linked margin money subsidy scheme administered by Ministry of MSME through KVIC to help entrepreneurs set up new micro-enterprises in manufacturing, service, and trading sectors.',
    description_kn:
      'ಹೊಸ ಸಣ್ಣ ತಯಾರಿಕಾ ಘಟಕಗಳು, ವ್ಯಾಪಾರ ಮತ್ತು ಸೇವಾ ಉದ್ಯಮಗಳನ್ನು ಸ್ಥಾಪಿಸಲು ಉದ್ಯಮಿಗಳಿಗೆ ಬ್ಯಾಂಕ್ ಸಾಲದ ಜೊತೆಗೆ ಸರ್ಕಾರದ ಸಹಾಯಧನ (Margin Money Subsidy) ನೀಡುವ ಕೇಂದ್ರ MSME ಯೋಜನೆ.',
    government_level: 'Central',
    department_en: 'Ministry of Micro, Small & Medium Enterprises (MSME) / KVIC, Government of India',
    department_kn: 'ಸೂಕ್ಷ್ಮ, ಸಣ್ಣ ಮತ್ತು ಮಧ್ಯಮ ಉದ್ಯಮಗಳ ಸಚಿವಾಲಯ (MSME) / KVIC, ಭಾರತ ಸರ್ಕಾರ',
    category: 'Employment',
    eligibility_summary_en:
      'Any individual aged 18+ setting up a new micro-enterprise (8th standard pass required for projects above ₹10 lakh in manufacturing or above ₹5 lakh in service/business). Also open to SHGs, Societies, Production Co-operatives, and Charitable Trusts; one person per family (excluding existing subsidy-availed units).',
    eligibility_summary_kn:
      'ಹೊಸ ಉದ್ಯಮ ಸ್ಥಾಪಿಸುವ 18 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ವ್ಯಕ್ತಿಗಳು ಅರ್ಹರು (ತಯಾರಿಕೆ ₹10 ಲಕ್ಷ ಮೇಲ್ಪಟ್ಟ ಅಥವಾ ಸೇವೆ ₹5 ಲಕ್ಷ ಮೇಲ್ಪಟ್ಟ ಯೋಜನೆಗಳಿಗೆ ಕನಿಷ್ಠ 8ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣ ಕಡ್ಡಾಯ; ಕುಟುಂಬದಲ್ಲಿ ಒಬ್ಬರಿಗೆ ಮಾತ್ರ).',
    min_age: 18,
    max_age: null,
    income_limit: null,
    income_note_en: 'No family income cap; applicants must contribute 10% (General) or 5% (Special Category: SC/ST/OBC/Minority/Women/PwD/Ex-Servicemen) of project cost.',
    income_note_kn: 'ಆದಾಯ ಮಿತಿ ಇಲ್ಲ; ಸಾಮಾನ್ಯ ವರ್ಗ 10% ಹಾಗೂ ವಿಶೇಷ ವರ್ಗ (SC/ST/OBC/ಮಹಿಳೆ/ಅಲ್ಪಸಂಖ್ಯಾತ/ಅಂಗವಿಕಲ) 5% ಸ್ವಂತ ಬಂಡವಾಳ ಹೂಡಬೇಕು.',
    eligible_states: ['All India', 'Karnataka'],
    occupations: ['unemployed', 'self_employed', 'micro_entrepreneur', 'artisan'],
    target_groups: ['unemployed', 'general', 'woman'],
    gender_restriction: 'any',
    required_documents_en: [
      'Aadhaar Card & PAN Card',
      'Project Report / Detailed Project Profile',
      'Educational Qualification Certificate (if project cost > ₹10L manufacturing or > ₹5L service)',
      'Caste / Special Category Certificate (for 35% rural / 25% urban subsidy claim)',
      'Passport-size photograph & premises ownership/lease proof (if applicable)',
    ],
    required_documents_kn: [
      'ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಪ್ಯಾನ್ ಕಾರ್ಡ್',
      'ವಿಸ್ತೃತ ಉದ್ಯಮ ಯೋಜನಾ ವರದಿ (Project Report)',
      'ಶೈಕ್ಷಣಿಕ ಪ್ರಮಾಣಪತ್ರ (ತಯಾರಿಕೆ > ₹10 ಲಕ್ಷ ಅಥವಾ ಸೇವೆ > ₹5 ಲಕ್ಷ ಯೋಜನೆಗೆ)',
      'ಜಾತಿ / ವಿಶೇಷ ವರ್ಗದ ಪ್ರಮಾಣಪತ್ರ (ಹೆಚ್ಚಿನ ಸಹಾಯಧನಕ್ಕಾಗಿ)',
      'ಭಾವಚಿತ್ರ ಮತ್ತು ಉದ್ಯಮ ಸ್ಥಳದ ಮಾಲೀಕತ್ವ/ಬಾಡಿಗೆ ದಾಖಲೆ',
    ],
    benefits_en:
      'Margin Money subsidy on new projects up to ₹50 lakh (manufacturing) and ₹20 lakh (service): General category receives 25% subsidy in rural areas (15% urban); Special category (SC/ST/OBC/Minority/Women/PwD/Ex-Servicemen) receives 35% subsidy in rural areas (25% urban).',
    benefits_kn:
      'ತಯಾರಿಕೆಗೆ ₹50 ಲಕ್ಷ ಮತ್ತು ಸೇವಾ ವಲಯಕ್ಕೆ ₹20 ಲಕ್ಷದವರೆಗಿನ ಯೋಜನೆಗಳಿಗೆ ಸಬ್ಸಿಡಿ: ಸಾಮಾನ್ಯ ವರ್ಗಕ್ಕೆ ಗ್ರಾಮೀಣ 25% (ನಗರ 15%); ವಿಶೇಷ ವರ್ಗಕ್ಕೆ (ಮಹಿಳೆ/SC/ST/OBC/ಅಲ್ಪಸಂಖ್ಯಾತ) ಗ್ರಾಮೀಣ 35% (ನಗರ 25%) ಸಹಾಯಧನ.',
    application_steps_en: [
      'Visit the official KVIC PMEGP e-Portal (kviconline.gov.in/pmegpeportal/pmegphome/index.jsp) and select Application For New Unit.',
      'Complete registration with personal details, project profile, and preferred bank branch to generate your Login ID.',
      'Upload required documents, submit online, and follow up with your district KVIC/KVIB/DIC office and financing bank for EDP training and loan sanction.',
    ],
    application_steps_kn: [
      'ಅಧಿಕೃತ KVIC PMEGP ಪೋರ್ಟಲ್ (kviconline.gov.in/pmegpeportal/pmegphome/index.jsp) ನಲ್ಲಿ Application For New Unit ಆಯ್ಕೆ ಮಾಡಿ.',
      'ವೈಯಕ್ತಿಕ ವಿವರ, ಯೋಜನಾ ವೆಚ್ಚ ಮತ್ತು ಬ್ಯಾಂಕ್ ಆಯ್ಕೆ ನಮೂದಿಸಿ ಲಾಗಿನ್ ಐಡಿ ಪಡೆಯಿರಿ.',
      'ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಮತ್ತು ಜಿಲ್ಲಾ DIC/KVIB ಹಾಗೂ ಬ್ಯಾಂಕ್ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ.',
    ],
    warnings_en:
      'Only new units are eligible; existing units or families who previously received Central/State subsidy are ineligible. Final loan sanction rests with the financing bank.',
    warnings_kn:
      'ಹೊಸ ಉದ್ಯಮಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯ; ಈಗಾಗಲೇ ಸರ್ಕಾರದ ಸಬ್ಸಿಡಿ ಪಡೆದ ಘಟಕಗಳು ಅರ್ಹವಲ್ಲ. ಅಂತಿಮ ಸಾಲ ಮಂಜೂರಾತಿ ಬ್ಯಾಂಕ್ ನಿರ್ಧಾರಕ್ಕೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ.',
    official_application_url: 'https://www.kviconline.gov.in/pmegpeportal/pmegphome/index.jsp',
    official_source_url: 'https://www.myscheme.gov.in/schemes/pmegp',
    last_verified_date: '2026-12-13',
    verification_status: 'verified',
    missing_fields_note: null,
    keywords: 'pmegp kvic self employment business manufacturing loan subsidy msme 35% ಉದ್ಯೋಗ ಸೃಷ್ಟಿ ಸಬ್ಸಿಡಿ ಸ್ವಯಂ ಉದ್ಯೋಗ ಸಾಲ',
  },
];
