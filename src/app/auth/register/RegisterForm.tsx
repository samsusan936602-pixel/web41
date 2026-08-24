'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    setLoading(true);
    // API endpoint: POST /api/auth/register
    setTimeout(() => {
      setLoading(false);
      router.push('/');
    }, 800);
  };

  const update = (key: string, value: string) => setForm((prev) => ({ ...prev, [key]: value }));
  const inputClass = "w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-white focus:outline-none focus:border-[var(--color-primary)] transition-colors";

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <h1 className="text-3xl font-bold text-center mb-2">Create Account</h1>
      <p className="text-center text-[var(--color-text-secondary)] mb-8">Join the Sövla community</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1.5">Full Name</label>
          <input type="text" required value={form.name} onChange={(e) => update('name', e.target.value)} className={inputClass} placeholder="John Doe" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Email</label>
          <input type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} className={inputClass} placeholder="you@example.com" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Password</label>
          <input type="password" required value={form.password} onChange={(e) => update('password', e.target.value)} className={inputClass} placeholder="At least 8 characters" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Confirm Password</label>
          <input type="password" required value={form.confirm} onChange={(e) => update('confirm', e.target.value)} className={inputClass} placeholder="Re-enter password" />
        </div>
        {error && <p className="text-sm text-[var(--color-error)]">{error}</p>}
        <button type="submit" disabled={loading} className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl transition-colors">
          {loading ? 'Creating account...' : 'Create Account'}
        </button>
      </form>

      <p className="text-center text-sm text-[var(--color-text-secondary)] mt-6">
        Already have an account?{' '}
        <Link href="/auth/login" className="text-[var(--color-accent)] hover:underline font-medium">Sign in</Link>
      </p>
    </div>
  );
}
