import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Megaphone, MapPin, Compass, Bot, Check, ArrowRight } from 'lucide-react';
const Home = () => {
  const { user, updateInterests } = useAuth();
  const [selectedInterests, setSelectedInterests] = useState(user?.interests || []);
  const [showSavedToast, setShowSavedToast] = useState(false);
  const interestOptions = [
    { id: 'tech', label: 'Tech & Coding 💻' },
    { id: 'sports', label: 'Sports & Athletics ⚽' },
    { id: 'music', label: 'Music & Singing 🎵' },
    { id: 'cultural', label: 'Arts & Cultural 🎨' }
  ];
  const handleInterestToggle = (interestId) => {
    if (selectedInterests.includes(interestId)) {
      setSelectedInterests(selectedInterests.filter(id => id !== interestId));
    } else {
      setSelectedInterests([...selectedInterests, interestId]);
    }
  };
  const handleSaveInterests = () => {
    updateInterests(selectedInterests);
    setShowSavedToast(true);
    setTimeout(() => setShowSavedToast(false), 3000);
  };
  const mockAnnouncements = [
    { id: 1, title: 'Freshers Welcome Party Scheduled!', date: 'July 20, 2026', type: 'event' },
    { id: 2, title: 'Document Verification Timeline Extended', date: 'July 19, 2026', type: 'alert' },
    { id: 3, title: 'Sports Club Tryouts Open next week', date: 'July 18, 2026', type: 'info' }
  ];
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      {/* Hero Welcome banner */}
      <div className="card glass-panel border-0 mb-4 bg-gradient-to-r p-4 p-md-5 overflow-hidden position-relative">
        <div className="position-absolute top-0 end-0 opacity-10" style={{ transform: 'translate(20%, -20%)' }}>
          <Compass size={300} />
        </div>
        <div className="row align-items-center position-relative" style={{ zIndex: 1 }}>
          <div className="col-lg-7 text-center text-lg-start mb-4 mb-lg-0">
             <span className="badge bg-primary text-uppercase px-3 py-2 mb-3" style={{ letterSpacing: '1px' }}>Welcome Class of 2026</span>
            <h1 className="display-4 fw-extrabold text-white mb-3" style={{ lineHeight: '1.2' }}>
              Your Central Campus Gateway, <br />
              <span className="gradient-card-header">Powered by Gemini AI</span>
            </h1>
            <p className="text-muted fs-5 mb-4 max-w-600">
              Welcome to college life! FreshLink AI simplifies your transition, offering smart event recommendations, registration paths, club details, and 24/7 AI-guided answers to your queries.
            </p>
            <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
              <Link to="/registration" className="btn glow-btn btn-lg d-flex align-items-center gap-2">
                Get Started <ArrowRight size={18} />
              </Link>
              <Link to="/chatbot" className="btn outline-glow-btn btn-lg d-flex align-items-center gap-2">
                <Bot size={18} /> Chat with Gemini
              </Link>
            </div>
          </div>
           <div className="col-lg-5 text-center">
            {/* AI-Generated Welcome Poster */}
            <div className="position-relative d-inline-block shadow-lg rounded-4 overflow-hidden border border-secondary border-opacity-50" style={{ maxWidth: '320px' }}>
              <img 
                src="/freshers-poster.jpg" 
                alt="Freshers Welcome Party Poster" 
                className="img-fluid w-100 object-fit-cover" 
                style={{ maxHeight: '420px' }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/600x800/111827/FFF?text=Welcome+Freshers+Party';
                }}
              />
              <div className="position-absolute bottom-0 start-0 w-100 bg-dark bg-opacity-75 p-2 text-center text-white small">
                ✨ AI-Generated Party Poster
              </div>
            </div>
          </div>
        </div>
      </div>
       <div className="row g-4">
        {/* Interests customization */}
        <div className="col-lg-7">
          <div className="card glass-panel border-secondary border-opacity-25 p-4 h-100">
            <h3 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
              🎯 Customize Your Experience
            </h3>
            <p className="text-muted mb-4">
              Select your academic and extra-curricular preferences. Our smart event assistant uses these tags to recommend matching activities!
            </p>
            
            <div className="d-flex flex-wrap gap-2.5 mb-4">
              {interestOptions.map((opt) => {
                const isSelected = selectedInterests.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    className={`btn rounded-pill px-4 py-2 text-nowrap transition-all ${
                      isSelected 
                        ? 'btn-info text-dark fw-bold border-info' 
                        : 'btn-outline-secondary text-white-50 border-secondary border-opacity-50'
                    }`}
                     onClick={() => handleInterestToggle(opt.id)}
                  >
                    <div className="d-flex align-items-center gap-2">
                      {isSelected && <Check size={16} />}
                      <span>{opt.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="d-flex align-items-center gap-3">
              <button 
                className="btn glow-btn btn-sm px-4"
                onClick={handleSaveInterests}
              >
                Save Preferences
              </button>
              {showSavedToast && (
                <span className="text-success small fw-bold">✓ Preferences saved! Event cards will adapt.</span>
              )}
            </div>
             <div className="row g-3 mt-4 pt-3 border-top border-secondary">
              <div className="col-sm-6">
                <div className="p-3 bg-dark bg-opacity-30 rounded-3 border border-secondary border-opacity-20">
                  <h6 className="text-info fw-bold mb-1">📅 Smart Events</h6>
                  <p className="text-muted small mb-0">Tags filter events you are highly likely to enjoy.</p>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="p-3 bg-dark bg-opacity-30 rounded-3 border border-secondary border-opacity-20">
                  <h6 className="text-info fw-bold mb-1">🤖 Custom Recommendations</h6>
                  <p className="text-muted small mb-0">Our chatbot adapts replies to match your selected domains.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
         {/* Live Announcements */}
        <div className="col-lg-5">
          <div className="card glass-panel border-secondary border-opacity-25 p-4 h-100">
            <div className="d-flex align-items-center justify-content-between mb-4">
              <h3 className="text-white fw-bold mb-0 d-flex align-items-center gap-2">
                <Megaphone className="text-warning animate-pulse-glow" size={24} /> Announcements
              </h3>
              <Link to="/announcements" className="text-info text-decoration-none small hover-text-white">View All</Link>
            </div>
            <div className="d-flex flex-column gap-3">
              {mockAnnouncements.map((ann) => (
                <div 
                  key={ann.id} 
                  className="p-3 rounded-3 border border-secondary border-opacity-20 bg-dark bg-opacity-20 hover-bg-dark transition-all"
                >
                  <div className="d-flex justify-content-between align-items-start mb-2">
                     <span className={`badge ${
                      ann.type === 'event' ? 'bg-primary' : ann.type === 'alert' ? 'bg-danger' : 'bg-secondary'
                    } text-capitalize`} style={{ fontSize: '10px' }}>
                      {ann.type}
                    </span>
                    <small className="text-muted">{ann.date}</small>
                  </div>
                  <h6 className="text-white mb-0 fw-bold">{ann.title}</h6>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Home;
          