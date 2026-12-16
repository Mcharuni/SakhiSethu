import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Scale,
  Landmark,
  PhoneCall,
  HeartHandshake,
  ArrowRight,
  ShieldCheck,
  Copy,
  Check,
  ExternalLink
} from 'lucide-react';
import heroWoman from '../assets/hero-woman.jpg';
import { apiRequest } from '../utils/api';

const QUICK_HELPLINES = [
  { label: 'Women Helpline', number: '181', desc: '24x7 Crisis & Support' },
  { label: 'National Emergency', number: '112', desc: 'Police, Fire & Medical' },
  { label: 'NCW 24x7 Helpline', number: '7827170170', desc: 'Domestic Violence & Rights' },
  { label: 'Cyber Crime', number: '1930', desc: 'Online Safety & Fraud' },
  { label: 'Free Legal Aid (NALSA)', number: '15100', desc: 'Free Legal Counsel' }
];

const CATEGORY_CARDS = [
  {
    key: 'Rights',
    label: 'Rights',
    subtitle: 'Legal Protections & Acts',
    className: 'cat-rights',
    icon: Scale,
    iconColor: '#60365F'
  },
  {
    key: 'Scheme',
    label: 'Schemes',
    subtitle: 'Central Welfare Programs',
    className: 'cat-schemes',
    icon: Landmark,
    iconColor: '#9E5D28'
  },
  {
    key: 'Helpline',
    label: 'Helplines',
    subtitle: '24x7 Toll-Free Assistance',
    className: 'cat-helplines',
    icon: PhoneCall,
    iconColor: '#B84A72'
  },
  {
    key: 'Organization',
    label: 'Support',
    subtitle: 'Commissions & NGOs',
    className: 'cat-support',
    icon: HeartHandshake,
    iconColor: '#60365F'
  }
];

export default function Home() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedNum, setCopiedNum] = useState(null);

  useEffect(() => {
    apiRequest('/resources')
      .then((data) => setResources(Array.isArray(data) ? data : []))
      .catch(() => setResources([]))
      .finally(() => setLoading(false));
  }, []);

  const countByCategory = (cat) => resources.filter((item) => item.category === cat).length;

  const handleCopy = (num) => {
    navigator.clipboard.writeText(num);
    setCopiedNum(num);
    setTimeout(() => setCopiedNum(null), 1800);
  };

  const featuredResources = resources.slice(0, 3);

  return (
    <main className="container">
      {/* Hero Banner matching Plum + Dusty Rose + Butter Yellow aesthetic */}
      <section className="hero-card">
        <div className="hero-text">
          <span className="hero-kicker">
            <ShieldCheck size={15} /> Verified Women Support &amp; Awareness Portal
          </span>
          <h1>
            Your Safety.
            <br />
            Our Priority.
          </h1>
          <p className="hero-tagline">Awareness &bull; Support &bull; Strength</p>
          <p className="hero-description">
            Explore verified Indian women’s legal rights, central government schemes, 24x7
            helplines, and statutory support organizations—open to everyone with zero login barriers.
          </p>
          <div className="hero-actions">
            <Link to="/resources" className="btn-rose">
              Know More <ArrowRight size={17} />
            </Link>
            <Link to="/resources?category=Helpline" className="btn-outline-plum">
              24x7 Helplines
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src={heroWoman}
            alt="Serene botanical illustration representing women's dignity, safety, and strength"
            className="hero-illustration"
          />
        </div>
      </section>

      {/* Four Category Quick-Access Cards */}
      <section className="category-grid" aria-label="Resource Categories">
        {CATEGORY_CARDS.map((card) => {
          const Icon = card.icon;
          const count = countByCategory(card.key);
          return (
            <Link
              key={card.key}
              to={`/resources?category=${card.key}`}
              className={`cat-card ${card.className}`}
            >
              <div className="cat-icon-wrap">
                <Icon size={34} color={card.iconColor} strokeWidth={1.9} />
              </div>
              <div className="cat-title">{card.label}</div>
              <div className="cat-sub">{card.subtitle}</div>
              {!loading && count > 0 && (
                <span className="cat-count">{count} verified</span>
              )}
            </Link>
          );
        })}
      </section>

      {/* Verified National Helplines Quick-Dial Bar */}
      <section className="helpline-banner">
        <div className="section-head">
          <div>
            <h2>Need Immediate Help?</h2>
            <p className="section-sub">
              Official Government of India 24x7 emergency and legal aid numbers—tap to dial or copy.
            </p>
          </div>
          <Link to="/resources?category=Helpline" className="text-link">
            View all helplines <ArrowRight size={15} />
          </Link>
        </div>

        <div className="quick-helplines-grid">
          {QUICK_HELPLINES.map((item) => (
            <div key={item.number} className="helpline-tile">
              <div className="helpline-tile-top">
                <span className="helpline-tile-label">{item.label}</span>
                <button
                  type="button"
                  className="mini-copy-btn"
                  onClick={() => handleCopy(item.number)}
                  title={`Copy ${item.number}`}
                >
                  {copiedNum === item.number ? <Check size={13} /> : <Copy size={13} />}
                </button>
              </div>
              <a href={`tel:${item.number}`} className="helpline-tile-number">
                <PhoneCall size={17} /> {item.number}
              </a>
              <span className="helpline-tile-desc">{item.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured / Recent Verified Resources */}
      <section className="featured-section">
        <div className="section-head">
          <div>
            <h2>Verified Resources Directory</h2>
            <p className="section-sub">
              Curated from official ministries, India Code legislation, and national commissions.
            </p>
          </div>
          <Link to="/resources" className="text-link">
            Explore full directory <ArrowRight size={15} />
          </Link>
        </div>

        {loading ? (
          <div className="status-card">
            <div className="spinner" />
            <p>Loading verified resources...</p>
          </div>
        ) : featuredResources.length === 0 ? (
          <div className="status-card">
            <p>No resources available yet. Please check back soon.</p>
          </div>
        ) : (
          <div className="resource-grid">
            {featuredResources.map((item) => (
              <article key={item._id} className={`res-card res-card-${item.category.toLowerCase()}`}>
                <div>
                  <span className={`badge badge-${item.category.toLowerCase()}`}>
                    {item.category}
                  </span>
                  <h3 className="res-title">{item.title}</h3>
                  <p className="res-desc">
                    {item.description.length > 135
                      ? `${item.description.slice(0, 135)}...`
                      : item.description}
                  </p>
                </div>

                <div className="res-card-footer">
                  <Link to={`/resources/${item._id}`} className="btn-plum btn-sm">
                    View Details
                  </Link>
                  {item.websiteLink && (
                    <a
                      href={item.websiteLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="official-mini-link"
                    >
                      Official Site <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
