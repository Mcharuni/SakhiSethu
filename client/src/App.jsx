import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollProgressBar from './components/ScrollProgressBar';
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
        <ScrollProgressBar />
        <Navbar />
        <div className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/resources" element={<ResourcesList />} />
            <Route path="/resources/:id" element={<ResourceDetails />} />
            <Route path="/login" element={<Navigate to="/admin/login" replace />} />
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
              <a href="tel:181">Emergency 181</a> / <a href="tel:112">112</a> &bull;{' '}
              <Link to="/admin/login">Admin Login</Link>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
