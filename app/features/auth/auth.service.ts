// auth.service.ts
// API calls for authentication (kept minimal - adapt to your backend)
export type Credentials = { email: string; password: string };
export type AuthResponse = { token: string; user: { id: string; name: string; email?: string } };

export async function loginApi(creds: Credentials): Promise<AuthResponse> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(creds),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Login failed');
  }

  return res.json();
}
