const STORAGE_KEY = 'sakhiSavedResources';

export const getSavedIds = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const toggleSavedId = (id) => {
  const current = getSavedIds();
  const exists = current.includes(id);
  const next = exists ? current.filter((item) => item !== id) : [...current, id];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
};
