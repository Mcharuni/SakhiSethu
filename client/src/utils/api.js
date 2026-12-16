const API_BASE =
  import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '/api' : 'http://localhost:5000/api');

export const getToken = () => localStorage.getItem('sakhiToken');

export const getStoredAdmin = () => {
  try {
    const raw = localStorage.getItem('sakhiAdmin');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const setAuthSession = (token, admin) => {
  localStorage.setItem('sakhiToken', token);
  if (admin) {
    localStorage.setItem('sakhiAdmin', JSON.stringify(admin));
  }
  window.dispatchEvent(new Event('sakhi-auth-change'));
};

export const clearAuthSession = () => {
  localStorage.removeItem('sakhiToken');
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
