import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Mail, Zap } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { roleLabels, useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '', role: 'customer' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const update = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
    setErrors((prev) => ({ ...prev, [event.target.name]: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) nextErrors.email = 'Valid email required';
    if (!form.password || form.password.length < 6) nextErrors.password = 'Min 6 characters';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const user = await login({ email: form.email, password: form.password });
      navigate(`/dashboard/${user.role}`);
    } catch (error) {
      if (error.requiresOtpVerification) navigate('/verify-otp', { state: { email: error.email || form.email } });
      else setErrors({ form: error.message || 'Login failed' });
    } finally {
      setLoading(false);
    }
  };

  const Field = ({ icon: Icon, label, name, type, placeholder }) => (
    <div>
      <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
        {label}
      </label>
      <div className="relative">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2" size={16} style={{ color: 'var(--text-muted)' }} />
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={form[name]}
          onChange={update}
          className="w-full pl-11 pr-4 py-3.5 rounded-xl border text-sm outline-none transition-all focus:ring-2 focus:ring-sky-500/30"
          style={{
            background: 'var(--bg-secondary)',
            borderColor: errors[name] ? '#ef4444' : 'var(--border-color)',
            color: 'var(--text-primary)',
          }}
        />
        {name === 'password' && (
          <button
            type="button"
            onClick={() => setShowPw((current) => !current)}
            className="absolute right-4 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--text-muted)' }}
          >
            {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
      {errors[name] && <p className="text-xs text-red-500 mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'var(--bg-secondary)' }}>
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
              Welcome back
            </h1>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Sign in to your account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {errors.form && <p className="text-sm text-red-500">{errors.form}</p>}
            <Field icon={Mail} label="Email" name="email" type="email" placeholder="john@example.com" />
            <Field
              icon={Lock}
              label="Password"
              name="password"
              type={showPw ? 'text' : 'password'}
              placeholder="Enter your password"
            />

            <div>
              <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                Role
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

            <div className="flex justify-end">
              <a href="#" className="text-xs hover:underline" style={{ color: '#0ea5e9' }}>
                Forgot password?
              </a>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-3.5 rounded-xl font-bold text-white text-sm mt-2 disabled:opacity-70 flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)' }}
            >
              {loading ? (
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
              ) : null}
              {loading ? 'Signing in...' : 'Sign In'}
            </motion.button>

            <div className="relative text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t" style={{ borderColor: 'var(--border-color)' }} />
              </div>
              <span className="relative px-4 text-xs" style={{ background: 'var(--bg-card)', color: 'var(--text-muted)' }}>
                or continue with
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {['Google', 'Apple'].map((social) => (
                <button
                  key={social}
                  type="button"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition-colors hover:bg-gray-50 dark:hover:bg-gray-800"
                  style={{
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-secondary)',
                    background: 'var(--bg-secondary)',
                  }}
                >
                  {social}
                </button>
              ))}
            </div>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: 'var(--text-muted)' }}>
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-semibold hover:underline" style={{ color: '#0ea5e9' }}>
              Sign up free
            </Link>
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-xs mt-4"
          style={{ color: 'var(--text-muted)' }}
        >
          Demo: sign in as `Admin`, `Vendor`, or `Customer` with any valid email and 6+ character password
        </motion.p>
      </div>
    </div>
  );
};

export default LoginPage;
