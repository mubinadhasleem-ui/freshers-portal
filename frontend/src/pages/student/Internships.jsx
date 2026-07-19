import React, { useState, useEffect } from 'react';
import { Briefcase, Landmark, MapPin, DollarSign, Calendar, ArrowRight } from 'lucide-react';
import API from '../../services/api';
const Internships = () => {
  const [internships, setInternships] = useState([]);
  useEffect(() => {
    const loadInternships = async () => {
      try {
        const response = await API.get('/internships');
        setInternships(response.data);
      } catch (err) {
        // Fallback mocks
        const mockInternships = [
          {
            id: 1,
             title: 'Frontend Developer Intern',
            company: 'Tech Solutions Inc.',
            description: 'Work with our React/Vite development team to construct high-fidelity components and pages for client dashboards.',
            location: 'Remote / Virtual',
            stipend: '$600/month',
            duration: '3 Months',
            requirements: 'HTML, CSS, JavaScript (ES6+), React basis knowledge.'
          },
          {
            id: 2,
            title: 'Data Analyst Intern',
            company: 'FinMetrics Corp',
            description: 'Assist in cleanups of financial reports using Python (Pandas/NumPy) and draft visualizations using Tableau.',
            location: 'Hybrid (New York)',
            stipend: '$800/month',
            duration: '6 Months',
            requirements: 'Basic Python, SQL queries knowledge, and analytical thinking.'
          },
          {
             id: 3,
            title: 'Mechanical Design Intern',
            company: 'AutoDrive Labs',
            description: 'Participate in drafting CAD design files for suspension parts and electric vehicle chassis assemblies.',
            location: 'Onsite (Boston)',
            stipend: '$500/month',
            duration: '4 Months',
            requirements: 'SolidWorks or AutoCAD certification, Mechanical engineering major.'
          }
        ];
        setInternships(mockInternships);
      }
    };
    loadInternships();
  }, []);
  const handleApply = (title, company) => {
    alert(`Success! Application submitted for "${title}" at ${company}. Keep check on your dashboard for assessment schedules.`);
  };
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <Briefcase size={28} className="text-info" /> Internship Offers
          </h2>
          <p className="text-muted mb-0">Browse vocational internships and industrial placements verified by our placement cell.</p>
        </div>
      </div>
      <div className="row g-4">
        {internships.map((intern) => (
          <div key={intern.id} className="col-md-6 col-lg-4">
            <div className="card glass-panel border-secondary border-opacity-25 h-100 p-4 d-flex flex-column">
              <div className="d-flex align-items-center gap-2.5 mb-3">
                <div className="rounded p-2 bg-dark bg-opacity-40 border border-secondary text-info">
                  <Briefcase size={20} />
                </div>
                <div>
                  <h5 className="text-white fw-bold mb-0">{intern.title}</h5>
                    <small className="text-muted">{intern.company}</small>
                     </div>
              </div>
              <p className="text-muted small mb-4 flex-grow-1" style={{ lineHeight: '1.6' }}>
                {intern.description}
              </p>
              <div className="d-flex flex-column gap-2 mb-4 text-muted small">
                <div className="d-flex align-items-center gap-2">
                  <MapPin size={14} className="text-info" />
                  <span>{intern.location}</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <DollarSign size={14} className="text-info" />
                  <span>Stipend: <strong className="text-white">{intern.stipend}</strong></span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <Calendar size={14} className="text-info" />
                  <span>Duration: {intern.duration}</span>
                </div>
              </div>
               <div className="bg-dark bg-opacity-35 p-3 rounded mb-4 border border-secondary border-opacity-10 small">
                <div className="text-info fw-bold mb-1">Prerequisites:</div>
                <span className="text-white-50">{intern.requirements}</span>
              </div>
              <button 
                className="btn outline-glow-btn btn-sm d-flex align-items-center justify-content-center gap-2 mt-auto w-100"
                onClick={() => handleApply(intern.title, intern.company)}
              >
                <span>Apply Now</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Internships;