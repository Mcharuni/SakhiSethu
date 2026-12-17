const rawApiBase =
  import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '/api' : 'http://localhost:5000/api');
const API_BASE = rawApiBase.replace(/\/+$/, '');

export const getToken = () => localStorage.getItem('sakhiToken');

export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem('sakhiUser') || localStorage.getItem('sakhiAdmin');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const getStoredAdmin = () => {
  const user = getStoredUser();
  return user && user.role === 'admin' ? user : null;
};

export const isLoggedIn = () => Boolean(getToken() && getStoredUser());

export const isAdminSession = () => {
  const user = getStoredUser();
  return Boolean(getToken() && user && user.role === 'admin');
};

export const setAuthSession = (token, user) => {
  localStorage.setItem('sakhiToken', token);
  if (user) {
    localStorage.setItem('sakhiUser', JSON.stringify(user));
    if (user.role === 'admin') {
      localStorage.setItem('sakhiAdmin', JSON.stringify(user));
    } else {
      localStorage.removeItem('sakhiAdmin');
    }
  }
  window.dispatchEvent(new Event('sakhi-auth-change'));
};

export const updateStoredSavedResources = (savedResources) => {
  const current = getStoredUser();
  if (!current) return;
  const updated = { ...current, savedResources };
  localStorage.setItem('sakhiUser', JSON.stringify(updated));
  if (updated.role === 'admin') {
    localStorage.setItem('sakhiAdmin', JSON.stringify(updated));
  }
  window.dispatchEvent(new Event('sakhi-auth-change'));
};

export const clearAuthSession = () => {
  localStorage.removeItem('sakhiToken');
  localStorage.removeItem('sakhiUser');
  localStorage.removeItem('sakhiAdmin');
  window.dispatchEvent(new Event('sakhi-auth-change'));
};

export const apiRequest = async (path, options = {}) => {
  const { auth = false, headers = {}, ...rest } = options;
  const finalHeaders = { ...headers };

  if (rest.body && !finalHeaders['Content-Type']) {
    finalHeaders['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = getToken();
    if (token) {
      finalHeaders.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...rest,
    headers: finalHeaders
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(data?.message || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }

  return data;
};
