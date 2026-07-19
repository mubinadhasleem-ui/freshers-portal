import React, { useState, useEffect } from 'react';
import { Megaphone, Search, Bell } from 'lucide-react';
import API from '../../services/api';
const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  useEffect(() => {
    const loadAnnouncements = async () => {
      try {
        const response = await API.get('/announcements');
        setAnnouncements(response.data);
      } catch (err) {
        // Fallback
        const mockAnnouncements = [
          { id: 1, title: 'Freshers Welcome Party Scheduled!', content: 'We are thrilled to welcome all first-year students to the Freshers Welcome Party on July 28, 2026. The venue is Open Air Theatre (OAT) starting at 6:00 PM. Don\'t forget to carry your welcome flyer code.', date: '2026-07-18', type: 'events' },
          { id: 2, title: 'Tuition Fee Payment Date Extended', content: 'In light of network queries raised by students, the last date to complete online registration fee payments is extended to July 25, 2026.', date: '2026-07-17', type: 'academic' },
          { id: 3, title: 'Sports Club Tryouts Open next week', content: 'Cricket, Football, Basketball, and Volleyball trials commence on July 25 at the sports pavilion. Please register your details in the Clubs page.', date: '2026-07-16', type: 'sports' },
          { id: 4, title: 'Hostel Allotment List (Batch 1)', content: 'The allotment list for hostel accommodation block A & B has been declared. Check the student dashboard/portal links to download your letter.', date: '2026-07-15', type: 'alerts' }
        ];
         setAnnouncements(mockAnnouncements);
      }
    };
    loadAnnouncements();
  }, []);
  const filtered = announcements.filter((ann) => {
    const matchesType = filterType === 'all' || ann.type === filterType;
    const matchesSearch = ann.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          ann.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <Megaphone size={28} className="text-info" /> Campus Announcements
          </h2>
          <p className="text-muted mb-0">Official updates from dean, administration, faculty, and sports heads.</p>
        </div>
        
        {/* Search */}
        <div className="position-relative" style={{ maxWidth: '300px', width: '100%' }}>
          <input
             type="text"
            placeholder="Search news..."
            className="form-control glass-input ps-4"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <div className="row g-4">
        {/* Filter left sidebar */}
        <div className="col-lg-3">
          <div className="card glass-panel border-secondary border-opacity-25 p-3">
            <h6 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
              <Bell size={16} /> Filter Categories
            </h6>
            <div className="nav flex-column gap-1">
              {['all', 'academic', 'alerts', 'sports', 'events'].map((type) => (
                <button
                  key={type}
                  className={`btn text-start text-capitalize btn-sm py-2 px-3 rounded ${
                     filterType === type 
                      ? 'btn-info text-dark fw-bold' 
                      : 'btn-outline-secondary border-0 text-white-50 hover-bg-dark'
                  }`}
                  onClick={() => setFilterType(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>
        {/* Timeline content list */}
        <div className="col-lg-9">
          <div className="d-flex flex-column gap-3">
            {filtered.length > 0 ? (
              filtered.map((ann) => (
                <div key={ann.id} className="card glass-panel border-secondary border-opacity-25 p-4">
                  <div className="d-flex justify-content-between align-items-start mb-2.5">
                    <span className={`badge ${
                      ann.type === 'alerts' ? 'bg-danger' : ann.type === 'events' ? 'bg-primary' : ann.type === 'sports' ? 'bg-success' : 'bg-secondary'
                    } text-capitalize`} style={{ fontSize: '11px' }}>
                      {ann.type}
                    </span>
                     <small className="text-muted">{new Date(ann.date).toLocaleDateString()}</small>
                  </div>
                  <h4 className="text-white fw-bold mb-2">{ann.title}</h4>
                  <p className="text-muted small mb-0" style={{ lineHeight: '1.6', fontSize: '14px' }}>
                    {ann.content}
                  </p>
                </div>
              ))
            ) : (
              <div className="text-center text-muted py-5 glass-panel border-secondary border-opacity-10">
                No announcements found matching description.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Announcements;