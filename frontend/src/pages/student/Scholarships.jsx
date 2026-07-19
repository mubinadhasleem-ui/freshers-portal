import React, { useState, useEffect } from 'react';
import { Award, DollarSign, CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import API from '../../services/api';
const Scholarships = () => {
  const [scholarships, setScholarships] = useState([]);
  useEffect(() => {
    const loadScholarships = async () => {
      try {
        const response = await API.get('/scholarships');
        setScholarships(response.data);
      } catch (err) {
        // Fallback
        const mockScholarships = [
          {
            id: 1,
            name: 'Merit-Cum-Means Scholarship Scheme',
            provider: 'State Government',
            amount: 'Full Tuition Fee Waiver',
            eligibility: 'GPA > 8.5 in high school and annual family income below $3,500.',
            documents: 'Income Certificate, Grade Sheets, Bank Details',
            deadline: 'August 15, 2026'
          },
           {
            id: 2,
            name: 'Alumni Association Endowment Fund',
            provider: 'College Alumni Trust',
            amount: '$500 per semester + laptop subsidy',
            eligibility: 'First-generation college students with good academic standing.',
            documents: 'First Generation Certificate, Family Income Proof',
            deadline: 'August 30, 2026'
          },
          {
            id: 3,
            name: 'Sports Excellence Scholarship',
            provider: 'Sports Council Council',
            amount: '50% fee rebate + free sports hostel stay',
            eligibility: 'Represented state or national team in sports disciplines.',
            documents: 'Sports Medals/Certificates, Trial performance report',
            deadline: 'July 31, 2026'
          }
        ];
        setScholarships(mockScholarships);
      }
    };
    loadScholarships();
  }, []);
   const handleApply = (name) => {
    alert(`Success! Application form for "${name}" has been loaded. Check your registered email for completion link.`);
  };
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <Award size={28} className="text-info" /> Scholarships & Financial Schemes
          </h2>
          <p className="text-muted mb-0">Explore financial aid, tuition waivers, and government schemes available in our college.</p>
        </div>
      </div>
      <div className="row g-4">
        {scholarships.map((sch) => (
          <div key={sch.id} className="col-lg-6">
            <div className="card glass-panel border-secondary border-opacity-25 h-100 p-4">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <span className="badge bg-primary text-uppercase" style={{ fontSize: '11px' }}>
                      {sch.provider}
                </span>
                <div className="text-info fw-bold d-flex align-items-center gap-1">
                  <DollarSign size={16} /> {sch.amount}
                </div>
              </div>
              <h4 className="text-white fw-bold mb-3">{sch.name}</h4>
              <div className="d-flex flex-column gap-3 mb-4">
                <div>
                  <small className="text-muted d-block mb-1">🎯 Eligibility Criteria</small>
                  <p className="text-white-50 small mb-0">{sch.eligibility}</p>
                </div>
                <div>
                  <small className="text-muted d-block mb-1">📂 Required Documents</small>
                  <p className="text-white-50 small mb-0">{sch.documents}</p>
                </div>
                 <div className="d-flex justify-content-between align-items-center small mt-2 pt-2 border-top border-secondary border-opacity-30">
                  <span className="text-muted">Application Deadline:</span>
                  <span className="text-warning fw-bold">{sch.deadline}</span>
                </div>
              </div>
              <button 
                className="btn glow-btn btn-sm d-flex align-items-center justify-content-center gap-2 w-100 mt-auto"
                onClick={() => handleApply(sch.name)}
              >
                <span>Apply for Scheme</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Scholarships;
                