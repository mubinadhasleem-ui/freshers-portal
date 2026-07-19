import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';
import Footer from './components/common/Footer';
import AIChatbot from './components/student/AIChatbot';
import AppRoutes from './routes';
import { Bot, Key, LogIn, Mail, Menu, ShieldCheck } from 'lucide-react';
console.log("APP LOADED");
const Layout = () => {
  const { user, login } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await login(email, password);
      setShowLoginModal(false);
      setEmail('');
      setPassword('');
    } catch (err) {
      setError('Unable to sign in. Please use the demo credentials shown below.');
    }
  };

  const toggleSidebar = () => {
    if (window.innerWidth < 768) {
      setSidebarOpen((prev) => !prev);
    } else {
      setSidebarVisible((prev) => !prev);
    }
  };

  const openSidebar = () => {
    setSidebarVisible(true);
    if (window.innerWidth < 768) {
      setSidebarOpen(true);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-dark text-white">
      <Navbar onToggleSidebar={toggleSidebar} />

      <div className="d-flex flex-grow-1 position-relative">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} isVisible={sidebarVisible} />

        {!sidebarVisible && (
          <button
            className="btn btn-primary position-fixed bottom-0 start-0 m-3 rounded-pill shadow-lg d-flex align-items-center gap-2"
            style={{ zIndex: 1050 }}
            onClick={openSidebar}
          >
            <Menu size={16} />
            Show Menu
          </button>
        )}

        <main className="flex-grow-1 p-3 p-md-4" style={{ overflowX: 'hidden', minWidth: 0, marginLeft: window.innerWidth >= 768 && sidebarVisible ? '260px' : '0', transition: 'margin-left .3s ease' }}>
          {!user && (
            <div className="alert bg-primary bg-opacity-10 border border-primary border-opacity-20 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between p-3.5 mb-4 rounded-3 text-white">
              <div className="d-flex align-items-center gap-2 mb-2.5 mb-sm-0">
                <Bot className="text-info animate-pulse-glow" size={20} />
                <span>
                  <strong>Freshers portal preview is active</strong>. Sign in to explore campus updates, event registrations, student resources, and admin tools.
                </span>
              </div>
              <button
                className="btn glow-btn btn-sm px-3.5"
                onClick={() => setShowLoginModal(true)}
              >
                Access Your Account
              </button>
            </div>
          )}

          <AppRoutes />

          <div className="mt-4">
            <AIChatbot />
          </div>
        </main>
      </div>

      <Footer />

      {showLoginModal && !user && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-75" style={{ zIndex: 1050 }}>
          <div className="card bg-secondary bg-opacity-10 border border-secondary text-white p-4 rounded-4 shadow-lg" style={{ width: '100%', maxWidth: '420px' }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">Sign in to your portal</h5>
              <button className="btn-close btn-close-white" onClick={() => setShowLoginModal(false)} />
            </div>

            {error && <div className="alert alert-danger py-2">{error}</div>}

            <form onSubmit={handleLoginSubmit}>
              <div className="mb-3">
                <label className="form-label text-muted small">Email</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-secondary text-white">
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="College email"
                    className="form-control glass-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label text-muted small">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-secondary text-white">
                    <Key size={16} />
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="Use any password for demo"
                    className="form-control glass-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="btn glow-btn w-100 py-2 mt-2">
                <LogIn size={16} className="me-2" />
                Continue to Portal
              </button>
            </form>

            <div className="mt-4 pt-3 border-top border-secondary border-opacity-30 small text-muted">
              <div className="fw-bold text-white-50 mb-1.5 d-flex align-items-center gap-1">
                <ShieldCheck size={14} className="text-info" /> Demo sign-in options:
              </div>
              <ul className="list-unstyled ps-0 mb-0" style={{ fontSize: '11px' }}>
                <li className="mb-1">💻 <strong>Admin</strong>: <code>admin@college.edu</code></li>
                <li>🎓 <strong>Student</strong>: <code>student@college.edu</code></li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const App = () => (
  <Router>
    <AuthProvider>
      <Layout />
    </AuthProvider>
  </Router>
);

export default App;
