import type {
  CitizenProfile,
  EligibilityEvaluation,
  Scheme,
  SchemeRecommendation,
} from '../../src/types/scheme.ts';
import { evaluateSchemeEligibility } from './eligibility.ts';
import { retrieveRelevantSchemes, tokenizeBilingual } from './retrieval.ts';

type IntentKey =
  | 'scholarship'
  | 'school_nutrition'
  | 'college_education'
  | 'education_general'
  | 'crop_insurance'
  | 'farm_credit'
  | 'solar_pump'
  | 'agriculture_farmer'
  | 'women_financial'
  | 'women_travel'
  | 'girl_child'
  | 'pension'
  | 'business_loan'
  | 'employment'
  | 'housing'
  | 'electricity'
  | 'healthcare'
  | 'insurance'
  | 'food_ration'
  | 'water';

const GENERIC_QUERY_STOPWORDS = new Set([
  'scheme',
  'schemes',
  'yojana',
  'yojane',
  'government',
  'govt',
  'central',
  'state',
  'karnataka',
  'india',
  'indian',
  'help',
  'support',
  'assistance',
  'benefit',
  'benefits',
  'need',
  'want',
  'looking',
  'for',
  'and',
  'with',
  'the',
  'from',
  'money',
  'fund',
  'funds',
  'free',
  'apply',
  'details',
  'eligible',
  'eligibility',
  'subsidy',
  'subsidies',
  'grant',
  'grants',
  'allowance',
  'program',
  'programme',
  'portal',
  'online',
  'card',
  'ಯೋಜನೆ',
  'ಯೋಜನೆಗಳು',
  'ಸರ್ಕಾರಿ',
  'ಸರ್ಕಾರ',
  'ಕರ್ನಾಟಕ',
  'ನೆರವು',
  'ಸಹಾಯ',
  'ಸಹಾಯಧನ',
  'ಸಬ್ಸಿಡಿ',
  'ಬೇಕಾಗಿದೆ',
]);

interface DetectedIntentContext {
  intents: Set<IntentKey>;
  hasNeedsText: boolean;
  meaningfulTokens: string[];
}

export function detectSupportIntents(profile: CitizenProfile): DetectedIntentContext {
  const intents = new Set<IntentKey>();
  const rawNeeds = (profile.needs_text ?? '').trim();
  const q = rawNeeds.toLowerCase();
  const hasNeedsText = rawNeeds.length > 0;

  const meaningfulTokens = tokenizeBilingual(rawNeeds).filter(
    (tok) => tok.length >= 3 && !GENERIC_QUERY_STOPWORDS.has(tok),
  );

  if (hasNeedsText) {
    if (/scholarship|stipend|fee\s*reimburs|vidyasiri|\bssp\b|vidya\s*nidhi|tuition|fellowship|ವಿದ್ಯಾರ್ಥಿವೇತನ|ಶುಲ್ಕ|ವಿದ್ಯಾಸಿರಿ|ವಿದ್ಯಾನಿಧಿ/i.test(q)) {
      intents.add('scholarship');
    }
    if (/mid[\s-]?day\s*meal|poshan|school\s*meal|school\s*lunch|nutrition\s*meal|ಮಧ್ಯಾಹ್ನದ\s*ಊಟ|ಪೋಷಣ್/i.test(q)) {
      intents.add('school_nutrition');
    }
    if (/college|university|degree|post[\s-]?matric|puc|diploma|iti|ಕಾಲೇಜು|ಪದವಿ|ಪಿಯುಸಿ/i.test(q)) {
      intents.add('college_education');
    }
    if (/\beducation\b|school|study|studies|student|ಶಿಕ್ಷಣ|ಶಾಲೆ|ವಿದ್ಯಾರ್ಥಿ/i.test(q)) {
      intents.add('education_general');
    }
    if (/crop\s*insurance|fasal\s*bima|pmfby|samrakshane|bele\s*vime|ಬೆಳೆ\s*ವಿಮೆ|ಫಸಲ್\s*ಬಿಮಾ/i.test(q)) {
      intents.add('crop_insurance');
      intents.add('agriculture_farmer');
    }
    if (/kisan\s*credit|\bkcc\b|crop\s*loan|farm\s*loan|agri.*loan|ಕಿಸಾನ್\s*ಕ್ರೆಡಿಟ್|ಬೆಳೆ\s*ಸಾಲ/i.test(q)) {
      intents.add('farm_credit');
      intents.add('agriculture_farmer');
    }
    if (/solar\s*pump|kusum|pm[\s-]?kusum|irrigation\s*pump|\bsolar\b|ಸೌರ\s*ಪಂಪ್|ಸೋಲಾರ್|ಕುಸುಮ್/i.test(q)) {
      intents.add('solar_pump');
      intents.add('agriculture_farmer');
    }
    if (/farmer|farming|agricultur|crop|kisan|krishi|raitha|irrigation|soil|seed|ರೈತ|ಕೃಷಿ|ಬೆಳೆ|ನೀರಾವರಿ/i.test(q)) {
      intents.add('agriculture_farmer');
    }
    if (/\bbus\b|free\s*travel|transport|shakti|ksrtc|bmtc|ಬಸ್|ಪ್ರಯಾಣ|ಶಕ್ತಿ/i.test(q)) {
      intents.add('women_travel');
    }
    if (/girl\s*child|daughter|sukanya|ssy|ಹೆಣ್ಣು\s*ಮಗು|ಸುಕನ್ಯಾ|ಮಗಳು/i.test(q)) {
      intents.add('girl_child');
    }
    if (/gruha\s*lakshmi|housewife|homemaker|woman\s*head|self[\s-]?help\s*group|\bshg\b|sanjeevini|nrlm|ಗೃಹ\s*ಲಕ್ಷ್ಮಿ|ಸ್ವಸಹಾಯ|ಸಂಜೀವಿನಿ/i.test(q)) {
      intents.add('women_financial');
    }
    if (/\bwoman\b|\bwomen\b|\bfemale\b|\bmahila\b|ಮಹಿಳೆ|ಮಹಿಳೆಯರಿಗೆ/i.test(q) && !intents.has('women_travel') && !intents.has('girl_child')) {
      intents.add('women_financial');
    }
    if (/pension|old\s*age|elderly|senior\s*citizen|widow|disability\s*pension|sandhya|nsap|ignoaps|ignwps|igndps|ಪಿಂಚಣಿ|ವೃದ್ಧಾಪ್ಯ|ವೇತನ|ಸಂಧ್ಯಾ|ವಿಧವಾ/i.test(q)) {
      intents.add('pension');
    }
    if (/mudra|business\s*loan|msme\s*loan|micro[\s-]?credit|enterprise\s*loan|shop\s*loan|ವ್ಯಾಪಾರ\s*ಸಾಲ|ಮುದ್ರಾ|ಉದ್ಯಮ/i.test(q)) {
      intents.add('business_loan');
      intents.add('employment');
    }
    if (/employ|unemploy|\bjob\b|\bjobs\b|\bwage\b|livelihood|mgnrega|nrega|yuva\s*nidhi|pmegp|skill|training|self[\s-]?employ|artisan|vishwakarma|enterprise|startup|ಉದ್ಯೋಗ|ನಿರುದ್ಯೋಗ|ಕೆಲಸ|ಕೂಲಿ|ಮನರೇಗಾ|ಯುವ\s*ನಿಧಿ|ಕೌಶಲ್ಯ|ಸ್ವಯಂ\s*ಉದ್ಯೋಗ|ಕುಶಲಕರ್ಮಿ/i.test(q)) {
      intents.add('employment');
    }
    if (/housing|\bhouse\b|\bhome\b|pmay|awaas|basava\s*vasati|rgrhcl|ashraya|kutcha|ಮನೆ|ವಸತಿ|ಬಸವ\s*ವಸತಿ|ಆವಾಸ್/i.test(q)) {
      intents.add('housing');
    }
    if (/electricity|current\s*bill|power\s*bill|free\s*power|200\s*units|gruha\s*jyothi|bescom|ವಿದ್ಯುತ್|ಕರೆಂಟ್|ಗೃಹ\s*ಜ್ಯೋತಿ/i.test(q)) {
      intents.add('electricity');
    }
    if (/health|hospital|medical|treatment|surgery|arogya|ayushman|pmjay|ಆರೋಗ್ಯ|ಆಸ್ಪತ್ರೆ|ಚಿಕಿತ್ಸೆ|ಆಯುಷ್ಮಾನ್/i.test(q)) {
      intents.add('healthcare');
    }
    if (/life\s*insurance|accident\s*insurance|\binsurance\b|\bbima\b|pmjjby|pmsby|jansuraksha|ಜೀವ\s*ವಿಮೆ|ಅಪಘಾತ\s*ವಿಮೆ|ವಿಮೆ/i.test(q) && !intents.has('crop_insurance')) {
      intents.add('insurance');
    }
    if (/ration|rice|foodgrain|food\s*security|anna\s*bhagya|bpl\s*food|ಪಡಿತರ|ಅಕ್ಕಿ|ಅನ್ನ\s*ಭಾಗ್ಯ|ಆಹಾರ/i.test(q)) {
      intents.add('food_ration');
    }
    if (/drinking\s*water|tap\s*water|water\s*connection|jal\s*jeevan|har\s*ghar\s*jal|ಕುಡಿಯುವ\s*ನೀರು|ನಲ್ಲಿ\s*ನೀರು|ಜಲ\s*ಜೀವನ್/i.test(q)) {
      intents.add('water');
    }

    // Combined signal: generic "financial assistance/support" + profile role
    if (
      intents.size === 0 &&
      /\bfinancial\b|\bassistance\b|\bmoney\b|\baid\b|\bsupport\b|\bloan\b|ಆರ್ಥಿಕ|ನೆರವು|ಸಹಾಯ|ಸಾಲ/i.test(q)
    ) {
      if (profile.gender === 'female' || profile.occupation === 'homemaker') intents.add('women_financial');
      if (profile.is_farmer || profile.occupation === 'farmer') intents.add('agriculture_farmer');
      if (profile.is_student || profile.occupation === 'student') intents.add('scholarship');
      if (profile.is_senior_citizen) intents.add('pension');
      if (profile.is_unemployed || profile.occupation === 'unemployed') intents.add('employment');
      if (profile.occupation === 'self_employed' || profile.occupation === 'artisan') intents.add('business_loan');
    }

    return { intents, hasNeedsText, meaningfulTokens };
  }

  // Fallback when needs_text is empty: derive strict primary intent from occupation/checkboxes
  if (profile.is_student || profile.occupation === 'student') {
    intents.add('education_general');
  }
  if (profile.is_farmer || profile.occupation === 'farmer') {
    intents.add('agriculture_farmer');
  }
  if (profile.is_senior_citizen) {
    intents.add('pension');
  }
  if (profile.is_unemployed || profile.occupation === 'unemployed') {
    intents.add('employment');
  }
  if (profile.has_girl_child) {
    intents.add('girl_child');
  }
  if (profile.occupation === 'artisan') {
    intents.add('employment');
  }
  if (profile.occupation === 'self_employed') {
    intents.add('business_loan');
    intents.add('employment');
  }
  if (profile.occupation === 'daily_wage') {
    intents.add('employment');
  }
  if (profile.occupation === 'homemaker' || (profile.gender === 'female' && intents.size === 0)) {
    intents.add('women_financial');
  }
  if (intents.size === 0 && profile.is_bpl) {
    intents.add('food_ration');
    intents.add('healthcare');
    intents.add('housing');
  }

  return { intents, hasNeedsText, meaningfulTokens };
}

interface IntentMatchResult {
  score: number;
  reason_en: string;
  reason_kn: string;
}

function scoreSchemeAgainstIntents(
  scheme: Scheme,
  profile: CitizenProfile,
  ctx: DetectedIntentContext,
  textScore: number,
): IntentMatchResult | null {
  const { intents, hasNeedsText, meaningfulTokens } = ctx;
  const slug = scheme.slug;
  const occ = profile.occupation?.toLowerCase() ?? '';
  const isStudent = Boolean(profile.is_student) || occ === 'student';
  const isFarmer = Boolean(profile.is_farmer) || occ === 'farmer';
  const isCollegeStudent =
    intents.has('college_education') ||
    (isStudent && profile.age !== null && profile.age !== undefined && profile.age > 14);

  if (intents.size > 0) {
    let bestScore = 0;
    const reasonsEn: string[] = [];
    const reasonsKn: string[] = [];

    // 1. Scholarship / Education intents
    if (intents.has('scholarship') || intents.has('college_education') || intents.has('education_general')) {
      if (slug === 'karnataka-ssp-scholarships') {
        bestScore = Math.max(bestScore, 96);
        reasonsEn.push(
          'Unified Karnataka multi-department scholarship portal (not a single standalone scheme)',
        );
        reasonsKn.push(
          'ಕರ್ನಾಟಕದ ವಿವಿಧ ಇಲಾಖೆಗಳ ಏಕೀಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (ಒಂದೇ ಪ್ರತ್ಯೇಕ ಯೋಜನೆಯಲ್ಲ)',
        );
      } else if (slug === 'raitha-vidya-nidhi-karnataka') {
        bestScore = Math.max(bestScore, isFarmer ? 92 : 76);
        if (isFarmer) {
          reasonsEn.push('Scholarship for children of registered Karnataka farmers');
          reasonsKn.push('ಕರ್ನಾಟಕದ ರೈತರ ಮಕ್ಕಳ ಉನ್ನತ ಶಿಕ್ಷಣ ವಿದ್ಯಾರ್ಥಿವೇತನ');
        } else {
          reasonsEn.push(
            'Farmer-family scholarship — requires clarification on parent FRUITS Farmer ID',
          );
          reasonsKn.push(
            'ರೈತ ಕುಟುಂಬದ ವಿದ್ಯಾರ್ಥಿವೇತನ — ಪೋಷಕರ FRUITS ರೈತ ನೋಂದಣಿ ಕುರಿತು ಸ್ಪಷ್ಟೀಕರಣ ಅಗತ್ಯವಿದೆ',
          );
        }
      } else if (slug === 'pm-poshan') {
        // PM POSHAN is school mid-day meals (Classes 1–8, age 5–14), NOT a scholarship or college scheme
        if (
          !intents.has('scholarship') &&
          !isCollegeStudent &&
          (intents.has('school_nutrition') || intents.has('education_general'))
        ) {
          bestScore = Math.max(bestScore, 72);
          reasonsEn.push('School nutrition scheme for Classes 1–8 in Government/aided schools');
          reasonsKn.push('ಸರ್ಕಾರಿ/ಅನುದಾನಿತ ಶಾಲೆಗಳ 1–8ನೇ ತರಗತಿ ಮಕ್ಕಳ ಮಧ್ಯಾಹ್ನದ ಬಿಸಿ ಊಟ ಯೋಜನೆ');
        }
      } else if (
        scheme.category === 'Education' &&
        /scholarship|stipend|vidya|tuition/i.test(`${scheme.name_en} ${scheme.keywords}`)
      ) {
        bestScore = Math.max(bestScore, 84);
        reasonsEn.push('Matches education scholarship inquiry');
        reasonsKn.push('ಶಿಕ್ಷಣ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅಗತ್ಯಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ');
      }
    }

    if (intents.has('school_nutrition') && slug === 'pm-poshan') {
      bestScore = Math.max(bestScore, 96);
      reasonsEn.push('School mid-day meal nutrition scheme (Classes Balvatika–VIII)');
      reasonsKn.push('ಶಾಲಾ ಮಧ್ಯಾಹ್ನದ ಪೌಷ್ಟಿಕ ಬಿಸಿ ಊಟದ ಯೋಜನೆ');
    }

    // 2. Farmer & Agriculture intents
    if (
      intents.has('agriculture_farmer') ||
      intents.has('crop_insurance') ||
      intents.has('farm_credit') ||
      intents.has('solar_pump')
    ) {
      if (intents.has('crop_insurance') && slug === 'pmfby') {
        bestScore = Math.max(bestScore, 98);
        reasonsEn.push('Directly matches crop insurance request');
        reasonsKn.push('ಬೆಳೆ ವಿಮೆ ಅಗತ್ಯಕ್ಕೆ ನೇರವಾಗಿ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ');
      } else if (intents.has('farm_credit') && slug === 'kisan-credit-card') {
        bestScore = Math.max(bestScore, 98);
        reasonsEn.push('Directly matches agricultural credit / crop loan request');
        reasonsKn.push('ಕೃಷಿ ಸಾಲ / ಕೆಸಿಸಿ ಅಗತ್ಯಕ್ಕೆ ನೇರವಾಗಿ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ');
      } else if (intents.has('solar_pump') && slug === 'pm-kusum') {
        bestScore = Math.max(bestScore, 98);
        reasonsEn.push('Directly matches solar irrigation pump support');
        reasonsKn.push('ಸೌರ ನೀರಾವರಿ ಪಂಪ್ ಸಹಾಯಧನಕ್ಕೆ ನೇರವಾಗಿ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ');
      } else if (scheme.category === 'Agriculture') {
        const subScore =
          slug === 'pm-kisan'
            ? 92
            : slug === 'kisan-credit-card'
              ? 88
              : slug === 'pmfby'
                ? 86
                : slug === 'pm-kusum'
                  ? 82
                  : 80;
        bestScore = Math.max(bestScore, subScore);
        reasonsEn.push('Matches farmer & agriculture support requirement');
        reasonsKn.push('ರೈತರು ಮತ್ತು ಕೃಷಿ ನೆರವು ಅಗತ್ಯಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ');
      }
    }

    // 3. Women Financial, Travel & Girl Child intents
    if (intents.has('women_financial')) {
      if (slug === 'gruha-lakshmi-karnataka') {
        bestScore = Math.max(bestScore, 96);
        reasonsEn.push('Direct monthly financial assistance for woman head of household');
        reasonsKn.push('ಕುಟುಂಬದ ಯಜಮಾನಿ ಮಹಿಳೆಗೆ ಮಾಸಿಕ ನೇರ ಆರ್ಥಿಕ ನೆರವು');
      } else if (slug === 'day-nrlm') {
        bestScore = Math.max(bestScore, 84);
        reasonsEn.push('Rural women SHG livelihood funds and interest-subsidized credit');
        reasonsKn.push('ಗ್ರಾಮೀಣ ಮಹಿಳಾ ಸ್ವಸಹಾಯ ಸಂಘಗಳ ಜೀವನೋಪಾಯ ಮತ್ತು ಸಾಲ ಸೌಲಭ್ಯ');
      } else if (
        slug === 'sukanya-samriddhi-yojana' &&
        (profile.has_girl_child || intents.has('girl_child'))
      ) {
        bestScore = Math.max(bestScore, 86);
        reasonsEn.push('Girl child (<10 yrs) education & future savings support');
        reasonsKn.push('10 ವರ್ಷದೊಳಗಿನ ಹೆಣ್ಣು ಮಗುವಿನ ಉಳಿತಾಯ ಯೋಜನೆ');
      }
    }

    if (intents.has('women_travel') && slug === 'shakti-karnataka') {
      bestScore = Math.max(bestScore, 96);
      reasonsEn.push('Free bus travel for Karnataka-domiciled women');
      reasonsKn.push('ಕರ್ನಾಟಕದ ಮಹಿಳೆಯರಿಗೆ ಉಚಿತ ಬಸ್ ಪ್ರಯಾಣ');
    }

    if (intents.has('girl_child') && slug === 'sukanya-samriddhi-yojana') {
      bestScore = Math.max(bestScore, 96);
      reasonsEn.push('Dedicated girl child small-savings & education scheme');
      reasonsKn.push('ಹೆಣ್ಣು ಮಗುವಿನ ಶಿಕ್ಷಣ ಮತ್ತು ಭವಿಷ್ಯದ ಉಳಿತಾಯ ಯೋಜನೆ');
    }

    // 4. Senior Citizen & Pension intents
    if (intents.has('pension')) {
      if (slug === 'sandhya-suraksha-karnataka') {
        bestScore = Math.max(bestScore, 95);
        reasonsEn.push('Karnataka senior citizen monthly pension scheme');
        reasonsKn.push('ಕರ್ನಾಟಕ ಹಿರಿಯ ನಾಗರಿಕರ ಮಾಸಿಕ ಪಿಂಚಣಿ ಯೋಜನೆ');
      } else if (slug === 'nsap') {
        bestScore = Math.max(bestScore, 90);
        reasonsEn.push('Central BPL social security pension (elderly 60+, widow, disability)');
        reasonsKn.push('ಕೇಂದ್ರ ಸರ್ಕಾರದ ಬಿಪಿಎಲ್ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿ ಯೋಜನೆ');
      } else if (
        scheme.category === 'Social Welfare' &&
        /pension|ವೇತನ|ಪಿಂಚಣಿ/i.test(`${scheme.name_en} ${scheme.keywords}`)
      ) {
        bestScore = Math.max(bestScore, 82);
        reasonsEn.push('Matches pension support inquiry');
        reasonsKn.push('ಪಿಂಚಣಿ ಅಗತ್ಯಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ');
      }
    }

    // 5. Employment, Self-Employment & Business Loan intents
    if (intents.has('business_loan')) {
      if (slug === 'pm-mudra-yojana') {
        bestScore = Math.max(bestScore, 96);
        reasonsEn.push('Collateral-free micro-enterprise & small business loan');
        reasonsKn.push('ಸಣ್ಣ ವ್ಯಾಪಾರ ಮತ್ತು ಸ್ವಯಂ ಉದ್ಯೋಗಕ್ಕೆ ಅಡಮಾನ ರಹಿತ ಸಾಲ');
      } else if (slug === 'pmegp') {
        bestScore = Math.max(bestScore, 92);
        reasonsEn.push('Credit-linked margin money subsidy for new micro-enterprises');
        reasonsKn.push('ಹೊಸ ಉದ್ಯಮ ಸ್ಥಾಪನೆಗೆ ಬ್ಯಾಂಕ್ ಸಾಲ ಮತ್ತು ಸಬ್ಸಿಡಿ ನೆರವು');
      } else if (slug === 'pm-vishwakarma-yojana' && occ === 'artisan') {
        bestScore = Math.max(bestScore, 90);
        reasonsEn.push('Concessional credit & toolkit support for traditional artisans');
        reasonsKn.push('ಕುಶಲಕರ್ಮಿಗಳಿಗೆ ರಿಯಾಯಿತಿ ಸಾಲ ಮತ್ತು ಉಪಕರಣ ನೆರವು');
      }
    }

    if (intents.has('employment')) {
      if (slug === 'yuva-nidhi-karnataka') {
        bestScore = Math.max(bestScore, 94);
        reasonsEn.push('Karnataka monthly allowance for unemployed graduates & diploma holders');
        reasonsKn.push('ನಿರುದ್ಯೋಗಿ ಪದವಿ ಮತ್ತು ಡಿಪ್ಲೊಮಾ ಪದವೀಧರರಿಗೆ ಮಾಸಿಕ ಭತ್ಯೆ');
      } else if (slug === 'pmegp') {
        bestScore = Math.max(bestScore, 88);
        reasonsEn.push('Self-employment enterprise setup subsidy (PMEGP)');
        reasonsKn.push('ಸ್ವಯಂ ಉದ್ಯೋಗ ಉದ್ಯಮ ಸ್ಥಾಪನೆಗೆ ಸಬ್ಸಿಡಿ ನೆರವು');
      } else if (slug === 'mgnrega') {
        bestScore = Math.max(bestScore, 86);
        reasonsEn.push('Up to 100 days guaranteed rural wage employment per year');
        reasonsKn.push('ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ 100 ದಿನಗಳ ಕೂಲಿ ಉದ್ಯೋಗ ಖಾತ್ರಿ');
      } else if (slug === 'pm-vishwakarma-yojana') {
        bestScore = Math.max(bestScore, occ === 'artisan' ? 95 : 80);
        reasonsEn.push('Skill training, toolkit grant & credit for traditional artisans');
        reasonsKn.push('ಸಾಂಪ್ರದಾಯಿಕ ಕುಶಲಕರ್ಮಿಗಳಿಗೆ ಕೌಶಲ್ಯ ತರಬೇತಿ ಮತ್ತು ನೆರವು');
      } else if (slug === 'pm-mudra-yojana') {
        bestScore = Math.max(bestScore, 80);
        reasonsEn.push('Collateral-free small business & self-employment credit');
        reasonsKn.push('ಸ್ವಯಂ ಉದ್ಯೋಗ ಮತ್ತು ವ್ಯಾಪಾರಕ್ಕೆ ಮುದ್ರಾ ಸಾಲ ಸೌಲಭ್ಯ');
      } else if (slug === 'day-nrlm' && profile.gender === 'female') {
        bestScore = Math.max(bestScore, 82);
        reasonsEn.push('Rural women SHG livelihood & enterprise support');
        reasonsKn.push('ಗ್ರಾಮೀಣ ಮಹಿಳಾ ಸ್ವಸಹಾಯ ಸಂಘಗಳ ಜೀವನೋಪಾಯ ಬೆಂಬಲ');
      }
    }

    // 6. Housing, Electricity, Healthcare, Insurance, Ration & Water
    if (intents.has('housing') && scheme.category === 'Housing' && slug !== 'gruha-jyothi-karnataka') {
      bestScore = Math.max(bestScore, slug === 'basava-vasati-karnataka' ? 94 : 90);
      reasonsEn.push('Matches housing construction assistance inquiry');
      reasonsKn.push('ಮನೆ ನಿರ್ಮಾಣ ವಸತಿ ನೆರವಿಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ');
    }
    if (intents.has('electricity') && slug === 'gruha-jyothi-karnataka') {
      bestScore = Math.max(bestScore, 96);
      reasonsEn.push('Free domestic electricity up to 200 units/month in Karnataka');
      reasonsKn.push('ತಿಂಗಳಿಗೆ 200 ಯೂನಿಟ್‌ಗಳವರೆಗೆ ಉಚಿತ ಗೃಹ ವಿದ್ಯುತ್ ಯೋಜನೆ');
    }
    if (intents.has('healthcare') && scheme.category === 'Healthcare') {
      bestScore = Math.max(bestScore, 96);
      reasonsEn.push('Cashless hospital treatment & health insurance coverage');
      reasonsKn.push('ನಗದು ರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆ ಮತ್ತು ಆರೋಗ್ಯ ವಿಮೆ');
    }
    if (intents.has('insurance')) {
      if (slug === 'pmjjby' || slug === 'pmsby') {
        bestScore = Math.max(bestScore, 92);
        reasonsEn.push('Central low-premium life / accidental insurance cover');
        reasonsKn.push('ಕಡಿಮೆ ಪ್ರೀಮಿಯಂನ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಜೀವ / ಅಪಘಾತ ವಿಮೆ');
      } else if (slug === 'pmfby' && isFarmer) {
        bestScore = Math.max(bestScore, 86);
        reasonsEn.push('Crop insurance protection for farmers');
        reasonsKn.push('ರೈತರಿಗೆ ಬೆಳೆ ವಿಮಾ ರಕ್ಷಣೆ');
      }
    }
    if (intents.has('food_ration') && slug === 'anna-bhagya-karnataka') {
      bestScore = Math.max(bestScore, 96);
      reasonsEn.push('BPL/AAY ration card foodgrain security support');
      reasonsKn.push('ಬಿಪಿಎಲ್/ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿ ಆಹಾರ ಧಾನ್ಯ ನೆರವು');
    }
    if (intents.has('water') && slug === 'jal-jeevan-mission') {
      bestScore = Math.max(bestScore, 96);
      reasonsEn.push('Rural household tap drinking-water connection programme');
      reasonsKn.push('ಗ್ರಾಮೀಣ ಮನೆಗಳಿಗೆ ನಲ್ಲಿ ಕುಡಿಯುವ ನೀರು ಸಂಪರ್ಕ ಯೋಜನೆ');
    }

    if (bestScore === 0) return null;

    if (profile.state?.toLowerCase() === 'karnataka' && scheme.government_level === 'Karnataka State') {
      bestScore += 2;
    }

    return {
      score: Math.min(100, bestScore),
      reason_en: reasonsEn.join(' · '),
      reason_kn: reasonsKn.join(' · '),
    };
  }

  // No recognized intent category, but user typed specific text in needs_text:
  // Require strict direct title/keyword hit on non-generic query tokens; otherwise return null (no filler!).
  if (hasNeedsText) {
    if (meaningfulTokens.length === 0 || textScore < 2.8) {
      return null;
    }
    const coreText = `${scheme.slug} ${scheme.name_en} ${scheme.name_kn ?? ''} ${scheme.keywords}`.toLowerCase();
    const matchedTokens = meaningfulTokens.filter((tok) => coreText.includes(tok));
    if (matchedTokens.length === 0) {
      return null;
    }
    return {
      score: Math.min(92, Math.round(55 + textScore * 6)),
      reason_en: `Matches your requested support (${matchedTokens.join(', ')})`,
      reason_kn: `ನಿಮ್ಮ ಅಗತ್ಯಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ (${matchedTokens.join(', ')})`,
    };
  }

  // Neither needs_text nor any role/occupation was provided -> never recommend unrelated general schemes
  return null;
}

export function shortlistIntentEvaluations(
  schemes: Scheme[],
  profile: CitizenProfile,
  limit = 5,
): Array<{
  evaluation: EligibilityEvaluation;
  intentScore: number;
  reason_en: string;
  reason_kn: string;
}> {
  const ctx = detectSupportIntents(profile);
  const queryScores = new Map<number, number>();
  if (ctx.hasNeedsText) {
    const matches = retrieveRelevantSchemes(schemes, profile.needs_text!, schemes.length);
    for (const m of matches) {
      queryScores.set(m.scheme.id, m.score);
    }
  }

  const shortlisted: Array<{
    evaluation: EligibilityEvaluation;
    intentScore: number;
    reason_en: string;
    reason_kn: string;
  }> = [];

  for (const scheme of schemes) {
    const intentMatch = scoreSchemeAgainstIntents(
      scheme,
      profile,
      ctx,
      queryScores.get(scheme.id) ?? 0,
    );
    if (!intentMatch) continue;

    const evaluation = evaluateSchemeEligibility(scheme, profile);
    shortlisted.push({
      evaluation,
      intentScore: intentMatch.score,
      reason_en: intentMatch.reason_en,
      reason_kn: intentMatch.reason_kn,
    });
  }

  const statusRank = { potentially_eligible: 0, needs_more_info: 1, not_matched: 2 } as const;

  return shortlisted
    .sort((a, b) => {
      if (b.intentScore !== a.intentScore) return b.intentScore - a.intentScore;
      const sDiff = statusRank[a.evaluation.overall_status] - statusRank[b.evaluation.overall_status];
      if (sDiff !== 0) return sDiff;
      return b.evaluation.match_score - a.evaluation.match_score;
    })
    .slice(0, limit);
}

export function evaluateFocusedSchemes(
  schemes: Scheme[],
  profile: CitizenProfile,
  limit = 5,
): EligibilityEvaluation[] {
  const shortlisted = shortlistIntentEvaluations(schemes, profile, limit);
  const statusRank = { potentially_eligible: 0, needs_more_info: 1, not_matched: 2 } as const;

  return shortlisted
    .sort((a, b) => {
      const sDiff = statusRank[a.evaluation.overall_status] - statusRank[b.evaluation.overall_status];
      if (sDiff !== 0) return sDiff;
      if (b.intentScore !== a.intentScore) return b.intentScore - a.intentScore;
      return b.evaluation.match_score - a.evaluation.match_score;
    })
    .map((item) => item.evaluation);
}

export function recommendSchemes(
  schemes: Scheme[],
  profile: CitizenProfile,
  limit = 3,
): SchemeRecommendation[] {
  const cappedLimit = Math.max(1, Math.min(limit, 3));
  const candidates = shortlistIntentEvaluations(schemes, profile, schemes.length).filter(
    (item) => item.evaluation.overall_status !== 'not_matched',
  );

  if (candidates.length === 0) return [];

  const statusRank = { potentially_eligible: 0, needs_more_info: 1, not_matched: 2 } as const;
  const sorted = candidates.sort((a, b) => {
    // Rank by support-intent relevance first (bucketed cleanly so exact support intent stays primary),
    // then eligibility strength & criteria match
    const intentDiff = b.intentScore - a.intentScore;
    if (Math.abs(intentDiff) >= 8) return intentDiff;
    const statusDiff = statusRank[a.evaluation.overall_status] - statusRank[b.evaluation.overall_status];
    if (statusDiff !== 0) return statusDiff;
    if (intentDiff !== 0) return intentDiff;
    return b.evaluation.match_score - a.evaluation.match_score;
  });

  // Prefer the top 2 when only two strong matches exist and the 3rd is meaningfully weaker
  const selected = sorted.slice(0, cappedLimit);
  if (
    selected.length === 3 &&
    selected[1].intentScore >= 75 &&
    (selected[2].intentScore < 75 || selected[0].intentScore - selected[2].intentScore > 18)
  ) {
    selected.pop();
  }

  return selected.map(({ evaluation, intentScore, reason_en, reason_kn }) => {
    const condBonus = Math.round(evaluation.match_score * 0.12);
    const relevance = Math.max(1, Math.min(100, Math.round(intentScore * 0.88 + condBonus)));

    return {
      scheme: evaluation.scheme,
      relevance_score: relevance,
      reason_en,
      reason_kn,
      eligibility_status: evaluation.overall_status,
      satisfied_details_en: evaluation.satisfied.map((s) => s.detail_en),
      satisfied_details_kn: evaluation.satisfied.map((s) => s.detail_kn),
      missing_details_en: evaluation.missing.map((m) => m.detail_en),
      missing_details_kn: evaluation.missing.map((m) => m.detail_kn),
    };
  });
}
