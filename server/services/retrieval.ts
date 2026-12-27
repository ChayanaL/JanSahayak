import type { Scheme } from '../../src/types/scheme.ts';

// Bilingual synonym and Kannada-to-English concept expansion for lightweight retrieval
const CONCEPT_EXPANSIONS: Array<{ triggers: string[]; boostTerms: string[] }> = [
  {
    triggers: ['farmer', 'farmers', 'agriculture', 'crop', 'kisan', 'raitha', 'krishi', 'land', 'kcc', 'credit card', 'solar', 'kusum', 'pump', 'ರೈತ', 'ರೈತರಿಗೆ', 'ಕೃಷಿ', 'ಬೆಳೆ', 'ಜಮೀನು', 'ವಿಮೆ', 'ಸಾಲ', 'ಸೌರ', 'ಕುಸುಮ್'],
    boostTerms: ['farmer', 'agriculture', 'pm-kisan', 'pmfby', 'raitha', 'crop', 'kisan', 'kcc', 'kusum', 'solar'],
  },
  {
    triggers: ['student', 'students', 'scholarship', 'education', 'college', 'school', 'study', 'meal', 'poshan', 'midday', 'mid day', 'nutrition', 'ವಿದ್ಯಾರ್ಥಿ', 'ವಿದ್ಯಾರ್ಥಿವೇತನ', 'ಶಿಕ್ಷಣ', 'ಕಾಲೇಜು', 'ಶಾಲೆ', 'ಪೋಷಣ್', 'ಊಟ'],
    boostTerms: ['student', 'scholarship', 'education', 'ssp', 'raitha vidya nidhi', 'poshan', 'school'],
  },
  {
    triggers: ['woman', 'women', 'girl', 'mother', 'lady', 'mahila', 'bus', 'travel', 'shg', 'self help', 'sanjeevini', 'nrlm', 'ಮಹಿಳೆ', 'ಮಹಿಳೆಯರಿಗೆ', 'ಹೆಣ್ಣು', 'ಗೃಹ ಲಕ್ಷ್ಮಿ', 'ಶಕ್ತಿ', 'ಬಸ್', 'ಸ್ವಸಹಾಯ', 'ಸಂಜೀವಿನಿ'],
    boostTerms: ['woman', 'women', 'gruha lakshmi', 'shakti', 'sukanya', 'girl_child', 'day-nrlm', 'shg', 'sanjeevini'],
  },
  {
    triggers: ['health', 'hospital', 'medical', 'doctor', 'treatment', 'arogya', 'ayushman', 'ಆರೋಗ್ಯ', 'ಆಸ್ಪತ್ರೆ', 'ಚಿಕಿತ್ಸೆ', 'ಆಯುಷ್ಮಾನ್'],
    boostTerms: ['healthcare', 'arogya', 'ayushman', 'hospital', 'pmjay'],
  },
  {
    triggers: ['insurance', 'life insurance', 'accident', 'pmjjby', 'pmsby', 'jansuraksha', 'bima', 'ವಿಮೆ', 'ಜೀವ ವಿಮೆ', 'ಅಪಘಾತ', 'ಸುರಕ್ಷಾ'],
    boostTerms: ['insurance', 'pmjjby', 'pmsby', 'pmfby', 'jansuraksha', 'bima'],
  },
  {
    triggers: ['house', 'home', 'housing', 'electricity', 'power', 'current', 'bill', 'pmay', 'awaas', 'basava', 'rgrhcl', 'ashraya', 'ಮನೆ', 'ವಸತಿ', 'ಬಸವ ವಸತಿ', 'ಆವಾಸ್', 'ವಿದ್ಯುತ್', 'ಕರೆಂಟ್', 'ಗೃಹ ಜ್ಯೋತಿ'],
    boostTerms: ['housing', 'gruha jyothi', 'pmay', 'pmay-gramin', 'basava vasati', 'ashraya', 'electricity'],
  },
  {
    triggers: ['water', 'tap', 'drinking', 'jal', 'jeevan', 'har ghar', 'ನೀರು', 'ನಲ್ಲಿ', 'ಕುಡಿಯುವ ನೀರು', 'ಜಲ ಜೀವನ್'],
    boostTerms: ['jal jeevan', 'drinking water', 'tap', 'jjm'],
  },
  {
    triggers: ['unemployed', 'job', 'employment', 'graduate', 'diploma', 'artisan', 'business', 'loan', 'mudra', 'mgnrega', 'nrega', 'job card', '100 days', 'pmegp', 'kvic', 'subsidy', 'ನಿರುದ್ಯೋಗ', 'ಉದ್ಯೋಗ', 'ಮನರೇಗಾ', 'ಕೂಲಿ', 'ಪದವಿ', 'ಯುವ ನಿಧಿ', 'ಸಾಲ', 'ವ್ಯಾಪಾರ', 'ಕುಶಲಕರ್ಮಿ'],
    boostTerms: ['employment', 'yuva nidhi', 'mudra', 'vishwakarma', 'mgnrega', 'pmegp', 'nrlm', 'unemployed', 'loan'],
  },
  {
    triggers: ['senior', 'elderly', 'old', 'pension', 'widow', 'disability', 'nsap', 'ration', 'rice', 'bpl', 'food', 'ಹಿರಿಯ', 'ವೃದ್ಧಾಪ್ಯ', 'ವಿಧವಾ', 'ಅಂಗವಿಕಲ', 'ಪಿಂಚಣಿ', 'ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ', 'ಅನ್ನ ಭಾಗ್ಯ', 'ಪಡಿತರ', 'ಅಕ್ಕಿ'],
    boostTerms: ['senior_citizen', 'sandhya suraksha', 'nsap', 'pension', 'widow', 'anna bhagya', 'bpl', 'ration'],
  },
];

export function tokenizeBilingual(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
}

export function expandQueryTerms(query: string): { rawTokens: string[]; expandedTerms: string[] } {
  const lower = query.toLowerCase();
  const rawTokens = tokenizeBilingual(query);
  const boosted = new Set<string>(rawTokens);

  for (const rule of CONCEPT_EXPANSIONS) {
    if (rule.triggers.some((trg) => lower.includes(trg) || rawTokens.includes(trg))) {
      for (const term of rule.boostTerms) {
        boosted.add(term);
      }
    }
  }

  return { rawTokens, expandedTerms: Array.from(boosted) };
}

function buildSchemeDocument(scheme: Scheme): string {
  return [
    scheme.slug,
    scheme.name_en,
    scheme.name_kn ?? '',
    scheme.description_en,
    scheme.description_kn ?? '',
    scheme.category,
    scheme.government_level,
    scheme.department_en,
    scheme.eligibility_summary_en,
    scheme.eligibility_summary_kn ?? '',
    scheme.benefits_en,
    scheme.benefits_kn ?? '',
    scheme.occupations.join(' '),
    scheme.target_groups.join(' '),
    scheme.required_documents_en.join(' '),
    scheme.keywords,
  ]
    .join(' ')
    .toLowerCase();
}

export interface RetrievalMatch {
  scheme: Scheme;
  score: number;
  matchedTerms: string[];
}

export function retrieveRelevantSchemes(
  schemes: Scheme[],
  query: string,
  limit = 5,
): RetrievalMatch[] {
  const { rawTokens, expandedTerms } = expandQueryTerms(query);
  if (expandedTerms.length === 0) return [];

  // Compute inverse document frequency across all schemes
  const docs = schemes.map((scheme) => ({
    scheme,
    text: buildSchemeDocument(scheme),
    titleText: `${scheme.name_en} ${scheme.name_kn ?? ''} ${scheme.slug} ${scheme.keywords}`.toLowerCase(),
  }));

  const df = new Map<string, number>();
  for (const term of expandedTerms) {
    let count = 0;
    for (const d of docs) {
      if (d.text.includes(term)) count++;
    }
    df.set(term, count);
  }

  const N = Math.max(docs.length, 1);
  const scored: RetrievalMatch[] = [];

  for (const d of docs) {
    let score = 0;
    const matchedTerms: string[] = [];

    for (const term of expandedTerms) {
      const termFreq = d.text.split(term).length - 1;
      if (termFreq <= 0) continue;

      const docFreq = df.get(term) ?? 1;
      const idf = Math.log(1 + (N - docFreq + 0.5) / (docFreq + 0.5));
      const isDirectQueryTerm = rawTokens.includes(term);
      const titleBoost = d.titleText.includes(term) ? 2.4 : 1.0;
      const directBoost = isDirectQueryTerm ? 1.5 : 0.85;

      score += Math.min(termFreq, 4) * idf * titleBoost * directBoost;
      matchedTerms.push(term);
    }

    if (score > 0.35 && matchedTerms.length > 0) {
      scored.push({
        scheme: d.scheme,
        score: Number(score.toFixed(3)),
        matchedTerms: Array.from(new Set(matchedTerms)),
      });
    }
  }

  return scored.sort((a, b) => b.score - a.score).slice(0, limit);
}

export function findRelatedSchemes(allSchemes: Scheme[], target: Scheme, limit = 3): Scheme[] {
  return allSchemes
    .filter((s) => s.id !== target.id)
    .map((s) => {
      let overlap = 0;
      if (s.category === target.category) overlap += 3;
      if (s.department_en === target.department_en) overlap += 2;
      for (const g of s.target_groups) {
        if (target.target_groups.includes(g)) overlap += 2;
      }
      if (s.government_level === target.government_level) overlap += 1;
      return { scheme: s, overlap };
    })
    .filter((item) => item.overlap >= 2)
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, limit)
    .map((item) => item.scheme);
}
