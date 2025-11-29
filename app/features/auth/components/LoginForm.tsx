// LoginForm.tsx
// Pure UI component for login form placed under the auth feature.
import React, { useState } from 'react';
import Card from '../../../components/common/Card';
import Button from '../../../components/common/Button';
import { Mail, Lock } from 'lucide-react';

type Props = {
    onSubmit: (creds: { email: string; password: string }) => Promise<void> | void;
    loading?: boolean;
    error?: string | null;
};

const LoginForm: React.FC<Props> = ({ onSubmit, loading = false, error = null }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSubmit({ email, password });
    };

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-start pt-8 px-4">
            <header className="text-center mb-4">
                <h1 className="text-4xl md:text-5xl font-extrabold" style={{ color: 'var(--md-sys-color-primary)' }}>Welcome Back!</h1>
                <p className="text-gray-600 mt-2">Sign in to continue</p>
            </header>

            <Card className="max-w-lg w-full rounded-3xl p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Email input with icon */}
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                            {/* envelope icon */}
                            <Mail size={20} />
                        </span>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="Email"
                            className="w-full pl-12 pr-4 py-3 rounded-full border border-(--md-sys-color-outline) bg-(--md-sys-color-surface) text-(--md-sys-color-on-surface) focus:outline-none focus:ring-2 focus:ring-(--md-sys-color-primary)"
                            required
                        />
                    </div>

                    {/* Password input with icon */}
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                            {/* lock icon */}
                            <Lock size={20} />
                        </span>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="Password"
                            className="w-full pl-12 pr-4 py-3 rounded-full border border-(--md-sys-color-outline) bg-(--md-sys-color-surface) text-(--md-sys-color-on-surface) focus:outline-none focus:ring-2 focus:ring-(--md-sys-color-primary)"
                            required
                        />
                    </div>

                    <div className="flex justify-end">
                        <a className="text-sm text-(--md-sys-color-primary) hover:underline" href="#">Forgot Password?</a>
                    </div>

                    {error && <div className="text-red-600 text-sm">{error}</div>}

                    <div>
                        <Button type="submit" className="w-full rounded-full py-3" disabled={loading}>
                            {loading ? 'Đang đăng nhập...' : 'Sign In'}
                        </Button>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex-1 h-px bg-gray-200" />
                        <div className="text-sm text-gray-400">OR</div>
                        <div className="flex-1 h-px bg-gray-200" />
                    </div>

                    <div>
                        <button type="button" className="w-full py-3 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center gap-3">
                            <img src="/google-icon.svg" alt="google" className="w-5 h-5" />
                            <span>Continue with Google</span>
                        </button>
                    </div>
                </form>
            </Card>

            <div className="mt-6 text-center text-gray-700">
                Don&apos;t have an account? <a href="#" className="font-semibold text-(--md-sys-color-primary)">Sign Up</a>
            </div>
        </div>
    );
};

export default LoginForm;
