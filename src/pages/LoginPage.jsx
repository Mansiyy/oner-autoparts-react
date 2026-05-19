import { useMemo, useState } from 'react';
import { EyeOff, Facebook, Mail } from 'lucide-react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({
    email: 'student@mail.com',
    password: '123456',
    remember: true,
  });
  const [error, setError] = useState('');

  const from = location.state?.from?.pathname || '/catalog';

  const isValid = useMemo(
    () => form.email.includes('@') && form.password.trim().length >= 4,
    [form.email, form.password],
  );

  if (user) {
    return <Navigate to="/catalog" replace />;
  }

  function updateField(event) {
    const { name, type, checked, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!isValid) {
      setError('Enter an email and a password with at least 4 characters.');
      return;
    }

    login(form.email);
    navigate(from, { replace: true });
  }

  function loginAsDemo() {
    login('student@mail.com');
    navigate('/catalog', { replace: true });
  }

  return (
    <div className="login-shell">
      <section className="auth-card" aria-labelledby="login-title">
        <div className="auth-header">
          <span className="back-mark">‹</span>
          <h1 id="login-title">Sign In</h1>
        </div>
        <p>Sign in to your UrbanCart account.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            <span>E-mail</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={updateField}
              placeholder="example@gmail.com"
              autoComplete="email"
            />
          </label>

          <label>
            <span>Password</span>
            <div className="password-field">
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={updateField}
                placeholder="Password"
                autoComplete="current-password"
              />
              <EyeOff size={19} />
            </div>
          </label>

          <div className="auth-row">
            <label className="checkbox-row">
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={updateField}
              />
              <span aria-hidden="true" />
            </label>
            <button type="button" className="link-button">
              Forgot password?
            </button>
          </div>

          {error && <div className="form-error">{error}</div>}

          <button className="primary-button" type="submit">
            Sign In
          </button>
        </form>

        <div className="divider">
          <span />
          <p>Or sign in with</p>
          <span />
        </div>

        <div className="social-row">
          <button type="button" aria-label="Facebook demo login" onClick={loginAsDemo}>
            <Facebook size={24} />
          </button>
          <button type="button" aria-label="Google demo login" onClick={loginAsDemo}>
            <Mail size={24} />
          </button>
        </div>

        <p className="signup-copy">
          Don&apos;t have an account? <button type="button" onClick={loginAsDemo}>Sign Up</button>
        </p>
      </section>
    </div>
  );
}
