// register.tsx
import React from 'react';
import { useNavigate } from 'react-router';
import RegisterForm from '../../features/auth/components/RegisterForm';

// A minimal registration service (stub) — replace with real API call
async function registerApi(data: { name: string; email: string; password: string }) {
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

const RegisterRoute: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = async (data: { name: string; email: string; password: string }) => {
    try {
      await registerApi(data);
      // after register, navigate to login or auto-login
      navigate('/auth/login');
    } catch (err) {
      // For now we let RegisterForm show errors via thrown Error. Could be improved.
      alert((err as any)?.message ?? 'Registration failed');
    }
  };

  return <RegisterForm onSubmit={handleSubmit} />;
};

export default RegisterRoute;
