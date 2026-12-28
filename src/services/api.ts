import type {
  AssistantResponse,
  CitizenProfile,
  CloudSttResponse,
  CloudTtsResponse,
  EligibilityEvaluation,
  KnowledgeGraphData,
  Language,
  MonitorCheckResultItem,
  MonitorSource,
  MonitorUpdateCandidate,
  Scheme,
  SchemeInput,
  SchemeRecommendation,
  ServerSpeechCapabilities,
} from '../types/scheme.ts';

async function requestJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
  });
  const data = (await res.json().catch(() => ({}))) as { error?: string } & T;
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export async function fetchSchemes(filters?: {
  search?: string;
  category?: string;
  level?: string;
  verification_status?: string;
}): Promise<Scheme[]> {
  const params = new URLSearchParams();
  if (filters?.search) params.set('search', filters.search);
  if (filters?.category && filters.category !== 'All') params.set('category', filters.category);
  if (filters?.level && filters.level !== 'All') params.set('level', filters.level);
  if (filters?.verification_status && filters.verification_status !== 'All') {
    params.set('verification_status', filters.verification_status);
  }
  const qs = params.toString();
  const data = await requestJson<{ schemes: Scheme[] }>(`/api/schemes${qs ? `?${qs}` : ''}`);
  return data.schemes;
}

export async function fetchSchemeDetail(idOrSlug: number | string): Promise<{ scheme: Scheme; related: Scheme[] }> {
  return requestJson<{ scheme: Scheme; related: Scheme[] }>(`/api/schemes/${idOrSlug}`);
}

export async function queryAssistant(params: {
  query: string;
  language: Language;
  profile?: CitizenProfile;
  use_ai?: boolean;
}): Promise<AssistantResponse> {
  return requestJson<AssistantResponse>('/api/assistant/query', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function checkEligibility(
  profile: CitizenProfile,
  schemeId?: number,
): Promise<EligibilityEvaluation[]> {
  const data = await requestJson<{ evaluations: EligibilityEvaluation[] }>('/api/eligibility/check', {
    method: 'POST',
    body: JSON.stringify({ profile, scheme_id: schemeId }),
  });
  return data.evaluations;
}

export async function fetchRecommendations(profile: CitizenProfile): Promise<SchemeRecommendation[]> {
  const data = await requestJson<{ recommendations: SchemeRecommendation[] }>('/api/recommendations', {
    method: 'POST',
    body: JSON.stringify({ profile, limit: 3 }),
  });
  return data.recommendations;
}

export async function fetchKnowledgeGraph(): Promise<KnowledgeGraphData> {
  return requestJson<KnowledgeGraphData>('/api/knowledge-graph');
}

export async function fetchAdminAuthStatus(): Promise<{
  configured: boolean;
  needs_bootstrap: boolean;
  env_override: boolean;
}> {
  return requestJson('/api/admin/auth-status');
}

export async function bootstrapAdmin(password: string): Promise<{ token: string; username: string }> {
  return requestJson('/api/admin/bootstrap', {
    method: 'POST',
    body: JSON.stringify({ password }),
  });
}

export async function loginAdmin(password: string): Promise<{ token: string; username: string }> {
  return requestJson('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ password }),
  });
}

export async function logoutAdmin(token: string): Promise<void> {
  await requestJson('/api/admin/logout', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createAdminScheme(token: string, input: SchemeInput): Promise<Scheme> {
  const data = await requestJson<{ scheme: Scheme }>('/api/admin/schemes', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(input),
  });
  return data.scheme;
}

export async function updateAdminScheme(
  token: string,
  id: number,
  input: Partial<SchemeInput>,
): Promise<Scheme> {
  const data = await requestJson<{ scheme: Scheme }>(`/api/admin/schemes/${id}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(input),
  });
  return data.scheme;
}

export async function deleteAdminScheme(token: string, id: number): Promise<void> {
  await requestJson(`/api/admin/schemes/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function importSchemesCsv(
  token: string,
  csvText: string,
): Promise<{ imported_count: number; skipped_count: number; errors: Array<{ row: number; message: string }> }> {
  return requestJson('/api/admin/import-csv', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ csv_text: csvText }),
  });
}

export async function fetchVoiceCapabilities(): Promise<ServerSpeechCapabilities> {
  return requestJson<ServerSpeechCapabilities>('/api/voice/capabilities');
}

export async function requestCloudTts(params: {
  text: string;
  language: Language;
}): Promise<CloudTtsResponse> {
  return requestJson<CloudTtsResponse>('/api/voice/tts', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function requestCloudStt(params: {
  audioBase64: string;
  mimeType: string;
  language: Language;
}): Promise<CloudSttResponse> {
  return requestJson<CloudSttResponse>('/api/voice/stt', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}
export async function fetchMonitorSources(token: string): Promise<{ sources: MonitorSource[] }> {
  const response = await fetch('/api/admin/monitor/sources', {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = (await response.json().catch(() => ({}))) as {
    error?: string;
    sources?: MonitorSource[];
  };
  if (!response.ok) throw new Error(data.error || 'Failed to fetch monitor sources');
  return { sources: data.sources ?? [] };
}

export async function registerMonitorSource(
  token: string,
  input: { source_name: string; source_url: string },
): Promise<{ ok: boolean }> {
  const response = await fetch('/api/admin/monitor/sources', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });
  const data = (await response.json().catch(() => ({}))) as {
    error?: string;
    ok?: boolean;
  };
  if (!response.ok) throw new Error(data.error || 'Failed to register official source');
  return { ok: Boolean(data.ok) };
}

export async function checkMonitorSources(
  token: string,
): Promise<{ results: MonitorCheckResultItem[] }> {
  const response = await fetch('/api/admin/monitor/check', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = (await response.json().catch(() => ({}))) as {
    error?: string;
    results?: MonitorCheckResultItem[];
  };
  if (!response.ok) throw new Error(data.error || 'Failed to check official sources');
  return { results: data.results ?? [] };
}

export async function fetchMonitorUpdates(
  token: string,
): Promise<{ updates: MonitorUpdateCandidate[] }> {
  const response = await fetch('/api/admin/monitor/updates', {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = (await response.json().catch(() => ({}))) as {
    error?: string;
    updates?: MonitorUpdateCandidate[];
  };
  if (!response.ok) throw new Error(data.error || 'Failed to fetch monitor updates');
  return { updates: data.updates ?? [] };
}

export async function reviewMonitorUpdate(
  token: string,
  id: number,
  status: 'reviewed' | 'dismissed',
): Promise<{ ok: boolean }> {
  const response = await fetch(`/api/admin/monitor/updates/${id}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  });
  const data = (await response.json().catch(() => ({}))) as {
    error?: string;
    ok?: boolean;
  };
  if (!response.ok) throw new Error(data.error || 'Failed to update review status');
  return { ok: Boolean(data.ok) };
}


