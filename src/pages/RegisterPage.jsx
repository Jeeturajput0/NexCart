import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Mail, User, Zap } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { roleLabels, useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', role: 'customer' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const update = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
    setErrors((prev) => ({ ...prev, [event.target.name]: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name || form.name.length < 2) nextErrors.name = 'Min 2 characters';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) nextErrors.email = 'Valid email required';
    if (!form.password || form.password.length < 6) nextErrors.password = 'Min 6 characters';
    if (form.password !== form.confirm) nextErrors.confirm = 'Passwords do not match';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await register({ name: form.name, email: form.email, password: form.password, role: form.role });
      navigate('/verify-otp', { state: { email: form.email } });
    } catch (error) {
      setErrors({ form: error.message || 'Registration failed' });
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = (name) => ({
    background: 'var(--bg-secondary)',
    borderColor: errors[name] ? '#ef4444' : 'var(--border-color)',
    color: 'var(--text-primary)',
  });

  const passwordStrength =
    form.password.length >= 10 ? 'strong' : form.password.length >= 6 ? 'medium' : 'weak';
  const strengthColor = { strong: '#10b981', medium: '#f59e0b', weak: '#ef4444' };
  const strengthWidth = { strong: '100%', medium: '60%', weak: '30%' };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10" style={{ background: 'var(--bg-secondary)' }}>
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl p-8"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-xl)' }}
        >
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}>
                <Zap size={18} color="white" />
              </div>
              <span className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>
                ek<span style={{ color: '#0ea5e9' }}>Shop</span>
              </span>
            </Link>
            <h1 className="text-2xl font-black mb-1" style={{ color: 'var(--text-primary)' }}>
              Create account
            </h1>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Join thousands of happy shoppers
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {errors.form && <p className="text-sm text-red-500">{errors.form}</p>}
            <div>
              <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2" size={16} style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={update}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-sky-500/30 transition-all"
                  style={inputStyle('name')}
                />
              </div>
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2" size={16} style={{ color: 'var(--text-muted)' }} />
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={update}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-sky-500/30 transition-all"
                  style={inputStyle('email')}
                />
              </div>
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2" size={16} style={{ color: 'var(--text-muted)' }} />
                <input
                  type={showPw ? 'text' : 'password'}
                  name="password"
                  placeholder="Create a password"
                  value={form.password}
                  onChange={update}
                  className="w-full pl-11 pr-11 py-3.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-sky-500/30 transition-all"
                  style={inputStyle('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((current) => !current)}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {form.password && (
                <div className="mt-2">
                  <div className="h-1 rounded-full overflow-hidden" style={{ background: 'var(--border-color)' }}>
                    <motion.div
                      animate={{ width: strengthWidth[passwordStrength] }}
                      className="h-full rounded-full transition-all"
                      style={{ background: strengthColor[passwordStrength] }}
                    />
                  </div>
                  <p className="text-xs mt-1 capitalize" style={{ color: strengthColor[passwordStrength] }}>
                    {passwordStrength} password
                  </p>
                </div>
              )}
              {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                Account Type
              </label>
              <select
                name="role"
                value={form.role}
                onChange={update}
                className="w-full rounded-xl border px-4 py-3.5 text-sm outline-none transition-all focus:ring-2 focus:ring-sky-500/30"
                style={{
                  background: 'var(--bg-secondary)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)',
                }}
              >
                {Object.entries(roleLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2" size={16} style={{ color: 'var(--text-muted)' }} />
                <input
                  type="password"
                  name="confirm"
                  placeholder="Confirm your password"
                  value={form.confirm}
                  onChange={update}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-sky-500/30 transition-all"
                  style={inputStyle('confirm')}
                />
              </div>
              {errors.confirm && <p className="text-xs text-red-500 mt-1">{errors.confirm}</p>}
            </div>

            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              By signing up, you agree to our <a href="#" className="text-sky-500 hover:underline">Terms</a> and{' '}
              <a href="#" className="text-sky-500 hover:underline">Privacy Policy</a>
            </p>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-3.5 rounded-xl font-bold text-white text-sm disabled:opacity-70 flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, #8b5cf6, #0ea5e9)' }}
            >
              {loading && (
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
              )}
              {loading ? 'Creating Account...' : 'Create Account'}
            </motion.button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: 'var(--text-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" className="font-semibold hover:underline" style={{ color: '#0ea5e9' }}>
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;
