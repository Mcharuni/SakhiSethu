import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  ChevronDown,
  ShieldAlert,
  X,
  Bookmark,
  LogOut,
  LayoutDashboard
} from 'lucide-react';
import BrandLogoMark from './BrandLogoMark';
import { getToken, getStoredUser, clearAuthSession } from '../utils/api';

const RESOURCE_MENU = [
  { label: 'All Verified Resources', to: '/resources' },
  { label: "Women's Rights", to: '/resources?category=Rights' },
  { label: 'Government Schemes', to: '/resources?category=Scheme' },
  { label: '24x7 Helplines', to: '/resources?category=Helpline' },
  { label: 'Support Organizations', to: '/resources?category=Organization' },
  { label: 'Saved Bookmarks', to: '/resources?saved=true', icon: Bookmark }
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [adminUser, setAdminUser] = useState(() => {
    const u = getStoredUser();
    return getToken() && u?.role === 'admin' ? u : null;
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);
  const escPressTimeRef = useRef(0);

  useEffect(() => {
    const syncAuth = () => {
      const u = getStoredUser();
      setAdminUser(getToken() && u?.role === 'admin' ? u : null);
    };
    window.addEventListener('sakhi-auth-change', syncAuth);
    window.addEventListener('storage', syncAuth);
    return () => {
      window.removeEventListener('sakhi-auth-change', syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        const now = Date.now();
        if (now - escPressTimeRef.current < 550) {
          window.location.replace('https://www.google.com');
        } else {
          escPressTimeRef.current = now;
          setDropdownOpen(false);
          setSearchOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const handleLogout = () => {
    clearAuthSession();
    navigate('/');
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const trimmed = quickQuery.trim();
    navigate(trimmed ? `/resources?search=${encodeURIComponent(trimmed)}` : '/resources');
    setSearchOpen(false);
  };

  const handleQuickExit = () => {
    window.location.replace('https://www.google.com');
  };

  const isAdmin = Boolean(adminUser);

  return (
    <header className="site-header">
      <div className="top-motto-bar">
        <div className="top-motto-inner">
          <span className="sanskrit-slogan">
            “Yatra naryantu pujyante ramante tatra devata”
          </span>

          <div className="emergency-strip">
            <span className="emergency-label">24x7 Emergency:</span>
            <a href="tel:181" className="emergency-pill">Women: 181</a>
            <a href="tel:1091" className="emergency-pill">Police: 1091</a>
            <a href="tel:112" className="emergency-pill">National: 112</a>
            <button
              type="button"
              onClick={handleQuickExit}
              className="quick-exit-btn"
              title="Immediately leave this page (or press Esc twice)"
            >
              <ShieldAlert size={14} />
              Quick Exit
            </button>
          </div>
        </div>
      </div>

      <div className="navbar-wrapper">
        <nav className="navbar" aria-label="Primary Navigation">
          <Link to="/" className="brand-logo">
            <BrandLogoMark size={40} />
            <div className="brand-text-group">
              <span className="brand-title">SakhiSethu</span>
              <span className="brand-subtitle">Women Support &amp; Awareness</span>
            </div>
          </Link>

          <div className="nav-links">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              Home
            </NavLink>

            <div className="nav-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className={`nav-item nav-dropdown-trigger ${location.pathname.startsWith('/resources') ? 'active' : ''}`}
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
              >
                Resources <ChevronDown size={15} className={dropdownOpen ? 'chevron-rotated' : ''} />
              </button>

              {dropdownOpen && (
                <div className="dropdown-menu" role="menu">
                  {RESOURCE_MENU.map((item) => (
                    <Link key={item.label} to={item.to} className="dropdown-item" role="menuitem">
                      {item.icon && <item.icon size={15} />}
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/resources?category=Scheme"
              className={`nav-item ${location.search.includes('category=Scheme') ? 'active' : ''}`}
            >
              Schemes
            </Link>

            <Link
              to="/resources?category=Helpline"
              className={`nav-item ${location.search.includes('category=Helpline') ? 'active' : ''}`}
            >
              Helplines
            </Link>

            <button
              type="button"
              className="icon-search-btn"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle quick search"
              title="Search verified resources"
            >
              {searchOpen ? <X size={18} /> : <Search size={18} />}
            </button>

            {isAdmin ? (
              <div className="nav-admin-actions">
                <Link to="/admin/dashboard" className="nav-item nav-dashboard-link">
                  <LayoutDashboard size={16} /> Dashboard
                </Link>
                <button type="button" onClick={handleLogout} className="btn-plum btn-sm">
                  <LogOut size={15} /> Logout
                </button>
              </div>
            ) : (
              <Link to="/admin/login" className="btn-plum">
                Admin Login
              </Link>
            )}
          </div>
        </nav>

        {searchOpen && (
          <form className="navbar-quick-search" onSubmit={handleQuickSearch}>
            <Search size={18} color="#60365F" />
            <input
              ref={searchInputRef}
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Search rights, government schemes, helplines, or organizations..."
              aria-label="Quick search resources"
            />
            <button type="submit" className="btn-rose btn-sm">
              Search
            </button>
          </form>
        )}
      </div>
    </header>
  );
}
