
import { createHash } from 'node:crypto';

export interface SourceCheckResult {
  url: string;
  title: string;
  contentHash: string;
  checkedAt: string;
  changed: boolean;
  summary: string;
}

export async function checkOfficialSource(
  url: string,
  previousHash?: string,
): Promise<SourceCheckResult> {
  let parsedUrl: URL;

  try {
    parsedUrl = new URL(url);
  } catch {
    throw new Error('Invalid source URL.');
  }

  if (parsedUrl.protocol !== 'https:') {
    throw new Error('Only HTTPS official sources are allowed.');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Janasahayaka-SchemeMonitor/1.0',
        Accept: 'text/html,application/xhtml+xml',
      },
    });

    if (!response.ok) {
      throw new Error(`Source returned HTTP ${response.status}`);
    }

    const contentType = response.headers.get('content-type') || '';

    if (!contentType.includes('text/html') &&
        !contentType.includes('application/xhtml+xml')) {
      throw new Error('The source did not return an HTML page.');
    }

    const html = await response.text();

    const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]
      ?.replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim() || parsedUrl.hostname;

    const text = html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ')
      .trim();

    const contentHash = createHash('sha256')
      .update(text)
      .digest('hex');

    return {
      url,
      title,
      contentHash,
      checkedAt: new Date().toISOString(),
      changed: previousHash !== undefined &&
        previousHash !== contentHash,
      summary: text.slice(0, 1000),
    };
  } finally {
    clearTimeout(timeout);
  }
}
