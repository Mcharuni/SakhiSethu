import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Phone,
  ExternalLink,
  Calendar,
  Copy,
  Check,
  Bookmark,
  Printer,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { apiRequest } from '../utils/api';
import { getSavedIds, toggleSavedId } from '../utils/bookmarks';

export default function ResourceDetails() {
  const { id } = useParams();
  const [resource, setResource] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [savedIds, setSavedIds] = useState(() => getSavedIds());

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    setResource(null);

    apiRequest(`/resources/${id}`)
      .then((data) => {
        if (cancelled) return;
        setResource(data);
        return apiRequest(`/resources?category=${encodeURIComponent(data.category)}`);
      })
      .then((sameCat) => {
        if (!cancelled && Array.isArray(sameCat)) {
          setRelated(sameCat.filter((item) => item._id !== id).slice(0, 3));
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || 'Resource could not be found.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const copyPhone = () => {
    if (!resource?.contactNumber) return;
    navigator.clipboard.writeText(resource.contactNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleToggleBookmark = async () => {
    const updated = await toggleSavedId(id);
    setSavedIds(updated);
  };

  if (loading) {
    return (
      <main className="container">
        <div className="status-card">
          <div className="spinner" />
          <p>Loading resource details...</p>
        </div>
      </main>
    );
  }

  if (error || !resource) {
    return (
      <main className="container">
        <Link to="/resources" className="back-link">
          <ArrowLeft size={18} /> Back to Resources
        </Link>
        <div className="status-card status-error">
          <AlertCircle size={30} color="#B84A72" />
          <h2>Resource Not Found</h2>
          <p>{error || 'The requested resource does not exist or may have been removed.'}</p>
          <Link to="/resources" className="btn-plum btn-sm">
            Browse All Resources
          </Link>
        </div>
      </main>
    );
  }

  const isSaved = savedIds.includes(resource._id);
  const formattedDate = resource.dateAdded
    ? new Date(resource.dateAdded).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })
    : 'Recently added';

  return (
    <main className="container">
      <div className="details-top-bar no-print">
        <Link to="/resources" className="back-link">
          <ArrowLeft size={18} /> Back to Resources
        </Link>

        <div className="details-utility-actions">
          <button
            type="button"
            className={`pill-btn ${isSaved ? 'active' : ''}`}
            onClick={handleToggleBookmark}
          >
            <Bookmark size={15} fill={isSaved ? '#fff' : 'none'} />
            {isSaved ? 'Saved' : 'Save Resource'}
          </button>
          <button type="button" className="pill-btn" onClick={() => window.print()}>
            <Printer size={15} /> Print Guide
          </button>
        </div>
      </div>

      <article className="details-card">
        <div className="details-badges">
          <span className={`badge badge-${resource.category.toLowerCase()}`}>
            {resource.category}
          </span>
          <span className="verified-pill">
            <ShieldCheck size={14} /> Official Verified Source
          </span>
        </div>

        <h1 className="details-title">{resource.title}</h1>
        <p className="details-description">{resource.description}</p>

        <div className="details-actions">
          {resource.contactNumber && (
            <>
              <a href={`tel:${resource.contactNumber}`} className="btn-rose">
                <Phone size={18} /> Call {resource.contactNumber}
              </a>
              <button type="button" onClick={copyPhone} className="pill-btn no-print">
                {copied ? (
                  <>
                    <Check size={16} /> Number Copied
                  </>
                ) : (
                  <>
                    <Copy size={16} /> Copy Number
                  </>
                )}
              </button>
            </>
          )}
          {resource.websiteLink && (
            <a
              href={resource.websiteLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-plum"
            >
              <ExternalLink size={17} /> Visit Official Website
            </a>
          )}
        </div>

        <div className="details-meta">
          <span>
            <Calendar size={15} /> Added on {formattedDate}
          </span>
          {resource.websiteLink && (
            <span className="details-url-preview">Source: {resource.websiteLink}</span>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="related-section no-print">
          <h2>More in {resource.category}</h2>
          <div className="resource-grid">
            {related.map((item) => (
              <article key={item._id} className={`res-card res-card-${item.category.toLowerCase()}`}>
                <div>
                  <span className={`badge badge-${item.category.toLowerCase()}`}>
                    {item.category}
                  </span>
                  <h3 className="res-title">{item.title}</h3>
                  <p className="res-desc">
                    {item.description.length > 110
                      ? `${item.description.slice(0, 110)}...`
                      : item.description}
                  </p>
                </div>
                <div className="res-card-footer">
                  <Link to={`/resources/${item._id}`} className="btn-plum btn-sm">
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
