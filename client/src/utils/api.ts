import { PookalamEntry } from '../types';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch('/api' + path, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  let body: any = null;
  try {
    body = await res.json();
  } catch {
    // no JSON body — fine for some responses
  }
  if (!res.ok) {
    throw new Error((body && body.error) || `Request failed (${res.status})`);
  }
  return body as T;
}

export const api = {
  getPookalams: () => request<PookalamEntry[]>('/pookalams'),

  // Replaces the entire list — mirrors how the AdminModal already recomputes
  // the full array client-side before saving.
  savePookalams: (pookalams: PookalamEntry[]) =>
    request<PookalamEntry[]>('/pookalams', { method: 'PUT', body: JSON.stringify(pookalams) }),

  resetToDefaults: () => request<PookalamEntry[]>('/pookalams/reset', { method: 'POST' }),

  like: (id: string) => request<PookalamEntry[]>(`/pookalams/${id}/like`, { method: 'POST' }),

  view: (id: string) => request<{ views: number }>(`/pookalams/${id}/view`, { method: 'POST' }),

  checkAdminAuth: () => request<{ isAdmin: boolean }>('/auth/me').then(r => r.isAdmin),

  login: (passcode: string) => request<{ ok: true }>('/auth/login', { method: 'POST', body: JSON.stringify({ passcode }) }),

  logout: () => request<{ ok: true }>('/auth/logout', { method: 'POST' }),

  changePasscode: (currentPasscode: string, newPasscode: string) =>
    request<{ ok: true }>('/auth/passcode', { method: 'PUT', body: JSON.stringify({ currentPasscode, newPasscode }) }),
};
