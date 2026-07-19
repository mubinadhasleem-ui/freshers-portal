import React, { useState } from 'react';
import { MessageSquare, Calendar, User, CheckCircle, Clock, AlertCircle } from 'lucide-react';
const ComplaintManager = ({ complaints = [], onUpdateStatus }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [adminRemark, setAdminRemark] = useState('');
 const statusIcons = {
    pending: <AlertCircle size={16} className="text-warning" />,
    investigating: <Clock size={16} className="text-info" />,
    resolved: <CheckCircle size={16} className="text-success" />,
  };
  const statusBadges = {
    pending: 'badge bg-warning-subtle text-warning',
    investigating: 'badge bg-info-subtle text-info',
    resolved: 'badge bg-success-subtle text-success',
  };
  const filteredComplaints = complaints.filter(comp => {
    if (activeTab === 'all') return true;
    return comp.status === activeTab;
    });
    const handleUpdate = (e) => {
    e.preventDefault();
    if (!selectedComplaint) return;
    onUpdateStatus(selectedComplaint.id, selectedComplaint.status, adminRemark);
    setSelectedComplaint(null);
    setAdminRemark('');
  };
  return (
    <div className="row g-4">
      {/* List column */}
      <div className="col-lg-5">
        <div className="card glass-panel border-secondary border-opacity-25 h-100">
          <div  className="card-header bg-transparent border-bottom border-secondary p-3">
            <h5 className="mb-0 text-white fw-bold">Incoming Complaints / Feedback</h5>
          </div>
          
          {/* Status Tabs */}
          <div className="card-body p-3 d-flex flex-column gap-3">
            <div className="btn-group w-100" role="group">
              {['all', 'pending', 'investigating', 'resolved'].map((tab) => (
                <button
                  key={tab}
                 type="button"
                  className={`btn btn-sm btn-outline-secondary text-capitalize ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            {/* Scrollable list */}
            <div className="d-flex flex-column gap-2 overflow-y-auto" style={{ maxHeight: '420px' }}>
              {filteredComplaints.length > 0 ? (
                filteredComplaints.map((comp) => (
                  <div
                    key={comp.id}
                    className={`p-3 rounded-3 border cursor-pointer transition-all ${
                      selectedComplaint?.id === comp.id
                        ? 'bg-secondary bg-opacity-30 border-info'
                        : 'bg-dark bg-opacity-20 border-secondary border-opacity-20 hover-bg-dark'
                    }`}
                    onClick={() => {
                      setSelectedComplaint(comp);
                      setAdminRemark(comp.adminRemarks || '');
                    }}
                  >
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <span className={statusBadges[comp.status]}>{comp.status}</span>
                      <small className="text-muted d-flex align-items-center gap-1">
                        <Calendar size={12} />
                        {new Date(comp.createdAt).toLocaleDateString()}
                      </small>
                    </div>
                    <h6 className="text-white fw-bold mb-1 text-truncate">{comp.subject}</h6>
                    <p className="text-muted small mb-0 text-truncate">{comp.description}</p>
                    <div className="mt-2 text-muted" style={{ fontSize: '11px' }}>
                      By: {comp.studentName || comp.studentEmail}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center text-muted py-5">
                  No complaints found in this category.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-7">
        {selectedComplaint ? (
          <div className="card glass-panel border-secondary border-opacity-25 h-100">
            <div className="card-header bg-transparent border-bottom border-secondary p-3 d-flex align-items-center justify-content-between">
              <h5 className="mb-0 text-white fw-bold">Review Complaint #{selectedComplaint.id}</h5>
              <span className={statusBadges[selectedComplaint.status]}>{selectedComplaint.status}</span>
            </div>

            <div className="card-body p-4 d-flex flex-column gap-3">
              <div>
                <small className="text-muted text-uppercase d-block mb-1">Subject</small>
                <h4 className="text-white fw-bold">{selectedComplaint.subject}</h4>
              </div>
              <div>
                <small className="text-muted text-uppercase d-block mb-1">Student Details</small>
                <div className="d-flex align-items-center gap-2 text-white-50">
                  <User size={16} className="text-info" />
                  <span>{selectedComplaint.studentName} ({selectedComplaint.studentEmail})</span>
                </div>
              </div>
              <div>
                <small className="text-muted text-uppercase d-block mb-1">Incident / Complaint Description</small>
                <p className="bg-dark bg-opacity-30 border border-secondary border-opacity-25 p-3 rounded text-white-50" style={{ fontSize: '14px', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
                  {selectedComplaint.description}
                </p>
              </div>

              <form onSubmit={handleUpdate} className="mt-auto pt-3 border-top border-secondary">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label text-muted small">Update Status</label>
                    <select
                      className="form-select glass-input"
                      value={selectedComplaint.status}
                      onChange={(e) => setSelectedComplaint({ ...selectedComplaint, status: e.target.value })}
                    >
                      <option value="pending">Pending Action</option>
                      <option value="investigating">Investigating / In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label text-muted small">Resolution Remarks / Reply to Student</label>
                    <textarea
                      rows="3"
                      className="form-control glass-input"
                      placeholder="Add administrative comments, solutions, or meeting requests..."
                      value={adminRemark}
                      onChange={(e) => setAdminRemark(e.target.value)}
                    ></textarea>
                  </div>
                </div>

                <div className="d-flex justify-content-end gap-2 mt-4">
                  <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => setSelectedComplaint(null)}>
                    Close Panel
                  </button>
                  <button type="submit" className="btn glow-btn btn-sm px-4">
                    Update Complaint
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          <div className="card glass-panel border-secondary border-opacity-25 h-100 d-flex align-items-center justify-content-center text-center p-5 text-muted">
            <div>
              <MessageSquare size={48} className="mb-3 text-secondary" />
              <h5>Select a complaint from the left panel to review details and take actions.</h5>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplaintManager;   



                    