import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { apiRequest, getToken, clearAuthSession } from '../utils/api';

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
      .then(() => {
        if (!cancelled) setStatus('authorized');
      })
      .catch((err) => {
        if (err.status === 401 || err.status === 403) {
          clearAuthSession();
          if (!cancelled) setStatus('unauthorized');
        } else {
          // If server is temporarily unreachable, keep session so user sees error cleanly
          if (!cancelled) setStatus('authorized');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  if (status === 'checking') {
    return (
      <div className="container">
        <div className="status-card">
          <div className="spinner" />
          <p>Verifying administrator session...</p>
        </div>
      </div>
    );
  }

  return status === 'authorized' ? children : <Navigate to="/admin/login" replace />;
}
