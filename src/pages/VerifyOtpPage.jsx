import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const VerifyOtpPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState(state?.email || '');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const verify = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/auth/verify-otp`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, otp }) });
      const data = await response.json();
      if (!response.ok) throw data;
      toast.success('Email verified. Please sign in.');
      navigate('/login');
    } catch (error) { toast.error(error.message || 'OTP verification failed'); } finally { setLoading(false); }
  };

  const resend = async () => {
    try {
      const response = await fetch(`${API_URL}/auth/resend-otp`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
      const data = await response.json();
      if (!response.ok) throw data;
      toast.success('New OTP sent to your email.');
    } catch (error) { toast.error(error.message || 'Could not resend OTP'); }
  };

  return <main className="min-h-screen flex items-center justify-center px-4" style={{ background: 'var(--bg-secondary)' }}><form onSubmit={verify} className="w-full max-w-md rounded-3xl p-8 space-y-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}><h1 className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>Verify your email</h1><p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter the 6-digit OTP sent to your email.</p><input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" className="w-full rounded-xl border p-3" /><input required inputMode="numeric" pattern="[0-9]{6}" maxLength="6" value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, ''))} placeholder="6-digit OTP" className="w-full rounded-xl border p-3" /><button disabled={loading} className="w-full rounded-xl py-3 font-bold text-white disabled:opacity-60" style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>{loading ? 'Verifying...' : 'Verify OTP'}</button><button type="button" onClick={resend} className="w-full text-sm text-sky-500">Resend OTP</button><Link to="/login" className="block text-center text-sm text-sky-500">Back to sign in</Link></form></main>;
};

export default VerifyOtpPage;
