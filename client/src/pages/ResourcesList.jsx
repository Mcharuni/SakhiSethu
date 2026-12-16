import { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Copy, Check, Phone, Bookmark, Search, RotateCcw, AlertCircle } from 'lucide-react';
import { apiRequest } from '../utils/api';
import { getSavedIds, toggleSavedId } from '../utils/bookmarks';

const CATEGORIES = [
  { key: 'All', label: 'All' },
  { key: 'Rights', label: "Women's Rights" },
  { key: 'Scheme', label: 'Schemes' },
  { key: 'Helpline', label: 'Helplines' },
  { key: 'Organization', label: 'Organizations' }
];

export default function ResourcesList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'All';
  const savedOnly = searchParams.get('saved') === 'true';
  const urlSearch = searchParams.get('search') || '';

  const [searchInput, setSearchInput] = useState(urlSearch);
  const [sort, setSort] = useState('newest');
  const [resources, setResources] = useState([]);
  const [savedIds, setSavedIds] = useState(() => getSavedIds());
  const [copiedId, setCopiedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setSearchInput(urlSearch);
  }, [urlSearch]);

  const fetchResources = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (category !== 'All') params.append('category', category);
      if (searchInput.trim()) params.append('search', searchInput.trim());
      params.append('sort', sort);

      const data = await apiRequest(`/resources?${params.toString()}`);
      setResources(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Unable to connect to the server. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  }, [category, searchInput, sort]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchResources();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchResources]);

  const handleCategorySelect = (catKey) => {
    const next = {};
    if (catKey !== 'All') next.category = catKey;
    if (searchInput.trim()) next.search = searchInput.trim();
    setSearchParams(next);
  };

  const handleSavedToggleView = () => {
    const next = {};
    if (!savedOnly) next.saved = 'true';
    if (category !== 'All') next.category = category;
    if (searchInput.trim()) next.search = searchInput.trim();
    setSearchParams(next);
  };

  const handleSearchChange = (value) => {
    setSearchInput(value);
    const next = {};
    if (category !== 'All') next.category = category;
    if (savedOnly) next.saved = 'true';
    if (value.trim()) next.search = value;
    setSearchParams(next, { replace: true });
  };

  const handleClearFilters = () => {
    setSearchInput('');
    setSort('newest');
    setSearchParams({});
  };

  const handleCopy = (num, id) => {
    navigator.clipboard.writeText(num);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleToggleBookmark = (id) => {
    setSavedIds(toggleSavedId(id));
  };

  const visibleResources = savedOnly
    ? resources.filter((item) => savedIds.includes(item._id))
    : resources;

  const hasActiveFilters = category !== 'All' || savedOnly || searchInput.trim() !== '';

  return (
    <main className="container">
      <div className="page-header-row">
        <div>
          <h1 className="page-heading">Support &amp; Awareness Directory</h1>
          <p className="section-sub">
            Browse verified women’s rights, central government schemes, 24x7 helplines, and support organizations.
          </p>
        </div>
        {!loading && !error && (
          <span className="count-chip">
            {visibleResources.length} {visibleResources.length === 1 ? 'resource' : 'resources'}
          </span>
        )}
      </div>

      <div className="filter-bar">
        <div className="category-pills">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              className={`pill-btn ${category === cat.key && !savedOnly ? 'active' : ''}`}
              onClick={() => handleCategorySelect(cat.key)}
            >
              {cat.label}
            </button>
          ))}
          <button
            type="button"
            className={`pill-btn pill-saved ${savedOnly ? 'active' : ''}`}
            onClick={handleSavedToggleView}
          >
            <Bookmark size={14} /> Saved ({savedIds.length})
          </button>
        </div>

        <div className="search-sort-group">
          <div className="search-input-wrap">
            <Search size={16} className="search-input-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search by title or keyword..."
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
              aria-label="Search resources"
            />
          </div>

          <select
            className="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort resources"
          >
            <option value="newest">Newest First</option>
            <option value="az">Title (A–Z)</option>
          </select>

          {hasActiveFilters && (
            <button type="button" className="btn-clear-filter" onClick={handleClearFilters}>
              <RotateCcw size={14} /> Clear
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="status-card">
          <div className="spinner" />
          <p>Loading verified resources...</p>
        </div>
      ) : error ? (
        <div className="status-card status-error">
          <AlertCircle size={28} color="#B84A72" />
          <p>{error}</p>
          <button type="button" className="btn-plum btn-sm" onClick={fetchResources}>
            Try Again
          </button>
        </div>
      ) : visibleResources.length === 0 ? (
        <div className="status-card">
          <p>
            {savedOnly
              ? 'You have not bookmarked any resources yet. Click the bookmark icon on any card to save it for quick access.'
              : 'No verified resources match your current search or category filter.'}
          </p>
          {hasActiveFilters && (
            <button type="button" className="btn-plum btn-sm" onClick={handleClearFilters}>
              Show All Resources
            </button>
          )}
        </div>
      ) : (
        <div className="resource-grid">
          {visibleResources.map((item) => {
            const isSaved = savedIds.includes(item._id);
            return (
              <article key={item._id} className={`res-card res-card-${item.category.toLowerCase()}`}>
                <div>
                  <div className="res-card-top">
                    <span className={`badge badge-${item.category.toLowerCase()}`}>
                      {item.category}
                    </span>
                    <button
                      type="button"
                      className={`bookmark-btn ${isSaved ? 'saved' : ''}`}
                      onClick={() => handleToggleBookmark(item._id)}
                      title={isSaved ? 'Remove bookmark' : 'Save for quick access'}
                      aria-label={isSaved ? 'Remove bookmark' : 'Bookmark resource'}
                    >
                      <Bookmark size={16} fill={isSaved ? '#60365F' : 'none'} />
                    </button>
                  </div>

                  <h3 className="res-title">{item.title}</h3>
                  <p className="res-desc">
                    {item.description.length > 135
                      ? `${item.description.slice(0, 135)}...`
                      : item.description}
                  </p>
                </div>

                <div>
                  {item.contactNumber && (
                    <div className="res-contact-row">
                      <a href={`tel:${item.contactNumber}`} className="res-phone-link">
                        <Phone size={15} />
                        <span>{item.contactNumber}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(item.contactNumber, item._id)}
                        className="copy-pill"
                      >
                        {copiedId === item._id ? (
                          <>
                            <Check size={12} /> Copied
                          </>
                        ) : (
                          <>
                            <Copy size={12} /> Copy
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  <div className="res-card-footer">
                    <Link to={`/resources/${item._id}`} className="btn-plum btn-sm">
                      View Full Details
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
