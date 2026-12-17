import { apiRequest, getStoredUser, getToken, updateStoredSavedResources } from './api';

const STORAGE_KEY = 'sakhiSavedResources';

export const getSavedIds = () => {
  const user = getStoredUser();
  if (getToken() && Array.isArray(user?.savedResources)) {
    return user.savedResources;
  }
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const toggleSavedId = async (id) => {
  if (getToken() && getStoredUser()) {
    try {
      const data = await apiRequest(`/auth/bookmarks/${id}`, {
        method: 'PUT',
        auth: true
      });
      const updated = Array.isArray(data?.savedResources) ? data.savedResources : getSavedIds();
      updateStoredSavedResources(updated);
      return updated;
    } catch {
      // Fall back to local toggle if network temporarily fails
    }
  }

  const current = getSavedIds();
  const exists = current.includes(id);
  const next = exists ? current.filter((item) => item !== id) : [...current, id];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
};
