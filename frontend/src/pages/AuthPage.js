import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit() {
    setErr(''); setLoading(true);
    try {
      if (mode === 'register') await register(form.name, form.email, form.password);
      else await login(form.email, form.password);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-wrap">
      {/* Left hero panel */}
      <div className="auth-hero">
        <div className="hero-logo">✓ taskr</div>
        <div className="hero-tagline">Your tasks, organised and under control.</div>
        <div className="hero-features">
          <div className="hero-feature">
            <div className="hero-feature-icon">🔐</div>
            <div className="hero-feature-text">Secure account with JWT authentication</div>
          </div>
          <div className="hero-feature">
            <div className="hero-feature-icon">📋</div>
            <div className="hero-feature-text">Create, edit and track tasks with priorities</div>
          </div>
          <div className="hero-feature">
            <div className="hero-feature-icon">🔍</div>
            <div className="hero-feature-text">Filter by status, priority and keyword search</div>
          </div>
          <div className="hero-feature">
            <div className="hero-feature-icon">📊</div>
            <div className="hero-feature-text">Live stats — completion rate and overdue tracking</div>
          </div>
          <div className="hero-feature">
            <div className="hero-feature-icon">☁️</div>
            <div className="hero-feature-text">All data saved to your MongoDB account</div>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-form-wrap">
        <div className="auth-form-inner">
          <div className="auth-title">
            {mode === 'login' ? 'Welcome back 👋' : 'Create account 🚀'}
          </div>
          <div className="auth-sub">
            {mode === 'login'
              ? 'Sign in to your Taskr account to continue.'
              : 'Set up your account in seconds.'}
          </div>

          {err && <div className="err-box">⚠ {err}</div>}

          {mode === 'register' && (
            <div className="field">
              <label>Full name</label>
              <input value={form.name} onChange={set('name')} placeholder="e.g. Alex Murphy" onKeyDown={(e) => e.key === 'Enter' && submit()} autoFocus />
            </div>
          )}

          <div className="field">
            <label>Email address</label>
            <input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" onKeyDown={(e) => e.key === 'Enter' && submit()} autoFocus={mode === 'login'} />
          </div>

          <div className="field">
            <label>Password</label>
            <input type="password" value={form.password} onChange={set('password')} placeholder={mode === 'register' ? 'Min. 6 characters' : '••••••••'} onKeyDown={(e) => e.key === 'Enter' && submit()} />
          </div>

          <button className="btn-primary" onClick={submit} disabled={loading}>
            {loading ? '⏳ Please wait…' : mode === 'login' ? '→ Sign in' : '→ Create account'}
          </button>

          <div className="divider">
            <div className="divider-line" />
            <div className="divider-text">or</div>
            <div className="divider-line" />
          </div>

          <div className="auth-toggle">
            {mode === 'login' ? (
              <>Don't have an account? <span onClick={() => { setMode('register'); setErr(''); }}>Register here</span></>
            ) : (
              <>Already have an account? <span onClick={() => { setMode('login'); setErr(''); }}>Sign in</span></>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
