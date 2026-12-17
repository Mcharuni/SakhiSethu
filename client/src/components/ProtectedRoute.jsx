import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { apiRequest, getToken, setAuthSession, clearAuthSession } from '../utils/api';

export default function ProtectedRoute({ children }) {
  const token = getToken();
  const [status, setStatus] = useState(token ? 'checking' : 'unauthorized');

  useEffect(() => {
    if (!token) {
      setStatus('unauthorized');
      return;
    }

    let cancelled = false;
    apiRequest('/auth/me', { auth: true })
      .then((data) => {
        if (cancelled) return;
        const account = data?.admin || data?.user;
        if (account && account.role === 'admin') {
          setAuthSession(token, account);
          setStatus('authorized');
        } else {
          setStatus('forbidden');
        }
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.status === 401 || err.status === 403) {
          clearAuthSession();
          setStatus('unauthorized');
        } else {
          setStatus('unauthorized');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  if (status === 'checking') {
    return (
      <main className="container">
        <div className="status-card">
          <div className="spinner" />
          <p>Verifying administrator session...</p>
        </div>
      </main>
    );
  }

  if (status === 'forbidden') {
    return <Navigate to="/resources" replace />;
  }

  return status === 'authorized' ? children : <Navigate to="/admin/login" replace />;
}
