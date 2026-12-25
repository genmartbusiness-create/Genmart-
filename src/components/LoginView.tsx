import { useState, FormEvent } from 'react';
import { AppRoute } from '../types/genmart';
import { isValidEmail } from '../lib/genmartService';
import { supabase } from '../lib/supabase';

export function LoginView({ onNavigate }: { onNavigate: (route: AppRoute) => void }) {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const address = email.trim().toLowerCase();
    if (!isValidEmail(address)) return setError('Enter a valid email address.');
    setLoading(true);
    const { error: err } = sent
      ? await supabase.auth.verifyOtp({ email: address, token: code, type: 'email' })
      : await supabase.auth.signInWithOtp({ email: address });
    setLoading(false);
    if (err) return setError(err.message);
    setSent(true);
  };

  const input = 'w-full h-12 px-4 rounded-xl bg-[#F8F7FC] border border-[#E6E3F1] text-sm';

  return (
    <div className="max-w-md mx-auto px-4 py-10 animate-fade-up">
      <form onSubmit={submit} noValidate className="bg-white rounded-3xl p-6 border border-[#E6E3F1] space-y-4">
        <h1 className="text-2xl font-bold text-[#252238]">Login or sign up</h1>
        <p className="text-sm text-[#77748A]">
          {sent ? `Enter the code emailed to ${email}.` : 'We will email you a one-time code.'}
        </p>
        {sent ? (
          <input className={input} inputMode="numeric" autoComplete="one-time-code" aria-label="Code"
            value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 8))} />
        ) : (
          <input className={input} type="email" autoComplete="email" aria-label="Email"
            placeholder="you@business.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        )}
        {error && <p role="alert" className="text-xs text-[#B8413A]">{error}</p>}
        <button disabled={loading} className="w-full h-12 rounded-xl bg-[#4B2E83] text-white text-sm font-semibold">
          {loading ? 'Please wait…' : sent ? 'Verify' : 'Send code'}
        </button>
        <button type="button" className="text-sm text-[#4B2E83]"
          onClick={() => (sent ? (setSent(false), setCode('')) : onNavigate('home'))}>
          {sent ? 'Change email or resend' : 'Back to home'}
        </button>
      </form>
    </div>
  );
}
