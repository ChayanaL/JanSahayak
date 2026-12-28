import { createHash } from 'node:crypto';

export interface SchemeMonitorCandidate {
  sourceId: string;
  sourceName: string;
  title: string;
  url: string;
  summary: string;
  publishedAt: string;
  governmentLevel: 'Central';
  contentHash: string;
}

export interface SchemeMonitorResult {
  checkedAt: string;
  candidates: SchemeMonitorCandidate[];
  errors: string[];
}

// Official Press Information Bureau RSS feeds.
const OFFICIAL_SOURCES = [
  {
    id: 'pib-central',
    name: 'PIB – Central Government announcements',
    url: 'https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=1',
  },
  {
    id: 'pib-kannada',
    name: 'PIB – Kannada announcements',
    url: 'https://pib.gov.in/RssMain.aspx?ModId=6&Lang=8&Regid=20',
  },
];

const SCHEME_KEYWORDS = [
  'scheme',
  'yojana',
  'scholarship',
  'pension',
  'subsidy',
  'financial assistance',
  'beneficiary',
  'beneficiaries',
  'eligibility',
  'welfare',
  'social security',
  'ಯೋಜನೆ',
  'ಸಹಾಯಧನ',
  'ವಿದ್ಯಾರ್ಥಿವೇತನ',
];

function decodeXml(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code: string) =>
      String.fromCodePoint(Number(code)),
    )
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) =>
      String.fromCodePoint(parseInt(code, 16)),
    )
    .replace(/\s+/g, ' ')
    .trim();
}

function readTag(xml: string, tag: string): string {
  const match = xml.match(
    new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'),
  );

  return match ? decodeXml(match[1]) : '';
}

function isSchemeRelated(text: string): boolean {
  const normalized = text.toLowerCase();
  return SCHEME_KEYWORDS.some((keyword) =>
    normalized.includes(keyword.toLowerCase()),
  );
}

function createContentHash(title: string, url: string): string {
  return createHash('sha256')
    .update(`${title.trim().toLowerCase()}|${url.trim().toLowerCase()}`)
    .digest('hex');
}

async function checkSource(
  source: (typeof OFFICIAL_SOURCES)[number],
): Promise<SchemeMonitorCandidate[]> {
  const response = await fetch(source.url, {
    headers: {
      'User-Agent': 'Janasahayaka-SchemeMonitor/1.0',
      Accept: 'application/rss+xml, application/xml, text/xml',
    },
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const xml = await response.text();
  const items = xml.match(/<item(?:\s[^>]*)?>[\s\S]*?<\/item>/gi) ?? [];

  return items
    .map((item) => {
      const title = readTag(item, 'title');
      const url = readTag(item, 'link');
      const summary = readTag(item, 'description');
      const publishedAt = readTag(item, 'pubDate');

      if (!title || !url || !isSchemeRelated(`${title} ${summary}`)) {
        return null;
      }

      // Only accept links hosted on the official PIB domain.
      try {
        if (new URL(url).hostname !== 'www.pib.gov.in' &&
            new URL(url).hostname !== 'pib.gov.in') {
          return null;
        }
      } catch {
        return null;
      }

      return {
        sourceId: source.id,
        sourceName: source.name,
        title,
        url,
        summary: summary.slice(0, 1000),
        publishedAt,
        governmentLevel: 'Central' as const,
        contentHash: createContentHash(title, url),
      };
    })
    .filter(
      (candidate): candidate is SchemeMonitorCandidate =>
        candidate !== null,
    );
}

export async function checkOfficialSchemeSources(): Promise<SchemeMonitorResult> {
  const checkedAt = new Date().toISOString();
  const candidates: SchemeMonitorCandidate[] = [];
  const errors: string[] = [];

  for (const source of OFFICIAL_SOURCES) {
    try {
      const updates = await checkSource(source);
      candidates.push(...updates);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown error';

      errors.push(`${source.name}: ${message}`);
    }
  }

  // Avoid duplicate announcements appearing from multiple feeds.
  const uniqueCandidates = Array.from(
    new Map(
      candidates.map((candidate) => [
        candidate.contentHash,
        candidate,
      ]),
    ).values(),
  );

  return {
    checkedAt,
    candidates: uniqueCandidates,
    errors,
  };
}