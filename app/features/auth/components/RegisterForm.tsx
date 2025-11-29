// RegisterForm.tsx
// Simple registration form for web (feature-local component)
import React, { useState } from 'react';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';

type Props = {
  onSubmit: (data: { name: string; email: string; password: string }) => Promise<void> | void;
  loading?: boolean;
  error?: string | null;
};

const RegisterForm: React.FC<Props> = ({ onSubmit, loading = false, error = null }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({ name, email, password });
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-start pt-16 px-4">
      <header className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold" style={{ color: 'var(--md-sys-color-primary)' }}>Create an account</h1>
        <p className="text-gray-600 mt-2">Sign up to get started</p>
      </header>

      <Card className="max-w-lg w-full rounded-3xl p-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full name</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" className="w-full px-4 py-2 rounded-lg border border-(--md-sys-color-outline) bg-(--md-sys-color-surface) text-(--md-sys-color-on-surface) focus:outline-none focus:ring-2 focus:ring-(--md-sys-color-primary)" required />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="you@example.com" className="w-full px-4 py-2 rounded-lg border border-(--md-sys-color-outline) bg-(--md-sys-color-surface) text-(--md-sys-color-on-surface) focus:outline-none focus:ring-2 focus:ring-(--md-sys-color-primary)" required />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Choose a password" className="w-full px-4 py-2 rounded-lg border border-(--md-sys-color-outline) bg-(--md-sys-color-surface) text-(--md-sys-color-on-surface) focus:outline-none focus:ring-2 focus:ring-(--md-sys-color-primary)" required />
          </div>

          {error && <div className="text-red-600 text-sm">{error}</div>}

          <div>
            <Button type="submit" className="w-full py-2 rounded-lg" disabled={loading}>{loading ? 'Creating...' : 'Create account'}</Button>
          </div>
        </form>
      </Card>

      <div className="mt-6 text-center text-gray-700">Already have an account? <a href="/auth/login" className="font-semibold text-(--md-sys-color-primary)">Sign in</a></div>
    </div>
  );
};

export default RegisterForm;
