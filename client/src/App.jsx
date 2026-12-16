import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import ResourcesList from './pages/ResourcesList';
import ResourceDetails from './pages/ResourceDetails';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ResourceForm from './pages/ResourceForm';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <div className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/resources" element={<ResourcesList />} />
            <Route path="/resources/:id" element={<ResourceDetails />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/add"
              element={
                <ProtectedRoute>
                  <ResourceForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/edit/:id"
              element={
                <ProtectedRoute>
                  <ResourceForm />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        <footer className="footer no-print">
          <div className="footer-inner">
            <div className="footer-slogan">
              “Yatra naryantu pujyante ramante tatra devata”
            </div>
            <div className="footer-meta">
              <strong>SakhiSethu</strong> &bull; Verified Women Support &amp; Awareness Portal &bull;{' '}
              <Link to="/resources?category=Helpline">Emergency 181 / 112</Link> &bull;{' '}
              <Link to="/admin/login">Admin Portal</Link>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
