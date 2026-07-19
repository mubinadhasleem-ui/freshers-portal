import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
const FAQs = () => {
  const [openIdx, setOpenIdx] = useState(null);
  const faqData = [
    {
      q: "What documents must I present during physical verification?",
      a: "You must carry your original high school sheets (10th/12th), Transfer Certificate, Conduct Certificate, Character Certificate, allotment letter, and 4 passport-size photographs, along with 2 sets of photocopies."
    },
    {
      q: "Is hostel accommodation compulsory for all first-year students?",
      a: "No, it is optional. Students residing within a 15km radius of the campus can opt to be day scholars. Others can book rooms in Block A (girls) or Block B & C (boys) using the portal."
    },
    {
      q: "How do I register for Sports and Gym memberships?",
      a: "First-year gym memberships are free. You can request to join the Cricket, Football, or Basketball clubs under the Clubs tab. Tryouts will be held during the first two weeks of class."
    },
    {
        q: "What is the scholarship application deadline?",
      a: "Government scholarships (Merit-cum-Means) close by August 15, 2026. The college alumni endowment fund applications can be submitted up to August 30, 2026."
    },
    {
      q: "Whom should I contact in case of fee payment issues?",
      a: "For online fee payment problems, write to the accounts desk at accounts@college.edu or log a complaint in your Student Dashboard under 'Tuition fee portal error'."
    }
  ];
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex align-items-center gap-3 mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <HelpCircle size={28} className="text-info" /> Frequently Asked Questions
          </h2>
          <p className="text-muted mb-0">Quick answers regarding academic timelines, registration procedures, hostel rules, and campus facilities.</p>
        </div>
      </div>
       <div className="card glass-panel border-secondary border-opacity-25 p-4" style={{ maxWidth: '800px' }}>
        <div className="d-flex flex-column gap-3">
          {faqData.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx} 
                className="border border-secondary border-opacity-20 rounded-3 overflow-hidden bg-dark bg-opacity-25"
              >
                <button
                  className="btn w-100 text-start d-flex align-items-center justify-content-between p-3.5 text-white border-0 bg-transparent"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span className="fw-semibold fs-6">{faq.q}</span>
                  {isOpen ? <ChevronUp size={18} className="text-info" /> : <ChevronDown size={18} className="text-muted" />}
                </button>
                {isOpen && (
                  <div className="p-4 pt-0 text-muted border-top border-secondary border-opacity-10" style={{ fontSize: '14.5px', lineHeight: '1.6' }}>
                    {faq.a}
                  </div>
                )}
              </div>
               );
          })}
        </div>
      </div>
    </div>
  );
};
export default FAQs;
