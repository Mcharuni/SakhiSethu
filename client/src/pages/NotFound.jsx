import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="container">
      <div className="status-card not-found-card">
        <span className="badge badge-rights">404</span>
        <h1>Page Not Found</h1>
        <p>
          The page you are looking for does not exist or may have moved. You can return home or
          explore all verified women support resources.
        </p>
        <div className="hero-actions" style={{ justifyContent: 'center' }}>
          <Link to="/" className="btn-plum">
            <Home size={16} /> Go to Home
          </Link>
          <Link to="/resources" className="btn-rose">
            <Search size={16} /> Browse Resources
          </Link>
        </div>
      </div>
    </main>
  );
}
