import React, { useState, useEffect } from 'react';
import { Settings, Users, Calendar, MessageSquare, AlertCircle, Compass } from 'lucide-react';
import API from '../../services/api';
const AdminDashboard = () => {
  const [stats, setStats] = useState({
    studentsCount: 142,
    eventsCount: 5,
    clubsCount: 5,
    complaintsCount: 0,
  });
  useEffect(() => {
    // Attempt stats calculations
    const loadStats = async () => {
      try {
        const response = await API.get('/admin/stats');
        setStats(response.data);
      } catch (err) {
        // Fallback: calculate complaints count from local mock database
        const localComplaints = JSON.parse(localStorage.getItem('mock_complaints') || '[]');
        const pendingCount = localComplaints.filter(c => c.status !== 'resolved').length;
        setStats(prev => ({ ...prev, complaintsCount: pendingCount }));
      }
    };
    loadStats();
  }, []);
  const metricCards = [
    { label: 'Total Freshers', value: stats.studentsCount, icon: Users, color: 'text-primary' },
    { label: 'Upcoming Events', value: stats.eventsCount, icon: Calendar, color: 'text-info' },
    { label: 'Registered Clubs', value: stats.clubsCount, icon: Compass, color: 'text-success' },
    { label: 'Pending Complaints', value: stats.complaintsCount, icon: MessageSquare, color: 'text-warning' }
  ];
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <Settings size={28} className="text-info" /> Administrative Console
          </h2>
          <p className="text-muted mb-0">Monitor campus student enrollments, system events, and student complaints.</p>
        </div>
      </div>
      <div className="row g-4 mb-4">
        {metricCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className="col-sm-6 col-lg-3">
              <div className="card glass-panel border-secondary border-opacity-25 p-4 h-100 d-flex flex-row align-items-center justify-content-between">
                <div>
                  <small className="text-muted text-uppercase d-block mb-1">{card.label}</small>
                  <h2 className="text-white fw-bold mb-0">{card.value}</h2>
                </div>
                <div className={`p-3 rounded bg-secondary bg-opacity-25 ${card.color}`}>
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
       </div>
      <div className="row g-4">
        {/* System Activity */}
        <div className="col-lg-7">
          <div className="card glass-panel border-secondary border-opacity-25 p-4 h-100">
            <h5 className="text-white fw-bold mb-4">Onboarding Verification Status</h5>
            
            <div className="d-flex flex-column gap-3">
              <div>
                <div className="d-flex justify-content-between text-muted small mb-1">
                  <span>Tuition Fees Settled</span>
                  <span className="text-white fw-bold">92%</span>
                </div>
                <div className="progress bg-secondary bg-opacity-20" style={{ height: '8px' }}>
                  <div className="progress-bar bg-success" style={{ width: '92%' }}></div>
                </div>
              </div>
                <div>
                <div className="d-flex justify-content-between text-muted small mb-1">
                    <span>Certificate Documents Uploaded</span>
                  <span className="text-white fw-bold">81%</span>
                </div>
                <div className="progress bg-secondary bg-opacity-20" style={{ height: '8px' }}>
                  <div className="progress-bar bg-info" style={{ width: '81%' }}></div>
                </div>
              </div>
              <div>
                <div className="d-flex justify-content-between text-muted small mb-1">
                  <span>Hostel Rooms Booked</span>
                  <span className="text-white fw-bold">74%</span>
                </div>
                <div className="progress bg-secondary bg-opacity-20" style={{ height: '8px' }}>
                  <div className="progress-bar bg-primary" style={{ width: '74%' }}></div>
                </div>
              </div>
              <div>
                <div className="d-flex justify-content-between text-muted small mb-1">
                  <span>Biometric Physical Verification</span>
                  <span className="text-white fw-bold">48%</span>
                </div>
                <div className="progress bg-secondary bg-opacity-20" style={{ height: '8px' }}>
                  <div className="progress-bar bg-warning" style={{ width: '48%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Quick Tips */}
        <div className="col-lg-5">
          <div className="card glass-panel border-secondary border-opacity-25 p-4 h-100">
            <h5 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
              <AlertCircle className="text-info" size={18} /> Admin Quick Actions
            </h5>
            <p className="text-muted small mb-4">
              Access other tabs using the sidebar menu to update orientation timeslots, reply to student hostel issues, or send broadcast banners.
            </p>
            <div className="d-flex flex-column gap-2">
              <a href="/admin/events" className="btn outline-glow-btn btn-sm text-start py-2 px-3">📅 Add Upcoming Campus Event</a>
              <a href="/admin/complaints" className="btn outline-glow-btn btn-sm text-start py-2 px-3">💬 View & Resolve Student Complaints</a>
              <a href="/admin/announcements" className="btn outline-glow-btn btn-sm text-start py-2 px-3">📢 Broadcast Campus Alerts</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AdminDashboard;
