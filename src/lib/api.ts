export type Plan = 'free' | 'premium';

export interface User {
  id: number;
  email: string;
  name: string;
  plan: Plan;
  premium_until: string | null;
}

export interface Student {
  id: number;
  name: string;
  class_name: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

async function request<T>(url: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(init.headers || {}) },
    ...init,
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : {};
  if (!res.ok) {
    const err = new Error(data.error || `Erro ${res.status}`) as Error & { code?: string; status?: number };
    err.code = data.code;
    err.status = res.status;
    throw err;
  }
  return data as T;
}

export const api = {
  me: () => request<{ user: User | null }>('/api/auth/me'),
  signup: (body: { email: string; password: string; name: string }) =>
    request<{ user: User }>('/api/auth/signup', { method: 'POST', body: JSON.stringify(body) }),
  login: (body: { email: string; password: string }) =>
    request<{ user: User }>('/api/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  logout: () => request<{ ok: boolean }>('/api/auth/logout', { method: 'POST' }),

  listStudents: () => request<{ students: Student[] }>('/api/students'),
  createStudent: (body: { name: string; class_name?: string; notes?: string }) =>
    request<{ student: Student }>('/api/students', { method: 'POST', body: JSON.stringify(body) }),
  updateStudent: (id: number, body: { name: string; class_name?: string; notes?: string }) =>
    request<{ student: Student }>(`/api/students/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteStudent: (id: number) =>
    request<{ ok: boolean }>(`/api/students/${id}`, { method: 'DELETE' }),

  createCheckout: () =>
    request<{ init_point: string; sandbox?: boolean; message?: string; subscription_id?: string }>(
      '/api/payments/checkout',
      { method: 'POST' }
    ),
  devActivate: () =>
    request<{ ok: boolean; premium_until: string }>('/api/payments/dev/activate', { method: 'POST' }),
};
