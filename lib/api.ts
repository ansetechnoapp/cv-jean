const API_URL = process.env.ZODBACK_API_URL || process.env.NEXT_PUBLIC_ZODBACK_API_URL || 'https://api.zoddev.site';
const API_TOKEN = process.env.ZODBACK_API_TOKEN || process.env.NEXT_PUBLIC_ZODBACK_API_TOKEN || '';

interface FetchOptions {
  method?: string;
  body?: unknown;
  revalidate?: number;
}

async function apiFetch<T>(path: string, options: FetchOptions = {}): Promise<T> {
  const { method = 'GET', body, revalidate = 60 } = options;

  const headers: Record<string, string> = {
    'x-api-key': API_TOKEN,
    'x-project-id': '5',
  };

  if (body) {
    headers['Content-Type'] = 'application/json';
  }

  const res = await fetch(`${API_URL}/api/cv/v1${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    next: method === 'GET' ? { revalidate } : undefined,
  } as RequestInit);

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

// --- Types ---

export interface CvSection {
  id: number;
  type: string;
  sortOrder: number;
  [key: string]: unknown;
}

export interface Cv {
  id: number;
  title: string;
  slug: string;
  status: string;
  personalInfo?: {
    fullName?: string;
    email?: string;
    phone?: string;
    location?: string;
    summary?: string;
    photoUrl?: string;
    linkedin?: string;
    github?: string;
    website?: string;
  };
  publicToken?: string;
  templateCode?: string;
  sections?: CvSection[];
  createdAt?: string;
  updatedAt?: string;
}

// --- API Functions ---

export async function getCvs(): Promise<Cv[]> {
  const data = await apiFetch<Cv[] | { data: Cv[] }>('/');
  return Array.isArray(data) ? data : data.data ?? [];
}

export async function getCvById(id: number): Promise<Cv> {
  return apiFetch<Cv>(`/${id}`);
}

export async function createCv(dto: { title: string; templateCode?: string; personalInfo?: Cv['personalInfo'] }): Promise<Cv> {
  return apiFetch<Cv>('/', { method: 'POST', body: dto });
}

export async function updateCv(id: number, dto: Partial<Cv>): Promise<Cv> {
  return apiFetch<Cv>(`/${id}`, { method: 'PATCH', body: dto });
}

export async function deleteCv(id: number): Promise<void> {
  await apiFetch(`/${id}`, { method: 'DELETE' });
}

export async function publishCv(id: number, isPublic: boolean): Promise<Cv> {
  return apiFetch<Cv>(`/${id}/publish`, { method: 'PATCH', body: { isPublic } });
}

export async function duplicateCv(id: number): Promise<Cv> {
  return apiFetch<Cv>(`/${id}/duplicate`, { method: 'POST' });
}

export async function getCvSections(cvId: number): Promise<CvSection[]> {
  const data = await apiFetch<CvSection[] | { data: CvSection[] }>(`/${cvId}/sections`);
  return Array.isArray(data) ? data : data.data ?? [];
}

export async function addCvSection(cvId: number, section: Partial<CvSection>): Promise<CvSection> {
  return apiFetch<CvSection>(`/${cvId}/sections`, { method: 'POST', body: section });
}

export async function updateCvSection(cvId: number, sectionId: number, data: Partial<CvSection>): Promise<CvSection> {
  return apiFetch<CvSection>(`/${cvId}/sections/${sectionId}`, { method: 'PATCH', body: data });
}

export async function deleteCvSection(cvId: number, sectionId: number): Promise<void> {
  await apiFetch(`/${cvId}/sections/${sectionId}`, { method: 'DELETE' });
}
