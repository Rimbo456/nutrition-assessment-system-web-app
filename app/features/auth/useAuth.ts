// useAuth.ts
// Hook chứa logic đăng nhập (calls service, manages loading/error, stores token)
import { useState } from 'react';
import { loginApi } from './auth.service';
import type { Credentials, AuthResponse } from './auth.service';

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function login(creds: Credentials): Promise<AuthResponse> {
    setLoading(true);
    setError(null);
    try {
      const data = await loginApi(creds);
      // Lưu token (tùy bạn: localStorage, cookie, context, hoặc store)
      try {
        localStorage.setItem('token', data.token);
      } catch {}
      return data;
    } catch (err: any) {
      setError(err?.message ?? 'Đăng nhập thất bại');
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return { login, loading, error };
}
