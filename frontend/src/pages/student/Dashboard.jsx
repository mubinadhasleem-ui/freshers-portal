import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MessageSquare, AlertCircle, FileText, Send, User, CheckCircle, Clock } from 'lucide-react';
import API from '../../services/api';
const Dashboard = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  // Fetch student complaints
  const fetchComplaints = async () => {
    try {
      const response = await API.get('/student/complaints');
      setComplaints(response.data);
    } catch (err) {
      console.warn('Failed to fetch complaints, using mock database', err);
      // Fallback mocks
      const localMocks = JSON.parse(localStorage.getItem('mock_complaints') || '[]');
      setComplaints(localMocks);
    }
  };
   useEffect(() => {
    fetchComplaints();
  }, []);
  const handleComplaintSubmit = async (e) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) return;
    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const payload = { subject, description };
      await API.post('/student/complaints', payload);
      setSuccessMsg('Complaint registered successfully! The admin team will review it.');
      setSubject('');
      setDescription('');
      fetchComplaints();
    } catch (err) {
      console.warn('Backend offline, saving complaint locally:', err);
      const newMock = {
        id: 'CMP-' + Math.floor(Math.random() * 9000 + 1000),
        subject,
        description,
         status: 'pending',
        createdAt: new Date().toISOString(),
        studentName: user?.name || 'Anonymous Student',
        studentEmail: user?.email || 'fresh@college.edu',
        adminRemarks: null
      };
      const localMocks = JSON.parse(localStorage.getItem('mock_complaints') || '[]');
      const updated = [newMock, ...localMocks];
      localStorage.setItem('mock_complaints', JSON.stringify(updated));
      setComplaints(updated);
      setSuccessMsg('Complaint registered successfully (Saved locally for demo)!');
      setSubject('');
      setDescription('');
    } finally {
      setSubmitting(false);
    }
  };
  const statusIcons = {
    pending: <AlertCircle size={16} className="text-warning animate-pulse-glow" />,
    investigating: <Clock size={16} className="text-info" />,
    resolved: <CheckCircle size={16} className="text-success" />,
  };
   const statusBadges = {
    pending: 'badge bg-warning-subtle text-warning',
    investigating: 'badge bg-info-subtle text-info',
    resolved: 'badge bg-success-subtle text-success',
  };
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1">Student Dashboard</h2>
          <p className="text-muted mb-0">Welcome back, {user?.name || 'Freshman'}</p>
        </div>
      </div>
      <div className="row g-4">
        {/* Profile Card & Info */}
        <div className="col-lg-4">
          <div className="card glass-panel border-secondary border-opacity-25 p-4 mb-4">
            <div className="text-center mb-4">
              <div className="rounded-circle bg-secondary d-inline-flex align-items-center justify-content-center border border-secondary mb-3" style={{ width: '80px', height: '80px' }}>
                <User size={40} className="text-white-50" />
              </div>
               <h4 className="text-white fw-bold mb-1">{user?.name}</h4>
              <p className="text-muted small mb-2">{user?.email}</p>
              <span className="badge bg-primary text-uppercase px-2.5 py-1">Freshman Student</span>
            </div>
            <div className="border-top border-secondary pt-3">
              <h6 className="text-muted small text-uppercase mb-2 fw-bold">Tracked Interests</h6>
              <div className="d-flex flex-wrap gap-1.5">
                {user?.interests && user.interests.length > 0 ? (
                  user.interests.map((int) => (
                    <span key={int} className="badge bg-secondary border border-secondary text-capitalize px-2.5 py-1" style={{ fontSize: '11px' }}>
                      {int}
                    </span>
                  ))
                ) : (
                  <span className="text-muted small">No interests selected. Head to Home to pick preferences!</span>
                )}
              </div>
            </div>
          </div>
          {/* Quick shortcuts */}
          <div className="card glass-panel border-secondary border-opacity-25 p-4">
            <h5 className="text-white fw-bold mb-3">Quick Navigation</h5>
            <div className="d-flex flex-column gap-2">
              <a href="/registration" className="btn outline-glow-btn text-start btn-sm py-2 px-3">📝 Academic Registration Checklist</a>
              <a href="/timetable" className="btn outline-glow-btn text-start btn-sm py-2 px-3">📅 My Semester Class Timetable</a>
              <a href="/resources" className="btn outline-glow-btn text-start btn-sm py-2 px-3">🗺️ Campus Maps & Syllabus PDF</a>
            </div>
          </div>
        </div>
        {/* Complaints Manager (Student end) */}
        <div className="col-lg-8">
          <div className="card glass-panel border-secondary border-opacity-25 p-4 mb-4">
            <h4 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
              <MessageSquare className="text-info" /> Submit Query / Complaint
            </h4>
            <p className="text-muted mb-4" style={{ fontSize: '14px' }}>
              Facing registration delays, hostel issues, or library problems? File a query/complaint here. Our administrative desk will review and update you.
            </p>
            {successMsg && <div className="alert alert-success bg-success bg-opacity-10 text-success border-success border-opacity-25 mb-4">{successMsg}</div>}
            {errorMsg && <div className="alert alert-danger bg-danger bg-opacity-10 text-danger border-danger border-opacity-25 mb-4">{errorMsg}</div>}
            <form onSubmit={handleComplaintSubmit}>
              <div className="mb-3">
                <label className="form-label text-muted small">Complaint Subject</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hostel allocation details missing / Tuition fee portal error"
                  className="form-control glass-input"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
              <div className="mb-4">
                <label className="form-label text-muted small">Incident Description</label>
                <textarea
                    rows="4"
                    required
                    placeholder="Explain your problem in detail. Include any relevant reference numbers, names, or departments."
                  className="form-control glass-input"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>
              </div>
              <button type="submit" disabled={submitting} className="btn glow-btn btn-sm d-flex align-items-center gap-2 px-4 py-2">
                <Send size={16} />
                <span>{submitting ? 'Registering...' : 'Submit Complaint'}</span>
              </button>
            </form>
          </div>
          {/* Past Complaints List */}
          <div className="card glass-panel border-secondary border-opacity-25 p-4">
            <h5 className="text-white fw-bold mb-4">My Past Submissions & Updates</h5>
            <div className="d-flex flex-column gap-3">
              {complaints.length > 0 ? (
                complaints.map((comp) => (
                    <div key={comp.id} className="p-3 rounded-3 border border-secondary border-opacity-20 bg-dark bg-opacity-20">
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <span className={statusBadges[comp.status]}>
                        <span className="me-1.5 d-inline-flex align-items-center">{statusIcons[comp.status]}</span>
                        {comp.status}
                      </span>
                      <small className="text-muted">{new Date(comp.createdAt).toLocaleDateString()}</small>
                    </div>
                    <h6 className="text-white fw-bold">{comp.subject}</h6>
                    <p className="text-muted small mb-2">{comp.description}</p>
                    
                    {comp.adminRemarks && (
                      <div className="mt-3 p-3 bg-secondary bg-opacity-20 rounded border-start border-info">
                        <div className="small text-info fw-bold mb-1">Admin Response:</div>
                        <p className="text-white-50 small mb-0">{comp.adminRemarks}</p>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                 <div className="text-center text-muted py-4">
                  You haven't filed any complaints yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
