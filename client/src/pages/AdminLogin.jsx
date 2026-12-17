import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Eye, EyeOff, AlertCircle, ArrowLeft } from 'lucide-react';
import { apiRequest, getStoredUser, getToken, setAuthSession } from '../utils/api';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const user = getStoredUser();
    if (getToken() && user?.role === 'admin') {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      return setError('Please enter both your admin email and password.');
    }

    setSubmitting(true);
    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim(), password })
      });
      const account = data.admin || data.user;
      if (account && account.role && account.role !== 'admin') {
        return setError('This account does not have administrator privileges.');
      }
      setAuthSession(data.token, { ...(account || {}), role: 'admin' });
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid admin credentials or server connection error.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="container">
      <div style={{ maxWidth: '470px', margin: '0 auto 10px' }}>
        <Link to="/" className="back-link" style={{ marginBottom: 0 }}>
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>

      <div className="form-card login-card">
        <div className="login-icon-badge">
          <Lock size={26} color="#60365F" />
        </div>
        <h1 className="form-heading">Admin Portal Login</h1>
        <p className="form-subheading">
          Authorized administrator access to add, update, and manage verified SakhiSethu resources.
        </p>

        {error && (
          <div className="alert-banner alert-error" role="alert">
            <AlertCircle size={17} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="admin-email">Admin Email</label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@sakhisethu.org"
            />
          </div>

          <div className="form-group">
            <label htmlFor="admin-password">Password</label>
            <div className="password-input-wrap">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn-plum btn-full" disabled={submitting}>
            {submitting ? 'Signing In...' : 'Sign In to Admin Dashboard'}
          </button>
        </form>

        <p className="login-visitor-note">
          Visitors do not need to log in—all women&apos;s rights, government schemes, helplines, and
          support organizations are openly accessible.
        </p>
      </div>
    </main>
  );
}
