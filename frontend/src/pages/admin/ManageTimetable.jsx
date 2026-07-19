import React, { useState } from 'react';
import { Clock, UploadCloud, Info } from 'lucide-react';
const ManageTimetable = () => {
  const [selectedBranch, setSelectedBranch] = useState('CSE-A');
  const [dragActive, setDragActive] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const handleUpload = (e) => {
    e.preventDefault();
    setUploaded(true);
    setTimeout(() => setUploaded(false), 4000);
  };
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="mb-4">
        <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
          <Clock size={28} className="text-info" /> Manage Timetables
        </h2>
        <p className="text-muted mb-0">Upload Excel or PDF schedules for different branches and semesters.</p>
      </div>
            <div className="card glass-panel border-secondary border-opacity-25 p-4" style={{ maxWidth: '600px' }}>
        <h5 className="text-white fw-bold mb-3">Upload Class Schedule</h5>
        
        <div className="mb-4">
          <label className="form-label text-muted small">Select Target Branch / Batch</label>
          <select 
            className="form-select glass-input"
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
          >
            <option value="CSE-A">CSE Section A</option>
            <option value="CSE-B">CSE Section B</option>
            <option value="ECE">ECE Branch</option>
          </select>
        </div>
        <form onSubmit={handleUpload} className="mb-3">
          <div 
            className={`border border-dashed rounded-3 p-5 text-center cursor-pointer transition-all ${
              dragActive ? 'border-info bg-dark bg-opacity-20' : 'border-secondary border-opacity-30'
            }`}
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
             onDragLeave={() => setDragActive(false)}
            onDrop={(e) => { e.preventDefault(); setDragActive(false); }}
            onClick={() => alert('Opening file chooser...')}
          >
            <UploadCloud size={48} className="text-muted mb-3 mx-auto d-block" />
            <h6 className="text-white fw-bold">Drag and drop your spreadsheet here</h6>
            <p className="text-muted small mb-0">Supports .xlsx, .csv, and .pdf formats (Max 5MB)</p>
          </div>
          <button type="submit" className="btn glow-btn btn-sm w-100 py-2">
            Publish Schedule
          </button>
        </form>
        {uploaded && (
          <div className="alert bg-success bg-opacity-15 border-success text-success p-3 rounded-3 mb-0 small">
            ✓ Timetable uploaded and parsed successfully! Updated on student portal endpoints.
          </div>
        )}
      </div>
    </div>
  );
};
export default ManageTimetable;

