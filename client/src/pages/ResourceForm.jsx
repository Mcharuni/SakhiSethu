import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { apiRequest, clearAuthSession } from '../utils/api';

const isValidHttpUrl = (value) => {
  if (!value.trim()) return true;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

export default function ResourceForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    category: 'Rights',
    description: '',
    contactNumber: '',
    websiteLink: ''
  });
  const [loadingItem, setLoadingItem] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    setLoadingItem(true);
    apiRequest(`/resources/${id}`)
      .then((data) => {
        setFormData({
          title: data.title || '',
          category: data.category || 'Rights',
          description: data.description || '',
          contactNumber: data.contactNumber || '',
          websiteLink: data.websiteLink || ''
        });
      })
      .catch((err) => {
        setError(err.message || 'Unable to load resource for editing.');
      })
      .finally(() => setLoadingItem(false));
  }, [id, isEdit]);

  const validateForm = () => {
    if (formData.title.trim().length < 3) {
      return 'Title must be at least 3 characters long.';
    }
    if (formData.description.trim().length < 20) {
      return 'Description must be at least 20 characters long.';
    }
    if (!isValidHttpUrl(formData.websiteLink)) {
      return 'Website Link must be a valid URL starting with http:// or https://';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const validationError = validateForm();
    if (validationError) {
      return setError(validationError);
    }

    setSubmitting(true);
    try {
      await apiRequest(isEdit ? `/resources/${id}` : '/resources', {
        method: isEdit ? 'PUT' : 'POST',
        auth: true,
        body: JSON.stringify({
          title: formData.title.trim(),
          category: formData.category,
          description: formData.description.trim(),
          contactNumber: formData.contactNumber.trim(),
          websiteLink: formData.websiteLink.trim()
        })
      });

      navigate('/admin/dashboard', {
        state: {
          notice: isEdit
            ? `Updated "${formData.title.trim()}" successfully.`
            : `Published "${formData.title.trim()}" to the directory.`
        }
      });
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        clearAuthSession();
        navigate('/admin/login', { replace: true });
        return;
      }
      setError(err.message || 'Validation failed. Please check all fields.');
    } finally {
      setSubmitting(false);
    }
  };

  const descLength = formData.description.trim().length;
  const contactExpected = formData.category === 'Helpline' || formData.category === 'Organization';

  if (loadingItem) {
    return (
      <main className="container">
        <div className="status-card">
          <div className="spinner" />
          <p>Loading resource data...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="container">
      <Link to="/admin/dashboard" className="back-link">
        <ArrowLeft size={18} /> Back to Dashboard
      </Link>

      <div className="form-card">
        <h1 className="form-heading">{isEdit ? 'Edit Resource' : 'Add New Resource'}</h1>
        <p className="form-subheading">
          Please verify all helpline numbers, legal details, and official links before publishing.
        </p>

        {error && (
          <div className="alert-banner alert-error" role="alert">
            <AlertCircle size={17} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="res-title">Title *</label>
            <input
              id="res-title"
              type="text"
              required
              maxLength={160}
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., One Stop Centre (Sakhi) Scheme"
            />
          </div>

          <div className="form-group">
            <label htmlFor="res-category">Category *</label>
            <select
              id="res-category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              <option value="Rights">Rights (Women&apos;s Rights)</option>
              <option value="Scheme">Scheme (Government Schemes)</option>
              <option value="Helpline">Helpline (24x7 Helplines)</option>
              <option value="Organization">Organization (Support Organizations)</option>
            </select>
          </div>

          <div className="form-group">
            <div className="label-row">
              <label htmlFor="res-description">Description *</label>
              <span className={`char-counter ${descLength >= 20 ? 'valid' : 'warn'}`}>
                {descLength} / 20 min chars
              </span>
            </div>
            <textarea
              id="res-description"
              rows="5"
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Provide clear, accurate details about eligibility, benefits, or support offered..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="res-contact">
              Contact Number {contactExpected ? '(Recommended for Helplines & Organizations)' : '(Optional)'}
            </label>
            <input
              id="res-contact"
              type="text"
              maxLength={40}
              value={formData.contactNumber}
              onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
              placeholder="e.g., 181 or 011-26942369"
            />
          </div>

          <div className="form-group">
            <label htmlFor="res-website">Website Link (Optional — official https:// URL)</label>
            <input
              id="res-website"
              type="url"
              value={formData.websiteLink}
              onChange={(e) => setFormData({ ...formData, websiteLink: e.target.value })}
              placeholder="https://wcd.gov.in"
            />
          </div>

          <div className="form-actions-row">
            <Link to="/admin/dashboard" className="pill-btn">
              Cancel
            </Link>
            <button type="submit" className="btn-rose" disabled={submitting}>
              {submitting
                ? isEdit
                  ? 'Updating...'
                  : 'Publishing...'
                : isEdit
                ? 'Update Resource'
                : 'Publish Resource'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
