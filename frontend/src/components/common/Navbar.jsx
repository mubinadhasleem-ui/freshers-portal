import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Search, LogOut, LogIn, Bot, User, Bell, Menu } from 'lucide-react';
const Navbar = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };
  return (
    <nav className="navbar navbar-expand-lg sticky-top border-bottom border-secondary glass-panel px-3 py-2 mx-0" style={{ zIndex: 1020 }}>
      <div className="container-fluid px-0">
        {/* Sidebar Toggle */}
        <button 
          className="btn btn-outline-secondary me-2 d-flex align-items-center" 
          onClick={onToggleSidebar}
          aria-label="Toggle Navigation Menu"
        >
          <Menu size={20} />
          <span className="ms-2 d-none d-md-inline">Menu</span>
        </button>
        {/* Brand logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center text-white me-4">
          <Bot className="text-info me-2 animate-pulse-glow" size={28} />
          <span className="fw-extrabold tracking-tight fs-4" style={{
            background: 'var(--primary-gradient)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            FreshLink Portal
            </span>
            </Link>
        {/* Mobile menu toggle (default bootstrap behavior, though we use custom sidebar) */}
        <button className="navbar-toggler border-secondary text-white d-lg-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
          <Menu size={24} />
        </button>
        <div className="collapse navbar-collapse" id="navbarContent">
          {/* Global Search Bar */}
          <form onSubmit={handleSearchSubmit} className="d-flex my-2 my-lg-0 mx-auto position-relative" style={{ maxWidth: '400px', width: '100%' }}>
            <input
              type="text"
              placeholder="Search events, clubs, faculty, internships..."
              className="form-control glass-input ps-4 pe-5 w-100"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-link text-muted position-absolute end-0 top-50 translate-middle-y">
              <Search size={18} />
            </button>
          </form>
          {/* Right Actions */}
          <ul className="navbar-nav align-items-center gap-3 ms-auto">
            <li className="nav-item d-none d-sm-block">
              <Link to="/chatbot" className="nav-link text-info d-flex align-items-center gap-1 hover-scale">
                <Bot size={20} />
                <span className="d-none d-lg-inline fs-6">AI Assistant</span>
              </Link>
            </li>
            {/* Authentication session details */}
            {user ? (
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle text-white d-flex align-items-center gap-2" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                    <User size={16} />
                  </div>
                  <span className="d-none d-md-inline">{user.name}</span>
                </a>
                <ul className="dropdown-menu dropdown-menu-end bg-dark border-secondary p-2" style={{ minWidth: '200px' }}>
                  <li>
                    <div className="px-3 py-2 text-white">
                      <div className="fw-bold">{user.name}</div>
                      <small className="text-muted">{user.email}</small>
                      <div className="mt-1">
                        <span className="badge bg-primary text-uppercase" style={{ fontSize: '10px' }}>{user.role}</span>
                      </div>
                    </div>
                    </li>
                  <li><hr className="dropdown-divider border-secondary" /></li>
                  <li>
                    <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="dropdown-item text-white hover-bg-dark rounded">
                      Dashboard
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider border-secondary" /></li>
                  <li>
                    <button className="dropdown-item text-danger d-flex align-items-center gap-2 hover-bg-dark rounded" onClick={logout}>
                      <LogOut size={16} /> Logout
                    </button>
                  </li>
                </ul>
              </li>
            ) : (
              <li className="nav-item">
                <Link to="/" className="btn glow-btn btn-sm px-3 d-flex align-items-center gap-2">
                  <LogIn size={16} /> Login
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;


          