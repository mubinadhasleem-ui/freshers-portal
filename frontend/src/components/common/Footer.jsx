import React from 'react';
import { Bot } from 'lucide-react';
const Footer = () => {
  return (
    <footer className="footer mt-auto py-3 bg-dark border-top border-secondary glass-panel px-4">
      <div className="container-fluid">
        <div className="row align-items-center text-center text-md-start">
          <div className="col-md-6 d-flex align-items-center justify-content-center justify-content-md-start gap-2 mb-2 mb-md-0">
            <Bot size={18} className="text-info" />
            <span className="text-muted small">
              © {new Date().getFullYear()} <span className="text-white fw-bold">FreshLink AI</span>. Built with Google Gemini API & React.
            </span>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <span className="text-muted small gap-3 d-inline-flex">
              <a href="#about" className="text-muted text-decoration-none hover-text-white">About Us</a>
              <span>•</span>
              <a href="#help" className="text-muted text-decoration-none hover-text-white">Help Desk</a>
              <span>•</span>
              <a href="#policy" className="text-muted text-decoration-none hover-text-white">Privacy Policy</a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;