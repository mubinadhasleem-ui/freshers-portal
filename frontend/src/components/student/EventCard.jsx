import React from 'react';
import { Calendar, MapPin, Clock, Sparkles } from 'lucide-react';
const EventCard = ({ event, isRecommended, onRegister }) => {
  const { title, description, date, time, location, category } = event;
  return (
    <div className={`card glass-panel glass-panel-hover h-100 border-opacity-25 ${
      isRecommended ? 'border-info' : 'border-secondary'
    }`} style={{ overflow: 'hidden' }}>
      {isRecommended && (
        <div className="bg-info-subtle border-bottom border-info text-info py-2 px-3 d-flex align-items-center gap-2" style={{ fontSize: '13px', fontWeight: 600 }}>
          <Sparkles size={14} className="animate-pulse-glow" />
          <span>Gemini Smart Match (Based on your interests)</span>
        </div>
      )}
      
      <div className="card-body d-flex flex-column p-4">
        <span className="badge bg-secondary-subtle text-muted text-uppercase mb-2 align-self-start" style={{ fontSize: '11px', letterSpacing: '0.5px' }}>
          {category || 'Campus'}
        </span>
        <h4 className="card-title text-white fw-bold mb-3">{title}</h4>
        <p className="card-text text-muted mb-4 flex-grow-1" style={{ fontSize: '14px', lineHeight: '1.6' }}>
          {description}
        </p>
         <div className="d-flex flex-column gap-2 mb-4 text-muted" style={{ fontSize: '13px' }}>
          <div className="d-flex align-items-center gap-2">
            <Calendar size={15} className="text-info" />
            <span>{new Date(date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <Clock size={15} className="text-info" />
            <span>{time}</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <MapPin size={15} className="text-info" />
            <span>{location}</span>
          </div>
        </div>
        <button 
          className={`btn w-100 ${isRecommended ? 'glow-btn' : 'outline-glow-btn'}`}
          onClick={() => onRegister(event)}
        >
          RSVP / Register
        </button>
      </div>
    </div>
  );
};
export default EventCard;
