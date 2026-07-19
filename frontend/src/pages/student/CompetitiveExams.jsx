import React from 'react';
import { BookOpen, Calendar, HelpCircle, Link as LinkIcon, Compass } from 'lucide-react';
const CompetitiveExams = () => {
  const exams = [
    {
      id: 'gate',
      name: 'GATE (Graduate Aptitude Test in Engineering)',
      description: 'Gateway for admission to Post-Graduate Programs (M.Tech, Ph.D.) in IITs and recruitment in various Public Sector Undertakings (PSUs).',
      schedule: 'Registrations start in September; Exam conducted in February.',
      tips: 'Start preparing core engineering subjects early. Focus on Numerical Answer Type (NAT) questions and mock tests.',
      syllabusLink: 'https://gate.iitkgp.ac.in/'
    },
    {
      id: 'gre',
      name: 'GRE (Graduate Record Examinations)',
      description: 'Standardized test required for admission to master\'s and doctoral programs in the United States, Europe, and Canada.',
      schedule: 'Conducted year-round; dates can be selected based on availability.',
      tips: 'Strengthen English vocabulary (Verbal Reasoning) and practice Quantitative Aptitude sections regularly.',
      syllabusLink: 'https://www.ets.org/gre'
    },
    {
        id: 'upsc',
      name: 'UPSC Civil Services Examination',
      description: 'National competitive exam conducted for recruitment to civil service positions including IAS, IPS, and IFS.',
      schedule: 'Notification issued in February; Prelims held in May/June.',
      tips: 'Read daily newspapers for Current Affairs. Select an optional subject based on your graduation background.',
      syllabusLink: 'https://www.upsc.gov.in/'
    },
    {
      id: 'cat',
      name: 'CAT (Common Admission Test)',
      description: 'Computer-based test for admission to graduate management programs (MBA/PGP) at the Indian Institutes of Management (IIMs).',
      schedule: 'Registrations start in August; Exam conducted in November.',
      tips: 'Enhance your data interpretation and logical reasoning (DILR) speed. Solve past 10 years papers.',
      syllabusLink: 'https://iimcat.ac.in/'
    }
  ];
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <BookOpen size={28} className="text-info" /> Competitive Exams Hub
          </h2>
          <p className="text-muted mb-0">Understand syllabus criteria, registration schedules, and study tips for GATE, GRE, UPSC, and CAT.</p>
        </div>
      </div>
      <div className="row g-4">
        {exams.map((ex) => (
          <div key={ex.id} className="col-lg-6">
            <div className="card glass-panel border-secondary border-opacity-25 h-100 p-4 d-flex flex-column">
              <h4 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
                <Compass className="text-info" size={20} />
                {ex.name}
              </h4>
              
              <p className="text-muted small mb-4 flex-grow-1" style={{ lineHeight: '1.6' }}>
                {ex.description}
              </p>
              
              <div className="bg-dark bg-opacity-35 p-3 rounded mb-4 border border-secondary border-opacity-10 small flex-grow-1">
                <div className="mb-2">
                  <span className="text-info fw-bold d-block mb-1">📅 Schedule Timeline</span>
                  <span className="text-white-50">{ex.schedule}</span>
                </div>
                <div>
                  <span className="text-info fw-bold d-block mb-1">💡 Preparation Guidelines</span>
                  <span className="text-white-50">{ex.tips}</span>
                </div>
              </div>
              <a 
                href={ex.syllabusLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn outline-glow-btn btn-sm d-flex align-items-center justify-content-center gap-2 mt-auto"
              >
                <span>Visit Official Website</span>
                <LinkIcon size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
     );
};
export default CompetitiveExams;