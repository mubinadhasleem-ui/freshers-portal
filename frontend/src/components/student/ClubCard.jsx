import React from 'react';
import { Users, Mail, Trophy, Award } from 'lucide-react';
const ClubCard = ({ club, onJoin }) => {
  const { name, description, category, email, achievements } = club;
  const isSportsClub = category?.toLowerCase().includes('sport') || category?.toLowerCase().includes('athletics');
  return (
    <div className="card glass-panel glass-panel-hover h-100 border-secondary border-opacity-25" style={{ overflow: 'hidden' }}>
      <div className="card-body d-flex flex-column p-4">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <span className={`badge ${isSportsClub ? 'bg-success text-white' : 'bg-primary text-white'} text-uppercase`} style={{ fontSize: '11px' }}>
            {isSportsClub ? 'Sports Club 🏆' : category || 'Cultural'}
          </span>
          <Users size={18} className="text-muted" />
        </div>
        
        <h4 className="card-title text-white fw-bold mb-2">{name}</h4>
        <p className="card-text text-muted mb-4 flex-grow-1" style={{ fontSize: '14px', lineHeight: '1.6' }}>
          {description}
        </p>
        {achievements && achievements.length > 0 && (
          <div className="mb-4">
            <div className="text-muted small fw-bold mb-2 d-flex align-items-center gap-1">
              <Award size={14} className="text-warning" /> Achievements:
            </div>
            <ul className="list-unstyled ps-0 mb-0 small text-muted">
              {achievements.map((ach, idx) => (
                <li key={idx} className="mb-1 d-flex align-items-center gap-2">
                  <Trophy size={12} className="text-warning" />
                  <span>{ach}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="d-flex align-items-center gap-2 mb-4 text-muted small">
          <Mail size={14} className="text-info" />
          <span>Contact: <a href={`mailto:${email}`} className="text-info text-decoration-none">{email}</a></span>
        </div>
        <button 
          className="btn outline-glow-btn w-100"
          onClick={() => onJoin(club)}
        >
          Join Club
        </button>
      </div>
    </div>
  );
};
export default ClubCard;
