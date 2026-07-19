import React from 'react';
import { Mail, Phone, MapPin, CalendarDays, User } from 'lucide-react';
const FacultyCard = ({ faculty }) => {
  const { name, designation, department, officeRoom, email, phone, officeHours, imageUrl } = faculty;
  return (
    <div className="card glass-panel glass-panel-hover h-100 border-secondary border-opacity-25" style={{ overflow: 'hidden' }}>
      <div className="card-body p-4">
        <div className="d-flex align-items-center gap-3 mb-4">
          <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center border border-secondary" style={{ width: '64px', height: '64px', overflow: 'hidden' }}>
            {imageUrl ? (
              <img src={imageUrl} alt={name} className="w-100 h-100 object-fit-cover" />
            ) : (
              <User size={32} className="text-muted" />
            )}
          </div>
          <div>
            <h5 className="text-white fw-bold mb-1">{name}</h5>
            <div className="text-info small">{designation}</div>
            <div className="text-muted small">{department}</div>
          </div>
        </div>
        <div className="d-flex flex-column gap-2 text-muted" style={{ fontSize: '13px' }}>
          <div className="d-flex align-items-center gap-2">
            <MapPin size={14} className="text-info" />
            <span>Office: Room {officeRoom}</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <Mail size={14} className="text-info" />
            <span><a href={`mailto:${email}`} className="text-muted text-decoration-none hover-text-white">{email}</a></span>
          </div>
           {phone && (
            <div className="d-flex align-items-center gap-2">
              <Phone size={14} className="text-info" />
              <span>{phone}</span>
            </div>
          )}
          {officeHours && (
            <div className="d-flex align-items-center gap-2 mt-2 pt-2 border-top border-secondary">
              <CalendarDays size={14} className="text-warning" />
              <span>Consult Hours: <strong className="text-white">{officeHours}</strong></span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default FacultyCard;