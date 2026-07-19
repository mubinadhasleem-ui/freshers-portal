import React, { useState, useEffect } from 'react';
import { Compass, CheckCircle2, Circle, AlertCircle, FileText, Landmark, Key, Heart } from 'lucide-react';
const RegistrationGuidance = () => {
  const [checklist, setChecklist] = useState({
    feePayment: false,
    docsUpload: false,
    hostelBooking: false,
    physicalVerification: false,
  });
  useEffect(() => {
    const saved = localStorage.getItem('registration_checklist');
    if (saved) {
      setChecklist(JSON.parse(saved));
    }
  }, []);
  const handleToggle = (stepKey) => {
    const updated = { ...checklist, [stepKey]: !checklist[stepKey] };
    setChecklist(updated);
    localStorage.setItem('registration_checklist', JSON.stringify(updated));
  };
  const steps = [
    {
      key: 'feePayment',
      title: '1. Online Fee Payment',
      description: 'Pay the first-semester admission fees online via netbanking, card, or UPI. Save the payment receipt pdf.',
      icon: Landmark,
      actionText: 'Go to Payment Gateway',
      link: '#fee'
    },
    {
      key: 'docsUpload',
      title: '2. Upload Certificate Details',
      description: 'Upload scanned copies of 10th and 12th marksheets, transfer certificate, national ID (Aadhaar/Passport), and passport photos.',
      icon: FileText,
      actionText: 'Upload portal',
      link: '#uploads'
    },
    {
      key: 'hostelBooking',
      title: '3. Hostel & Mess Selection',
      description: 'Log in using your Roll Number to select hostel wings (Block A, B, C) and choose your preferred mess meal plan.',
      icon: Key,
      actionText: 'Select Hostel Rooms',
      link: '#hostel'
    },
    {
      key: 'physicalVerification',
      title: '4. Physical Document Handover',
      description: 'Report to Convocation Hall on your scheduled slot (listed in your call letter) for final biometric and original certificate verification.',
      icon: Compass,
      actionText: 'View Verification Schedule',
      link: '#schedule'
    }
  ];
  // Calculate percentage completion
  const completedCount = Object.values(checklist).filter(Boolean).length;
  const progressPct = (completedCount / Object.keys(checklist).length) * 100;
  return (
     <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex align-items-center gap-3 mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1">Registration & Enrollment Guidance</h2>
          <p className="text-muted mb-0">Follow this interactive roadmap to complete all onboarding tasks needed before classes commence.</p>
        </div>
      </div>
      <div className="row g-4">
        {/* Progress Tracker Card */}
        <div className="col-lg-4">
          <div className="card glass-panel border-secondary border-opacity-25 p-4 mb-4">
            <h5 className="text-white fw-bold mb-3">Onboarding Status</h5>
            
            <div className="progress bg-secondary bg-opacity-30 mb-3" style={{ height: '10px' }}>
              <div 
                className="progress-bar bg-info" 
                role="progressbar" 
                style={{ width: `${progressPct}%`, transition: 'width 0.4s ease' }}
                 aria-valuenow={progressPct} 
                aria-valuemin="0" 
                aria-valuemax="100"
              ></div>
            </div>
            <div className="d-flex justify-content-between text-muted small mb-4">
              <span>{completedCount} of 4 tasks finished</span>
              <span className="text-info fw-bold">{Math.round(progressPct)}%</span>
            </div>
            {progressPct === 100 ? (
              <div className="alert bg-success bg-opacity-10 border border-success text-success p-3 rounded d-flex align-items-center gap-2">
                <CheckCircle2 size={20} />
                <span className="small fw-semibold">Great! You are fully registered. See you on campus!</span>
              </div>
            ) : (
              <div className="alert bg-warning bg-opacity-10 border border-warning text-warning p-3 rounded d-flex align-items-center gap-2">
                <AlertCircle size={20} />
                <span className="small">Please finish remaining checkmarks before the college opening date.</span>
              </div>
            )}
          </div>
           <div className="card glass-panel border-secondary border-opacity-25 p-4">
            <h6 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
              <Heart size={16} className="text-danger" /> Need Registration Support?
            </h6>
            <p className="text-muted small mb-3">
              If you run into issues or have questions regarding document validity, talk to our intelligent chatbot or submit a query.
            </p>
            <a href="/chatbot" className="btn btn-outline-info w-100 btn-sm">Talk to Assistant</a>
          </div>
        </div>
        {/* Detailed steps list */}
        <div className="col-lg-8">
          <div className="d-flex flex-column gap-3">
            {steps.map((step) => {
              const isChecked = checklist[step.key];
              const StepIcon = step.icon;
              return (
                <div 
                  key={step.key} 
                  className={`card glass-panel border-opacity-25 p-4 transition-all ${
                    isChecked ? 'border-success' : 'border-secondary'
                  }`}
                >
                    <div className="d-flex align-items-start justify-content-between gap-3">
                    <div className="d-flex align-items-start gap-3">
                      <div className={`p-3 rounded bg-secondary bg-opacity-20 ${isChecked ? 'text-success' : 'text-info'}`}>
                        <StepIcon size={24} />
                      </div>
                      <div>
                        <h5 className={`fw-bold mb-1 ${isChecked ? 'text-muted text-decoration-line-through' : 'text-white'}`}>
                          {step.title}
                        </h5>
                        <p className="text-muted small mb-3" style={{ lineHeight: '1.6' }}>
                          {step.description}
                        </p>
                        {!isChecked && (
                          <button 
                            className="btn outline-glow-btn btn-sm"
                            onClick={() => alert(`Redirecting to portal page... (${step.link})`)}
                          >
                            {step.actionText}
                          </button>
                        )}
                      </div>
                    </div>
                     <button 
                      className="btn btn-link p-0 text-decoration-none"
                      onClick={() => handleToggle(step.key)}
                      title={isChecked ? "Mark Incomplete" : "Mark Complete"}
                    >
                      {isChecked ? (
                        <CheckCircle2 className="text-success" size={26} />
                      ) : (
                        <Circle className="text-secondary" size={26} />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
export default RegistrationGuidance;
                