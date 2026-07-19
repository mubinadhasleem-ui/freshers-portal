import React, { useState, useEffect } from 'react';
import ClubCard from '../../components/student/ClubCard';
import { Users, Info } from 'lucide-react';
import API from '../../services/api';
const Clubs = () => {
  const [clubs, setClubs] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [joinedClubs, setJoinedClubs] = useState([]);
  useEffect(() => {
    const loadClubs = async () => {
      try {
        const response = await API.get('/clubs');
        setClubs(response.data);
      } catch (err) {
        console.warn('Backend offline, using fallback mock clubs dataset');
        const mockClubs = [
          { id: 1, name: 'Athletics & Track Club', description: 'Train and compete in track events. Open to all sprinters, jumpers, and runners.', category: 'Sports', email: 'athletics@college.edu', achievements: ['Gold Medalists in Inter-University Meet 2025', 'Weekly campus fitness bootcamps'] },
          { id: 2, name: 'Cricket Club', description: 'The official college cricket team. Participates in inter-collegiate tournaments, practice nets twice a week.', category: 'Sports', email: 'cricket@college.edu', achievements: ['State Tournament Runners Up 2025'] },
           { id: 3, name: 'Coding & Robotics Club', description: 'Dive deep into algorithms, competitive programming, and robotics hardware workshops.', category: 'Tech', email: 'robotics@college.edu', achievements: ['Smart India Hackathon winners 2024'] },
          { id: 4, name: 'Drama & Theatre Society', description: 'Express yourself on stage through street plays, mime, drama, and scriptwriting.', category: 'Cultural', email: 'theatre@college.edu', achievements: ['Best Play Award at City Fest'] },
          { id: 5, name: 'Campus Basketball Team', description: 'Coached training sessions for men and women teams. Matches held on the campus courts.', category: 'Sports', email: 'basketball@college.edu', achievements: ['District Cup Champions'] }
        ];
        setClubs(mockClubs);
      }
    };
    loadClubs();
    setJoinedClubs(JSON.parse(localStorage.getItem('joined_clubs') || '[]'));
  }, []);
  const handleJoinClub = (club) => {
    if (joinedClubs.includes(club.id)) {
      alert(`You have already submitted a join request for: ${club.name}`);
      return;
    }
     const updated = [...joinedClubs, club.id];
    localStorage.setItem('joined_clubs', JSON.stringify(updated));
    setJoinedClubs(updated);
    alert(`Request Sent! The ${club.name} coordinator will contact you via email (${club.email}) for onboarding.`);
  };
  const filteredClubs = clubs.filter(club => {
    if (activeTab === 'all') return true;
    if (activeTab === 'sports') return club.category?.toLowerCase().includes('sport');
    if (activeTab === 'cultural') return club.category?.toLowerCase().includes('cultur') || club.category?.toLowerCase().includes('drama');
    return true;
  });
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <Users size={28} className="text-info" /> Clubs & Sports Associations
          </h2>
          <p className="text-muted mb-0">Discover extra-curricular clubs, technical societies, and details on sports teams.</p>
        </div>
        </div>
      <div className="alert bg-secondary bg-opacity-20 border border-secondary border-opacity-30 d-flex align-items-center gap-2.5 p-3 mb-4 rounded-3 text-white-50">
        <Info size={18} className="text-info" />
        <span className="small">Joining clubs is a great way to earn extra-curricular credits and build your social circle!</span>
      </div>
      {/* Tabs */}
      <div className="btn-group mb-4" role="group">
        <button 
          className={`btn btn-sm btn-outline-secondary ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All Clubs
        </button>
        <button 
          className={`btn btn-sm btn-outline-secondary ${activeTab === 'sports' ? 'active' : ''}`}
          onClick={() => setActiveTab('sports')}
        >
          Sports & Athletics ⚽
        </button>
        <button 
                      className={`btn btn-sm btn-outline-secondary ${activeTab === 'cultural' ? 'active' : ''}`}
          onClick={() => setActiveTab('cultural')}
        >
          Cultural & Drama 🎭
        </button>
      </div>
      {/* Grid */}
      <div className="row g-4">
        {filteredClubs.map((club) => (
          <div key={club.id} className="col-md-6 col-lg-4">
            <ClubCard club={club} onJoin={handleJoinClub} />
          </div>
        ))}
      </div>
    </div>
  );
};
export default Clubs;
