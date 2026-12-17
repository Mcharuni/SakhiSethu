import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  CheckCircle2,
  AlertCircle,
  X
} from 'lucide-react';
import { apiRequest, clearAuthSession, getStoredAdmin } from '../utils/api';

const CATEGORIES = ['All', 'Rights', 'Scheme', 'Helpline', 'Organization'];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const admin = getStoredAdmin();

  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(location.state?.notice || '');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadResources = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiRequest('/resources');
      setResources(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to load resources.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadResources();
  }, [loadResources]);

  useEffect(() => {
    if (location.state?.notice) {
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setError('');
    try {
      await apiRequest(`/resources/${deleteTarget._id}`, {
        method: 'DELETE',
        auth: true
      });
      setResources((prev) => prev.filter((item) => item._id !== deleteTarget._id));
      setNotice(`Deleted "${deleteTarget.title}" successfully.`);
      setDeleteTarget(null);
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        clearAuthSession();
        navigate('/admin/login', { replace: true });
        return;
      }
      setError(err.message || 'Failed to delete resource.');
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const countByCat = (cat) => resources.filter((r) => r.category === cat).length;

  const filtered = resources.filter((item) => {
    const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      (item.contactNumber || '').toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <main className="container">
      <div className="dashboard-header">
        <div>
          <h1 className="page-heading">Admin Dashboard</h1>
          <p className="section-sub">
            Signed in as <strong>{admin?.name || 'Administrator'}</strong> ({admin?.email || 'admin@sakhisethu.org'})
          </p>
        </div>

        <Link to="/admin/add" className="btn-rose">
          <Plus size={18} /> Add New Resource
        </Link>
      </div>

      {notice && (
        <div className="alert-banner alert-success" role="status">
          <CheckCircle2 size={17} />
          <span>{notice}</span>
          <button type="button" className="alert-dismiss" onClick={() => setNotice('')} aria-label="Dismiss message">
            <X size={15} />
          </button>
        </div>
      )}

      {error && (
        <div className="alert-banner alert-error" role="alert">
          <AlertCircle size={17} />
          <span>{error}</span>
        </div>
      )}

      <div className="stats-row">
        <div className="stat-box">
          <span className="stat-label">Total Resources</span>
          <strong className="stat-value">{resources.length}</strong>
        </div>
        <div className="stat-box stat-rights">
          <span className="stat-label">Rights</span>
          <strong className="stat-value">{countByCat('Rights')}</strong>
        </div>
        <div className="stat-box stat-schemes">
          <span className="stat-label">Schemes</span>
          <strong className="stat-value">{countByCat('Scheme')}</strong>
        </div>
        <div className="stat-box stat-helplines">
          <span className="stat-label">Helplines</span>
          <strong className="stat-value">{countByCat('Helpline')}</strong>
        </div>
        <div className="stat-box stat-orgs">
          <span className="stat-label">Organizations</span>
          <strong className="stat-value">{countByCat('Organization')}</strong>
        </div>
      </div>

      <div className="filter-bar">
        <div className="category-pills">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`pill-btn ${categoryFilter === cat ? 'active' : ''}`}
              onClick={() => setCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="search-input-wrap">
          <Search size={16} className="search-input-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Filter table by title or number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="status-card">
          <div className="spinner" />
          <p>Loading resources table...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="status-card">
          <p>No resources match the current filter.</p>
        </div>
      ) : (
        <div className="table-scroll-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Contact</th>
                <th>Date Added</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item._id}>
                  <td className="table-title-cell" data-label="Title">{item.title}</td>
                  <td data-label="Category">
                    <span className={`badge badge-${item.category.toLowerCase()}`}>
                      {item.category}
                    </span>
                  </td>
                  <td data-label="Contact">{item.contactNumber || '—'}</td>
                  <td data-label="Date Added">
                    {item.dateAdded
                      ? new Date(item.dateAdded).toLocaleDateString('en-IN')
                      : '—'}
                  </td>
                  <td data-label="Actions">
                    <div className="table-actions">
                      <Link
                        to={`/resources/${item._id}`}
                        className="action-icon-btn"
                        title="View Public Page"
                      >
                        <Eye size={17} />
                      </Link>
                      <Link
                        to={`/admin/edit/${item._id}`}
                        className="action-icon-btn"
                        title="Edit Resource"
                      >
                        <Edit size={17} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="action-icon-btn action-delete"
                        title="Delete Resource"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Accessible Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="delete-modal-title">
          <div className="modal-card">
            <h2 id="delete-modal-title">Delete Resource?</h2>
            <p>
              Are you sure you want to permanently remove <strong>{deleteTarget.title}</strong> from
              SakhiSethu? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="pill-btn"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={confirmDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete Resource'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
