import React from 'react';
import { FileText, Download, Map, ShieldAlert, Award } from 'lucide-react';
const Resources = () => {
  const resourcesList = [
    { id: 1, name: 'Campus Map & Classroom Guide', desc: 'Full-color architectural map indicating hostels, labs, cafeterias, and admin desks.', format: 'PDF (3.2 MB)', icon: Map },
    { id: 2, name: 'First Year Engineering Syllabus', desc: 'Detailed semester-wise core subjects, credits checklist, and lab examination guidelines.', format: 'PDF (1.8 MB)', icon: FileText },
    { id: 3, name: 'Student Handbook & Code of Conduct', desc: 'Essential policies on attendance, dress code, exams grading, and campus library usage.', format: 'PDF (2.4 MB)', icon: Award },
    { id: 4, name: 'Anti-Ragging Affidavit Declaration', desc: 'Mandatory notary-signed document needed during physical certificate verification.', format: 'PDF (450 KB)', icon: ShieldAlert }
  ];
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <FileText size={28} className="text-info" /> Downloadable Resources
          </h2>
          <p className="text-muted mb-0">Download campus manuals, engineering syllabi, maps, and mandatory affidavit forms.</p>
        </div>
      </div>
      <div className="row g-4">
        {resourcesList.map((res) => {
          const ResIcon = res.icon;
          return (
            <div key={res.id} className="col-lg-6">
              <div className="card glass-panel border-secondary border-opacity-25 p-4 h-100 d-flex flex-row align-items-center gap-3">
                <div className="rounded p-3 bg-secondary bg-opacity-25 text-info">
                  <ResIcon size={24} />
                </div>
                
                <div className="flex-grow-1">
                  <h5 className="text-white fw-bold mb-1">{res.name}</h5>
                  <p className="text-muted small mb-2">{res.desc}</p>
                  <span className="badge bg-secondary border border-secondary text-uppercase small text-white-50" style={{ fontSize: '10px' }}>{res.format}</span>
                </div>
                <button 
                 className="btn btn-outline-info btn-sm rounded-circle p-2.5 d-flex align-items-center justify-content-center"
                  onClick={() => alert(`Initiating file download: ${res.name}...`)}
                  title="Download File"
                >
                  <Download size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Resources;
