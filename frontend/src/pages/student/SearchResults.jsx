import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Search, Calendar, Users, GraduationCap, ArrowRight } from 'lucide-react';
const SearchResults = () => {
  const location = useLocation();
  const getQuery = () => new URLSearchParams(location.search).get('query') || '';
  const query = getQuery();
  const [results, setResults] = useState({ events: [], clubs: [], faculty: [] });
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    // Perform search across mock datasets
    const performSearch = () => {
      setLoading(true);
      if (!query) {
        setResults({ events: [], clubs: [], faculty: [] });
        setLoading(false);
        return;
      }
       const mockEvents = [
        { id: 1, title: 'Freshers Welcome Party 2026', location: 'OAT Auditorium', category: 'cultural' },
        { id: 2, title: 'Annual Hackathon Launchpad', location: 'Block C Lab 3', category: 'tech' },
        { id: 3, title: 'Freshers Football Tryouts', location: 'Main Sports Arena', category: 'sports' }
      ];
      const mockClubs = [
        { id: 1, name: 'Athletics & Track Club', category: 'Sports' },
        { id: 2, name: 'Cricket Club', category: 'Sports' },
        { id: 3, name: 'Coding & Robotics Club', category: 'Tech' },
        { id: 4, name: 'Drama & Theatre Society', category: 'Cultural' }
      ];
      const mockFaculty = [
        { id: 1, name: 'Dr. Evelyn Thomas', designation: 'Head of Department', department: 'Computer Science' },
        { id: 2, name: 'Prof. Marcus Vance', designation: 'Assistant Professor', department: 'Computer Science' },
        { id: 3, name: 'Dr. Sarah Jenkins', designation: 'Associate Professor', department: 'Electronics' }
      ];
      const q = query.toLowerCase();
       const matchedEvents = mockEvents.filter(e => 
        e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q)
      );
      const matchedClubs = mockClubs.filter(c => 
        c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
      );
      const matchedFaculty = mockFaculty.filter(f => 
        f.name.toLowerCase().includes(q) || f.department.toLowerCase().includes(q) || f.designation.toLowerCase().includes(q)
      );
      setResults({ events: matchedEvents, clubs: matchedClubs, faculty: matchedFaculty });
      setLoading(false);
    };
    performSearch();
  }, [query]);
  const totalMatches = results.events.length + results.clubs.length + results.faculty.length;
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="mb-4">
        <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
          <Search size={28} className="text-info" /> Global Search Results
        </h2>
        <p className="text-muted mb-0">Showing matches for query: <strong className="text-white">"{query}"</strong></p>
      </div>
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-info" role="status"></div>
        </div>
      ) : totalMatches > 0 ? (
        <div className="row g-4">
          {/* Events Matches */}
          {results.events.length > 0 && (
            <div className="col-12">
              <div className="card glass-panel border-secondary border-opacity-25 p-4">
                <h4 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
                  <Calendar className="text-info" size={20} /> Campus Events ({results.events.length})
                </h4>
                <div className="list-group list-group-flush bg-transparent">
                    {results.events.map(evt => (
                    <Link key={evt.id} to="/events" className="list-group-item bg-transparent text-white-50 border-secondary border-opacity-20 d-flex justify-content-between align-items-center py-3 px-0 hover-text-white text-decoration-none">
                      <div>
                        <div className="fw-semibold text-white">{evt.title}</div>
                        <small className="text-muted">Venue: {evt.location}</small>
                      </div>
                      <ArrowRight size={16} className="text-info" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
          {/* Clubs Matches */}
          {results.clubs.length > 0 && (
            <div className="col-12">
              <div className="card glass-panel border-secondary border-opacity-25 p-4">
                <h4 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
                  <Users className="text-info" size={20} /> Student Clubs & Sports ({results.clubs.length})
                </h4>
                 <div className="list-group list-group-flush bg-transparent">
                  {results.clubs.map(club => (
                    <Link key={club.id} to="/clubs" className="list-group-item bg-transparent text-white-50 border-secondary border-opacity-20 d-flex justify-content-between align-items-center py-3 px-0 hover-text-white text-decoration-none">
                      <div>
                        <div className="fw-semibold text-white">{club.name}</div>
                        <small className="text-muted">Category: {club.category}</small>
                      </div>
                      <ArrowRight size={16} className="text-info" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
          {/* Faculty Matches */}
          {results.faculty.length > 0 && (
            <div className="col-12">
              <div className="card glass-panel border-secondary border-opacity-25 p-4">
                <h4 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
                     <GraduationCap className="text-info" size={20} /> Faculty Members ({results.faculty.length})
                </h4>
                <div className="list-group list-group-flush bg-transparent">
                  {results.faculty.map(fac => (
                    <Link key={fac.id} to="/faculty" className="list-group-item bg-transparent text-white-50 border-secondary border-opacity-20 d-flex justify-content-between align-items-center py-3 px-0 hover-text-white text-decoration-none">
                      <div>
                        <div className="fw-semibold text-white">{fac.name}</div>
                        <small className="text-muted">{fac.designation} • {fac.department}</small>
                      </div>
                      <ArrowRight size={16} className="text-info" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
          <div className="card glass-panel border-secondary border-opacity-25 p-5 text-center text-muted">
          No records matching your search query were found. Try another search.
        </div>
      )}
    </div>
  );
};
export default SearchResults;
                
                  