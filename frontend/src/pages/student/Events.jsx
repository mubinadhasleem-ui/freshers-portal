import React, { useState, useEffect } from 'react';
import EventCard from '../../components/student/EventCard';
import { useAuth } from '../../context/AuthContext';
import { Calendar, Search } from 'lucide-react';
import API from '../../services/api';
const Events = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [registeredEvents, setRegisteredEvents] = useState([]);
  // Fetch events list
  useEffect(() => {
    const loadEvents = async () => {
      try {
        const response = await API.get('/events');
        setEvents(response.data);
      } catch (err) {
        console.warn('Backend offline, loading mock campus events', err);
        // Fallback mocks
        const mockEvents = [
             { id: 1, title: 'Freshers Welcome Party 2026', description: 'Join us for an epic night of music, dances, networking, and food! Bring your ID cards.', date: '2026-07-28', time: '6:00 PM - 10:00 PM', location: 'OAT Auditorium', category: 'cultural' },
          { id: 2, title: 'Annual Hackathon Launchpad', description: '48-hour team coding marathon for freshers. Exciting prizes and mentorship opportunities.', date: '2026-08-05', time: '9:00 AM onwards', location: 'Block C Lab 3', category: 'tech' },
          { id: 3, title: 'Freshers Football Tryouts', description: 'Showcase your football skills. Selection for varsity representation in college leagues.', date: '2026-07-25', time: '4:00 PM - 6:30 PM', location: 'Main Sports Arena', category: 'sports' },
          { id: 4, title: 'Academic Induction & Orientation', description: 'Dean briefing on credits system, attendance policies, and exam rules.', date: '2026-07-22', time: '10:00 AM - 12:30 PM', location: 'Convocation Hall', category: 'orientation' },
          { id: 5, title: 'Music & Jam Session', description: 'Live instruments, jamming, and singing on stage. Open mic for all new students.', date: '2026-07-30', time: '5:30 PM - 8:00 PM', location: 'Campus Cafe Lawn', category: 'music' }
        ];
        setEvents(mockEvents);
      }
    };
    loadEvents();
    // Load registered RSVPs
    setRegisteredEvents(JSON.parse(localStorage.getItem('registered_events') || '[]'));
  }, []);
  const handleRegisterEvent = (event) => {
    if (registeredEvents.includes(event.id)) {
      alert(`You have already RSVP'd for: ${event.title}`);
      return;
    }
    const updated = [...registeredEvents, event.id];
    localStorage.setItem('registered_events', JSON.stringify(updated));
    setRegisteredEvents(updated);
    alert(`Success! RSVP confirmed for: ${event.title}. Details sent to your email.`);
  };
  const categories = ['all', 'orientation', 'tech', 'sports', 'music', 'cultural'];
  // Filter events
  const filteredEvents = events.filter((evt) => {
    const matchesCategory = activeCategory === 'all' || evt.category?.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = evt.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          evt.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <Calendar size={28} className="text-info" /> Campus Events Calendar
          </h2>
          <p className="text-muted mb-0">Browse and RSVP for upcoming orientations, hackathons, sports trials, and cultural fests.</p>
        </div>
        
        {/* Search */}
        <div className="position-relative" style={{ maxWidth: '300px', width: '100%' }}>
          <input
            type="text"
            placeholder="Search events..."
            className="form-control glass-input ps-4"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
       {/* Category filters */}
      <div className="d-flex gap-2 overflow-x-auto mb-4 pb-2" style={{ scrollbarWidth: 'none' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`btn btn-sm px-3 text-capitalize rounded-pill ${
              activeCategory === cat 
                ? 'btn-info text-dark fw-bold border-info' 
                : 'btn-outline-secondary text-white border-secondary border-opacity-40'
            }`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      {/* Events Grid */}
      <div className="row g-4">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((evt) => {
            // Personalization: check if event category matches student interests
            const isRecommended = user?.interests?.includes(evt.category?.toLowerCase());
            return (
              <div key={evt.id} className="col-md-6 col-lg-4">
                <EventCard 
                  event={evt} 
                  isRecommended={isRecommended} 
                  onRegister={handleRegisterEvent} 
                />
              </div>
            );
          })
        ) : (
          <div className="col-12 text-center text-muted py-5 glass-panel border-secondary border-opacity-10">
            No events found matching current criteria.
          </div>
        )}
      </div>
    </div>
  );
};
export default Events;