import type {
  CitizenProfile,
  EligibilityConditionResult,
  EligibilityEvaluation,
  Scheme,
} from '../../src/types/scheme.ts';

function normalizeState(state?: string): string {
  return (state ?? '').trim().toLowerCase();
}

export function evaluateSchemeEligibility(
  scheme: Scheme,
  profile: CitizenProfile,
): EligibilityEvaluation {
  const satisfied: EligibilityConditionResult[] = [];
  const not_satisfied: EligibilityConditionResult[] = [];
  const missing: EligibilityConditionResult[] = [];
  const notes: EligibilityConditionResult[] = [];

  // 1. State scope check (Central All India or Karnataka State only)
  const userState = normalizeState(profile.state);
  const acceptsAllIndia = scheme.eligible_states.some((s) => s.toLowerCase() === 'all india');
  const acceptsKarnataka = scheme.eligible_states.some((s) => s.toLowerCase() === 'karnataka');

  if (!userState) {
    missing.push({
      field: 'state',
      label_en: 'State of Residence',
      label_kn: 'ವಾಸಿಸುವ ರಾಜ್ಯ',
      status: 'missing',
      detail_en: 'State not provided. Scheme applies to: ' + scheme.eligible_states.join(', '),
      detail_kn: 'ರಾಜ್ಯದ ಮಾಹಿತಿ ನೀಡಿಲ್ಲ. ಯೋಜನೆ ಅನ್ವಯಿಸುವ ಪ್ರದೇಶ: ' + scheme.eligible_states.join(', '),
    });
  } else if (userState === 'karnataka' && (acceptsKarnataka || acceptsAllIndia)) {
    satisfied.push({
      field: 'state',
      label_en: 'State Eligibility',
      label_kn: 'ರಾಜ್ಯ ಅರ್ಹತೆ',
      status: 'satisfied',
      detail_en: `Karnataka residents are covered (${scheme.government_level}).`,
      detail_kn: `ಕರ್ನಾಟಕದ ನಿವಾಸಿಗಳಿಗೆ ಈ ಯೋಜನೆ ಅನ್ವಯಿಸುತ್ತದೆ (${scheme.government_level}).`,
    });
  } else if (acceptsAllIndia) {
    satisfied.push({
      field: 'state',
      label_en: 'State Eligibility',
      label_kn: 'ರಾಜ್ಯ ಅರ್ಹತೆ',
      status: 'satisfied',
      detail_en: `Central scheme covers ${profile.state} (All India applicability).`,
      detail_kn: `ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆಯಾಗಿದ್ದು ಭಾರತದಾದ್ಯಂತ ಅನ್ವಯಿಸುತ್ತದೆ.`,
    });
  } else {
    not_satisfied.push({
      field: 'state',
      label_en: 'State Eligibility',
      label_kn: 'ರಾಜ್ಯ ಅರ್ಹತೆ',
      status: 'not_satisfied',
      detail_en: `Restricted to ${scheme.eligible_states.join(', ')}; not applicable for ${profile.state}.`,
      detail_kn: `ಕೇವಲ ${scheme.eligible_states.join(', ')} ನಿವಾಸಿಗಳಿಗೆ ಮಾತ್ರ ಸೀಮಿತವಾಗಿದೆ.`,
    });
  }

  // 2. Age check (for Sukanya Samriddhi, age applies to the girl child rather than parent applicant)
  if (scheme.slug === 'sukanya-samriddhi-yojana' && profile.has_girl_child) {
    satisfied.push({
      field: 'age',
      label_en: 'Girl Child Age Criteria',
      label_kn: 'ಹೆಣ್ಣು ಮಗುವಿನ ವಯೋಮಿತಿ',
      status: 'satisfied',
      detail_en: 'Parent of girl child (<10 years) indicated; account opens in the girl child’s name below age 10.',
      detail_kn: '10 ವರ್ಷದೊಳಗಿನ ಹೆಣ್ಣು ಮಗುವಿನ ಪೋಷಕರು ಎಂದು ನಮೂದಿಸಲಾಗಿದೆ (ಮಗುವಿನ ವಯಸ್ಸು 10 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆಯಿರಬೇಕು).',
    });
  } else if (scheme.min_age !== null || scheme.max_age !== null) {
    if (profile.age === undefined || profile.age === null || Number.isNaN(profile.age)) {
      missing.push({
        field: 'age',
        label_en: 'Age Requirement',
        label_kn: 'ವಯಸ್ಸಿನ ಮಿತಿ',
        status: 'missing',
        detail_en: `Age required (${scheme.min_age ?? 0}+${scheme.max_age ? ` up to ${scheme.max_age}` : ''} years).`,
        detail_kn: `ವಯಸ್ಸಿನ ಮಾಹಿತಿ ಅಗತ್ಯವಿದೆ (${scheme.min_age ?? 0}+${scheme.max_age ? ` ರಿಂದ ${scheme.max_age}` : ''} ವರ್ಷ).`,
      });
    } else {
      const minOk = scheme.min_age === null || profile.age >= scheme.min_age;
      const maxOk = scheme.max_age === null || profile.age <= scheme.max_age;
      if (minOk && maxOk) {
        satisfied.push({
          field: 'age',
          label_en: 'Age Requirement',
          label_kn: 'ವಯಸ್ಸಿನ ಮಿತಿ',
          status: 'satisfied',
          detail_en: `Age ${profile.age} is within the scheme criteria (${scheme.min_age ?? 0}${scheme.max_age ? `–${scheme.max_age}` : '+'} yrs).`,
          detail_kn: `${profile.age} ವರ್ಷ ವಯಸ್ಸು ಯೋಜನೆಯ ಮಿತಿಯೊಳಗಿದೆ.`,
        });
      } else {
        not_satisfied.push({
          field: 'age',
          label_en: 'Age Requirement',
          label_kn: 'ವಯಸ್ಸಿನ ಮಿತಿ',
          status: 'not_satisfied',
          detail_en: `Age ${profile.age} falls outside required range (${scheme.min_age ?? 0}${scheme.max_age ? `–${scheme.max_age}` : '+'} yrs).`,
          detail_kn: `${profile.age} ವರ್ಷ ವಯಸ್ಸು ಅಗತ್ಯವಿರುವ ವಯೋಮಿತಿಗೆ (${scheme.min_age ?? 0}${scheme.max_age ? `–${scheme.max_age}` : '+'} ವರ್ಷ) ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ.`,
        });
      }
    }
  }

  // 3. Gender restriction check
  if (scheme.gender_restriction !== 'any') {
    if (scheme.slug === 'sukanya-samriddhi-yojana' && profile.has_girl_child) {
      satisfied.push({
        field: 'gender',
        label_en: 'Girl Child Beneficiary',
        label_kn: 'ಹೆಣ್ಣು ಮಗು ಫಲಾನುಭವಿ',
        status: 'satisfied',
        detail_en: 'Account opens in the name of the eligible girl child (<10 years).',
        detail_kn: '10 ವರ್ಷದೊಳಗಿನ ಹೆಣ್ಣು ಮಗುವಿನ ಹೆಸರಿನಲ್ಲಿ ಖಾತೆ ತೆರೆಯಲಾಗುತ್ತದೆ.',
      });
    } else if (!profile.gender) {
      missing.push({
        field: 'gender',
        label_en: 'Gender / Beneficiary Category',
        label_kn: 'ಲಿಂಗ / ಫಲಾನುಭವಿ ವರ್ಗ',
        status: 'missing',
        detail_en: `Scheme specifically targets ${scheme.gender_restriction === 'female' ? 'women / girl child' : 'male'} beneficiaries.`,
        detail_kn: `ಈ ಯೋಜನೆಯು ವಿಶೇಷವಾಗಿ ${scheme.gender_restriction === 'female' ? 'ಮಹಿಳೆಯರು / ಹೆಣ್ಣು ಮಕ್ಕಳಿಗೆ' : 'ಪುರುಷರಿಗೆ'} ಮೀಸಲಾಗಿದೆ.`,
      });
    } else if (profile.gender === scheme.gender_restriction) {
      satisfied.push({
        field: 'gender',
        label_en: 'Beneficiary Gender',
        label_kn: 'ಫಲಾನುಭವಿ ವರ್ಗ',
        status: 'satisfied',
        detail_en: 'Matches beneficiary gender criteria.',
        detail_kn: 'ಫಲಾನುಭವಿ ವರ್ಗದ ಮಾನದಂಡಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ.',
      });
    } else {
      not_satisfied.push({
        field: 'gender',
        label_en: 'Beneficiary Gender',
        label_kn: 'ಫಲಾನುಭವಿ ವರ್ಗ',
        status: 'not_satisfied',
        detail_en: `Restricted to ${scheme.gender_restriction === 'female' ? 'women or girl-child applicants' : 'male applicants'}.`,
        detail_kn: `ಈ ಯೋಜನೆಯು ಕೇವಲ ${scheme.gender_restriction === 'female' ? 'ಮಹಿಳೆಯರು / ಹೆಣ್ಣು ಮಕ್ಕಳಿಗೆ' : 'ಪುರುಷರಿಗೆ'} ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.`,
      });
    }
  }

  // 4. Occupation / Target Group check
  const acceptsAnyOccupation = scheme.occupations.includes('any');
  const userRoles = new Set<string>();
  if (profile.occupation) userRoles.add(profile.occupation.toLowerCase());
  if (profile.is_farmer) userRoles.add('farmer');
  if (profile.is_student) userRoles.add('student');
  if (profile.is_unemployed) userRoles.add('unemployed');
  if (profile.is_bpl) userRoles.add('bpl');
  if (profile.is_senior_citizen) userRoles.add('senior_citizen');
  if (profile.gender === 'female') userRoles.add('woman');
  if (profile.has_girl_child) userRoles.add('girl_child');

  // Yuva Nidhi has explicit exclusion for actively enrolled students who are not unemployed graduates
  if (scheme.slug === 'yuva-nidhi-karnataka') {
    const confirmedUnemployed = Boolean(profile.is_unemployed) || profile.occupation === 'unemployed';
    const enrolledStudentOnly = (Boolean(profile.is_student) || profile.occupation === 'student') && !confirmedUnemployed;
    if (enrolledStudentOnly) {
      not_satisfied.push({
        field: 'occupation',
        label_en: 'Unemployed Graduate / Diploma Requirement',
        label_kn: 'ನಿರುದ್ಯೋಗಿ ಪದವಿ/ಡಿಪ್ಲೊಮಾ ನಿಯಮ',
        status: 'not_satisfied',
        detail_en: 'Yuva Nidhi is for unemployed graduates/diploma holders not pursuing higher education or employment.',
        detail_kn: 'ಯುವ ನಿಧಿಯು ಉನ್ನತ ಶಿಕ್ಷಣ ಮುಂದುವರಿಸದ ನಿರುದ್ಯೋಗಿ ಪದವೀಧರರು ಮತ್ತು ಡಿಪ್ಲೊಮಾ ಪದವೀಧರರಿಗೆ ಮಾತ್ರ.',
      });
    } else if (confirmedUnemployed) {
      satisfied.push({
        field: 'occupation',
        label_en: 'Unemployed Graduate / Diploma Status',
        label_kn: 'ನಿರುದ್ಯೋಗಿ ಸ್ಥಿತಿ',
        status: 'satisfied',
        detail_en: 'Unemployed status indicated; graduation year cohort and 6-month unemployment period must match Seva Sindhu rules.',
        detail_kn: 'ನಿರುದ್ಯೋಗಿ ಸ್ಥಿತಿ ನಮೂದಿಸಲಾಗಿದೆ; ಉತ್ತೀರ್ಣ ವರ್ಷ ಮತ್ತು 6 ತಿಂಗಳ ಅವಧಿಯನ್ನು ಸೇವಾ ಸಿಂಧುವಿನಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಬೇಕು.',
      });
    } else {
      missing.push({
        field: 'occupation',
        label_en: 'Unemployed Graduate / Diploma Confirmation',
        label_kn: 'ನಿರುದ್ಯೋಗಿ ಪದವಿ/ಡಿಪ್ಲೊಮಾ ದೃಢೀಕರಣ',
        status: 'missing',
        detail_en: 'Confirm you are an unemployed degree/diploma graduate (6+ months without employment and not pursuing higher studies).',
        detail_kn: 'ನೀವು ಪದವಿ/ಡಿಪ್ಲೊಮಾ ಮುಗಿಸಿ 6+ ತಿಂಗಳಿನಿಂದ ನಿರುದ್ಯೋಗಿಯಾಗಿದ್ದು ಉನ್ನತ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿಲ್ಲ ಎಂಬುದನ್ನು ದೃಢೀಕರಿಸಿ.',
      });
    }
  } else if (!acceptsAnyOccupation) {
    if (userRoles.size === 0) {
      missing.push({
        field: 'occupation',
        label_en: 'Occupation / Role',
        label_kn: 'ವೃತ್ತಿ / ವರ್ಗ',
        status: 'missing',
        detail_en: `Requires specific occupation/status: ${scheme.occupations.join(', ')}.`,
        detail_kn: `ನಿರ್ದಿಷ್ಟ ವೃತ್ತಿ/ವರ್ಗದ ಮಾಹಿತಿ ಅಗತ್ಯವಿದೆ: ${scheme.occupations.join(', ')}.`,
      });
    } else {
      const matchedRole =
        scheme.occupations.some((occ) => userRoles.has(occ)) ||
        scheme.target_groups.some((grp) => userRoles.has(grp));
      if (matchedRole) {
        satisfied.push({
          field: 'occupation',
          label_en: 'Occupation / Target Group',
          label_kn: 'ವೃತ್ತಿ / ಗುರಿ ಗುಂಪು',
          status: 'satisfied',
          detail_en: `Matches required category (${scheme.occupations.join(', ')}).`,
          detail_kn: `ಯೋಜನೆಯ ವೃತ್ತಿ/ವರ್ಗದ ಮಾನದಂಡಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ.`,
        });
      } else {
        not_satisfied.push({
          field: 'occupation',
          label_en: 'Occupation / Target Group',
          label_kn: 'ವೃತ್ತಿ / ಗುರಿ ಗುಂಪು',
          status: 'not_satisfied',
          detail_en: `Intended for: ${scheme.occupations.join(', ')}.`,
          detail_kn: `ಈ ಯೋಜನೆಯು ${scheme.occupations.join(', ')} ವರ್ಗದವರಿಗೆ ಮೀಸಲಾಗಿದೆ.`,
        });
      }
    }
  } else if (
    scheme.slug === 'anna-bhagya-karnataka' ||
    scheme.slug === 'pmay-gramin' ||
    scheme.slug === 'basava-vasati-karnataka' ||
    scheme.slug === 'nsap'
  ) {
    if (profile.is_bpl === undefined) {
      missing.push({
        field: 'bpl',
        label_en: 'BPL / Ration Card Status',
        label_kn: 'ಬಿಪಿಎಲ್ / ಪಡಿತರ ಚೀಟಿ ಸ್ಥಿತಿ',
        status: 'missing',
        detail_en: 'Requires confirmation of BPL / AAY / Priority Household status.',
        detail_kn: 'ಬಿಪಿಎಲ್ / ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರುವ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕಾಗಿದೆ.',
      });
    } else if (profile.is_bpl) {
      satisfied.push({
        field: 'bpl',
        label_en: 'BPL / Priority Household',
        label_kn: 'ಬಿಪಿಎಲ್ ಕುಟುಂಬ ಸ್ಥಿತಿ',
        status: 'satisfied',
        detail_en: 'BPL / Priority Household condition matched.',
        detail_kn: 'ಬಿಪಿಎಲ್ ಕುಟುಂಬದ ಮಾನದಂಡಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ.',
      });
    } else if (scheme.slug === 'anna-bhagya-karnataka' || scheme.slug === 'nsap') {
      not_satisfied.push({
        field: 'bpl',
        label_en: 'BPL Household Inclusion Required',
        label_kn: 'ಬಿಪಿಎಲ್ ಕುಟುಂಬ ಅರ್ಹತೆ ಅಗತ್ಯ',
        status: 'not_satisfied',
        detail_en: `${scheme.name_en} requires BPL / AAY household inclusion under official guidelines.`,
        detail_kn: `${scheme.name_kn || scheme.name_en} ಯೋಜನೆಗೆ ಬಿಪಿಎಲ್ / ಅಂತ್ಯೋದಯ ಕುಟುಂಬದ ಅರ್ಹತೆ ಅಗತ್ಯವಿದೆ.`,
      });
    } else {
      missing.push({
        field: 'housing_need',
        label_en: 'Houseless / Kutcha House Verification',
        label_kn: 'ವಸತಿ ರಹಿತ / ಕಚ್ಚಾ ಮನೆ ದೃಢೀಕರಣ',
        status: 'missing',
        detail_en: 'Confirm houseless / kutcha house status and absence of pucca house ownership (or SECC/Awaas+ / RGRHCL listing).',
        detail_kn: 'ಪಕ್ಕಾ ಮನೆ ಹೊಂದಿಲ್ಲದಿರುವುದು ಮತ್ತು ವಸತಿ ರಹಿತ/ಕಚ್ಚಾ ಮನೆ ಸ್ಥಿತಿಯನ್ನು ದೃಢೀಕರಿಸಬೇಕು.',
      });
    }
  }

  // 4b. Scheme-specific mandatory prerequisite checks so general criteria alone never mark someone falsely eligible
  if (scheme.slug === 'raitha-vidya-nidhi-karnataka') {
    if (profile.is_farmer) {
      satisfied.push({
        field: 'farmer_family',
        label_en: 'Farmer Parent / Family Connection',
        label_kn: 'ರೈತ ಕುಟುಂಬ / ಪೋಷಕರ FRUITS ನೋಂದಣಿ',
        status: 'satisfied',
        detail_en: 'Farmer family status indicated; parent must hold a valid Farmer ID in Karnataka FRUITS portal.',
        detail_kn: 'ರೈತ ಕುಟುಂಬದ ಸ್ಥಿತಿ ನಮೂದಿಸಲಾಗಿದೆ; ಪೋಷಕರು ಕರ್ನಾಟಕ FRUITS ತಂತ್ರಾಂಶದಲ್ಲಿ ರೈತ ಗುರುತಿನ ಸಂಖ್ಯೆ ಹೊಂದಿರಬೇಕು.',
      });
    } else {
      missing.push({
        field: 'farmer_family',
        label_en: 'Farmer Parent / Family Connection (FRUITS ID)',
        label_kn: 'ರೈತ ಕುಟುಂಬ / ಪೋಷಕರ FRUITS ನೋಂದಣಿ',
        status: 'missing',
        detail_en:
          'Requires a parent or guardian who is a landholding farmer registered in Karnataka FRUITS database. Being a student alone is insufficient.',
        detail_kn:
          'ಪೋಷಕರು ಕರ್ನಾಟಕದ FRUITS ತಂತ್ರಾಂಶದಲ್ಲಿ ನೋಂದಾಯಿತ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತರಾಗಿರಬೇಕು. ಕೇವಲ ವಿದ್ಯಾರ್ಥಿಯಾಗಿರುವುದು ಸಾಕಾಗುವುದಿಲ್ಲ.',
      });
    }
  }

  if (scheme.slug === 'karnataka-ssp-scholarships') {
    missing.push({
      field: 'ssp_category',
      label_en: 'Community Category & Course Scheme on SSP',
      label_kn: 'SSP ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಜಾತಿ/ವರ್ಗ ಮತ್ತು ಕೋರ್ಸ್ ವಿವರ',
      status: 'missing',
      detail_en:
        'SSP is a multi-department portal rather than a single scheme: confirm your category (SC/ST/OBC/Minority/Disability), RD caste/income certificate numbers, and enrolled course on ssp.postmatric.karnataka.gov.in.',
      detail_kn:
        'SSP ಒಂದೇ ಯೋಜನೆಯಲ್ಲ, ಹಲವು ಇಲಾಖೆಗಳ ಪೋರ್ಟಲ್ ಆಗಿದೆ: ನಿಮ್ಮ ಜಾತಿ/ವರ್ಗ (SC/ST/OBC/ಅಲ್ಪಸಂಖ್ಯಾತ/ಅಂಗವಿಕಲ), RD ಸಂಖ್ಯೆ ಮತ್ತು ಕೋರ್ಸ್ ಅರ್ಹತೆಯನ್ನು SSP ನಲ್ಲಿ ದೃಢೀಕರಿಸಬೇಕು.',
    });
  }

  if (scheme.slug === 'gruha-lakshmi-karnataka') {
    missing.push({
      field: 'head_of_household',
      label_en: 'Woman Head on Ration Card & Non-Tax/GST Status',
      label_kn: 'ಪಡಿತರ ಚೀಟಿ ಯಜಮಾನಿ ಮತ್ತು ತೆರಿಗೆ/ಜಿಎಸ್‌ಟಿ ವಿನಾಯಿತಿ',
      status: 'missing',
      detail_en:
        'Confirm the applicant is listed as head of household on a Karnataka BPL/APL/AAY ration card and neither she nor her spouse is an Income Tax or GST payer.',
      detail_kn:
        'ಅರ್ಜಿದಾರರು ಕರ್ನಾಟಕ ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಕುಟುಂಬದ ಯಜಮಾನಿಯಾಗಿರಬೇಕು ಹಾಗೂ ಮಹಿಳೆ ಅಥವಾ ಪತಿ ಆದಾಯ ತೆರಿಗೆ / ಜಿಎಸ್‌ಟಿ ಪಾವತಿದಾರರಾಗಿರಬಾರದು.',
    });
  }

  if (scheme.slug === 'ab-pmjay-arogya-karnataka') {
    if (profile.is_bpl === undefined) {
      missing.push({
        field: 'ration_card_tier',
        label_en: 'BPL / SECC vs APL Ration Card Type',
        label_kn: 'ಬಿಪಿಎಲ್ ಅಥವಾ ಎಪಿಎಲ್ ಪಡಿತರ ಚೀಟಿ ವಿಧ',
        status: 'missing',
        detail_en:
          'Confirm BPL/SECC status (full ₹5 lakh cashless cover) vs APL ration card (30% co-payment cover up to ₹1.5 lakh in Karnataka).',
        detail_kn:
          'ಬಿಪಿಎಲ್ ಕಾರ್ಡ್ (₹5 ಲಕ್ಷದವರೆಗೆ ಉಚಿತ ಚಿಕಿತ್ಸೆ) ಅಥವಾ ಎಪಿಎಲ್ ಕಾರ್ಡ್ (ಸಹ-ಪಾವತಿ ಆಧಾರದಲ್ಲಿ ₹1.5 ಲಕ್ಷ) ವಿವರ ದೃಢೀಕರಿಸಬೇಕು.',
      });
    } else if (profile.is_bpl) {
      satisfied.push({
        field: 'ration_card_tier',
        label_en: 'BPL Priority Coverage Tier',
        label_kn: 'ಬಿಪಿಎಲ್ ಪೂರ್ಣ ಚಿಕಿತ್ಸಾ ವ್ಯಾಪ್ತಿ',
        status: 'satisfied',
        detail_en: 'BPL household qualifies for up to ₹5 lakh/year cashless coverage tier.',
        detail_kn: 'ಬಿಪಿಎಲ್ ಕುಟುಂಬವು ವರ್ಷಕ್ಕೆ ₹5 ಲಕ್ಷದವರೆಗೆ ನಗದು ರಹಿತ ವ್ಯಾಪ್ತಿಗೆ ಅರ್ಹವಾಗುತ್ತದೆ.',
      });
    }
  }

  if (scheme.slug === 'day-nrlm') {
    missing.push({
      field: 'shg_membership',
      label_en: 'Rural Poor Household & Women SHG Membership',
      label_kn: 'ಗ್ರಾಮೀಣ ಬಡ ಕುಟುಂಬ ಮತ್ತು ಮಹಿಳಾ ಸ್ವಸಹಾಯ ಸಂಘ (SHG) ಸದಸ್ಯತ್ವ',
      status: 'missing',
      detail_en:
        'Requires rural residence under SECC/PIP poverty criteria and participation in a graded Women Self-Help Group (Sanjeevini in Karnataka).',
      detail_kn:
        'ಗ್ರಾಮೀಣ ಬಡ ಕುಟುಂಬ (SECC/PIP) ಮತ್ತು ಮಹಿಳಾ ಸ್ವಸಹಾಯ ಸಂಘದ (ಕರ್ನಾಟಕದಲ್ಲಿ ಸಂಜೀವಿನಿ) ಸದಸ್ಯತ್ವ ಅಗತ್ಯವಿದೆ.',
    });
  }

  if (scheme.slug === 'nsap' && profile.age !== null && profile.age !== undefined && profile.age < 60) {
    missing.push({
      field: 'nsap_subcategory',
      label_en: 'NSAP Sub-Scheme Category (Widow / Disability / NFBS)',
      label_kn: 'NSAP ಉಪ-ಯೋಜನೆ ವರ್ಗ (ವಿಧವಾ / ಅಂಗವೈಕಲ್ಯ / ಕುಟುಂಬ ನೆರವು)',
      status: 'missing',
      detail_en:
        'Age is below 60 (IGNOAPS old-age threshold); confirm eligibility under IGNWPS (widow 40–79), IGNDPS (severe disability 18–79), or NFBS.',
      detail_kn:
        'ವಯಸ್ಸು 60ಕ್ಕಿಂತ ಕಡಿಮೆ ಇರುವುದರಿಂದ ವಿಧವಾ ವೇತನ (40–79), ತೀವ್ರ ಅಂಗವಿಕಲ ವೇತನ (18–79) ಅಥವಾ ಕುಟುಂಬ ನೆರವು ಅರ್ಹತೆಯನ್ನು ದೃಢೀಕರಿಸಬೇಕು.',
    });
  }

  if (scheme.slug === 'pmjjby' || scheme.slug === 'pmsby') {
    missing.push({
      field: 'bank_consent',
      label_en: 'Active Savings Bank / Post Office Account & Auto-Debit Consent',
      label_kn: 'ಚಾಲ್ತಿಯಲ್ಲಿರುವ ಬ್ಯಾಂಕ್/ಅಂಚೆ ಖಾತೆ ಮತ್ತು ಆಟೋ-ಡೆಬಿಟ್ ಒಪ್ಪಿಗೆ',
      status: 'missing',
      detail_en: 'Confirm an active individual savings bank/post office account with Aadhaar KYC and annual auto-debit consent.',
      detail_kn: 'ಆಧಾರ್ ಕೆವೈಸಿ ಹೊಂದಿರುವ ಬ್ಯಾಂಕ್/ಅಂಚೆ ಉಳಿತಾಯ ಖಾತೆ ಮತ್ತು ವಾರ್ಷಿಕ ಆಟೋ-ಡೆಬಿಟ್ ಒಪ್ಪಿಗೆ ಅಗತ್ಯವಿದೆ.',
    });
  }

  // 5. Annual Income Limit check
  if (scheme.income_limit !== null) {
    if (profile.annual_income === undefined || profile.annual_income === null || Number.isNaN(profile.annual_income)) {
      missing.push({
        field: 'annual_income',
        label_en: 'Annual Household Income',
        label_kn: 'ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ',
        status: 'missing',
        detail_en: `Income limit up to ₹${scheme.income_limit.toLocaleString('en-IN')}/yr. Provide household income to check.`,
        detail_kn: `ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿ ₹${scheme.income_limit.toLocaleString('en-IN')} ಒಳಗಿರಬೇಕು.`,
      });
    } else if (profile.annual_income <= scheme.income_limit) {
      satisfied.push({
        field: 'annual_income',
        label_en: 'Annual Income Limit',
        label_kn: 'ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿ',
        status: 'satisfied',
        detail_en: `Reported income ₹${profile.annual_income.toLocaleString('en-IN')} is within ₹${scheme.income_limit.toLocaleString('en-IN')} ceiling.`,
        detail_kn: `ನಮೂದಿಸಿದ ಆದಾಯ ₹${profile.annual_income.toLocaleString('en-IN')} ಮಿತಿಯೊಳಗಿದೆ.`,
      });
    } else {
      not_satisfied.push({
        field: 'annual_income',
        label_en: 'Annual Income Limit',
        label_kn: 'ವಾರ್ಷಿಕ ಆದಾಯ ಮಿತಿ',
        status: 'not_satisfied',
        detail_en: `Reported income ₹${profile.annual_income.toLocaleString('en-IN')} exceeds ₹${scheme.income_limit.toLocaleString('en-IN')} threshold.`,
        detail_kn: `ನಮೂದಿಸಿದ ಆದಾಯವು ₹${scheme.income_limit.toLocaleString('en-IN')} ಮಿತಿಯನ್ನು ಮೀರಿದೆ.`,
      });
    }
  } else if (scheme.income_note_en) {
    notes.push({
      field: 'income_note',
      label_en: 'Additional Income / Exclusion Criteria',
      label_kn: 'ಹೆಚ್ಚುವರಿ ಆದಾಯ / ವಿನಾಯಿತಿ ನಿಯಮಗಳು',
      status: 'note',
      detail_en: scheme.income_note_en,
      detail_kn: scheme.income_note_kn || scheme.income_note_en,
    });
  }

  // Guard: never mark "potentially_eligible" if only 1 general criterion (e.g., state only) was checked
  if (not_satisfied.length === 0 && missing.length === 0 && satisfied.length < 2) {
    missing.push({
      field: 'scheme_specific_verification',
      label_en: 'Scheme-Specific Beneficiary Conditions',
      label_kn: 'ಯೋಜನೆ-ನಿರ್ದಿಷ್ಟ ಫಲಾನುಭವಿ ನಿಯಮಗಳು',
      status: 'missing',
      detail_en: `Only general criteria checked. Confirm specific scheme conditions: ${scheme.eligibility_summary_en}`,
      detail_kn: `ಸಾಮಾನ್ಯ ನಿಯಮ ಮಾತ್ರ ಪರಿಶೀಲಿಸಲಾಗಿದೆ. ಯೋಜನೆಯ ನಿರ್ದಿಷ್ಟ ಅರ್ಹತೆಯನ್ನು ದೃಢೀಕರಿಸಿ: ${scheme.eligibility_summary_kn || scheme.eligibility_summary_en}`,
    });
  }

  let overall_status: EligibilityEvaluation['overall_status'] = 'potentially_eligible';
  if (not_satisfied.length > 0) {
    overall_status = 'not_matched';
  } else if (missing.length > 0) {
    overall_status = 'needs_more_info';
  }

  const totalChecks = Math.max(satisfied.length + not_satisfied.length + missing.length, 1);
  const match_score = Math.round(
    ((satisfied.length * 1.0 + missing.length * 0.35 - not_satisfied.length * 0.5) / totalChecks) * 100,
  );

  const explanation_en =
    overall_status === 'potentially_eligible'
      ? `Potentially eligible: Your inputs satisfy the key structured criteria (${satisfied.length} checked). Final approval rests with the concerned government authority upon document verification.`
      : overall_status === 'needs_more_info'
        ? `Needs additional information: ${satisfied.length} condition(s) matched, but ${missing.length} required condition(s) must be confirmed before determining eligibility.`
        : `Not eligible based on known criteria: ${not_satisfied.length} requirement(s) did not match your current inputs.`;

  const explanation_kn =
    overall_status === 'potentially_eligible'
      ? `ಪ್ರಾಥಮಿಕವಾಗಿ ಅರ್ಹವಾಗಬಹುದು: ನೀವು ನೀಡಿದ ಮಾಹಿತಿಯ ಪ್ರಕಾರ ಪ್ರಮುಖ ನಿಯಮಗಳು (${satisfied.length}) ಹೊಂದಾಣಿಕೆಯಾಗಿವೆ. ಅಂತಿಮ ಅರ್ಹತೆಯನ್ನು ಸಂಬಂಧಪಟ್ಟ ಸರ್ಕಾರಿ ಇಲಾಖೆಯು ದಾಖಲೆ ಪರಿಶೀಲನೆಯ ನಂತರ ನಿರ್ಧರಿಸುತ್ತದೆ.`
      : overall_status === 'needs_more_info'
        ? `ಹೆಚ್ಚುವರಿ ಮಾಹಿತಿ ಅಗತ್ಯವಿದೆ: ${satisfied.length} ನಿಯಮ(ಗಳು) ಹೊಂದಾಣಿಕೆಯಾಗಿವೆ, ಆದರೆ ಅರ್ಹತೆ ನಿರ್ಧರಿಸಲು ಇನ್ನೂ ${missing.length} ಅಗತ್ಯ ಮಾಹಿತಿ(ಗಳನ್ನು) ದೃಢೀಕರಿಸಬೇಕು.`
        : `ತಿಳಿದಿರುವ ನಿಯಮಗಳ ಪ್ರಕಾರ ಅರ್ಹರಲ್ಲ: ನಿಮ್ಮ ಪ್ರಸ್ತುತ ವಿವರಗಳಿಗೆ ${not_satisfied.length} ಅಗತ್ಯ ನಿಯಮ(ಗಳು) ಹೊಂದಾಣಿಕೆಯಾಗುವುದಿಲ್ಲ.`;

  return {
    scheme,
    overall_status,
    match_score: Math.max(0, Math.min(100, match_score)),
    satisfied,
    not_satisfied,
    missing,
    notes,
    explanation_en,
    explanation_kn,
  };
}

export function evaluateAllSchemes(schemes: Scheme[], profile: CitizenProfile): EligibilityEvaluation[] {
  return schemes
    .map((scheme) => evaluateSchemeEligibility(scheme, profile))
    .sort((a, b) => {
      const rank = { potentially_eligible: 0, needs_more_info: 1, not_matched: 2 };
      const diff = rank[a.overall_status] - rank[b.overall_status];
      if (diff !== 0) return diff;
      return b.match_score - a.match_score;
    });
}
