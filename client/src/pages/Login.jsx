import { useState } from 'react';
import { api, saveSession } from '../api.js';

const strengthOf = (v) => {
  const n = (v.length >= 8) + /[A-Z]/.test(v) + /\d/.test(v) + /[^A-Za-z0-9]/.test(v);
  return !v ? null : n <= 1 ? ['Weak', '#c0392b'] : n <= 2 ? ['Okay', '#d68910'] : ['Strong', '#247344'];
};

export default function Login() {
  const [mode, setMode] = useState('login');
  const [f, setF] = useState({ name: '', email: localStorage.getItem('fsm-last-email') || '', password: '' });
  const [err, setErr] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [opening, setOpening] = useState(null);
  const [errs, setErrs] = useState({});

  async function submit(e) {
    e.preventDefault();
    setErr('');
    const v = {};
    if (mode === 'register' && !f.name.trim()) v.name = 'Please enter your name';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) v.email = 'Enter a valid email address';
    if (!f.password || (mode === 'register' && f.password.length < 8)) v.password = mode === 'login' ? 'Enter your password' : 'Use at least 8 characters';
    setErrs(v);
    if (Object.keys(v).length) return;
    setLoading(true);
    try {
      const { data } = await api.post('/auth/' + mode, f);
      saveSession(data);
      localStorage.setItem('fsm-last-email', f.email);
      setOpening(data.user?.name || '');
      setTimeout(() => window.location.assign('/store'), 2100);
    } catch (x) {
      setErr(x.response?.data?.message || x.message);
      setLoading(false);
    }
  }

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const isLogin = mode === 'login';

  return (
    <main className="auth-page">
      {opening !== null && (
        <div className="door-anim" role="status" aria-live="polite">
          <div className="door-glow"><span aria-hidden="true">🛒</span><h2>Welcome{opening ? `, ${opening}` : ''}!</h2><p>Opening the doors…</p></div>
          <div className="door-panel door-left"><i /></div><div className="door-panel door-right"><i /></div>
        </div>
      )}

      <aside className="auth-board">
        <p className="auth-shop"><img className="logo" src="/logo.svg" alt="" />Fresh Super Market</p>
      </aside>

      <section className="auth-card">
          <div className="auth-tabs">
            {[['login', 'Sign in'], ['register', 'Register']].map(([m, label]) => (
              <button key={m} type="button" aria-pressed={mode === m} onClick={() => { setMode(m); setErr(''); setErrs({}); }}>{label}</button>
            ))}
          </div>
          <div className="auth-heading">
            <h1>{isLogin ? 'Welcome back' : 'Create your account'}</h1>
            <p>{isLogin ? 'Sign in to fill your trolley.' : 'It takes a name, an email and a password.'}</p>
          </div>

          <form className="auth-form" onSubmit={submit} noValidate>
            {!isLogin && (
              <label className="auth-field">
                <span>Full Name</span>
                <div className="auth-input-wrap"><input type="text" placeholder="Enter your full name" value={f.name} onChange={set('name')} autoComplete="name" required /></div>
                {errs.name && <small className="auth-field-error">{errs.name}</small>}
              </label>
            )}
            <label className="auth-field">
              <span>Email</span>
              <div className="auth-input-wrap"><input type="email" placeholder="Enter your email address" value={f.email} onChange={set('email')} autoComplete="email" required /></div>
              {errs.email && <small className="auth-field-error">{errs.email}</small>}
            </label>
            <label className="auth-field">
              <span>Password</span>
              <div className="auth-input-wrap"><input type={showPassword ? 'text' : 'password'} placeholder="Enter your password" value={f.password} onChange={set('password')} autoComplete={isLogin ? 'current-password' : 'new-password'} minLength={isLogin ? undefined : 8} required /><button className="auth-show-password" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button></div>
              {mode === 'register' && strengthOf(f.password) && <small className="auth-strength" style={{ color: strengthOf(f.password)[1] }}>Password strength: {strengthOf(f.password)[0]}</small>}
              {errs.password && <small className="auth-field-error">{errs.password}</small>}
            </label>
            {err && <p className="auth-error" role="alert">{err}</p>}
            <button className="auth-submit" type="submit" disabled={loading}>{loading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}</button>
          </form>
      </section>

    </main>
  );
}
