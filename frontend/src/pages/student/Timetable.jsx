import React, { useState, useEffect } from 'react';
import { Clock, Calendar, Download } from 'lucide-react';
import API from '../../services/api';
const Timetable = () => {
  const [selectedBranch, setSelectedBranch] = useState('CSE-A');
  const [timetableData, setTimetableData] = useState(null);
  // Mocks dataset
  const mockTimetables = {
    'CSE-A': {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      periods: ['09:00 - 10:00', '10:15 - 11:15', '11:30 - 12:30', '01:30 - 02:30', '02:45 - 03:45'],
      schedule: {
        'Monday': ['Mathematics I', 'Programming in C', 'Physics Lab', 'Physics Lab', 'Library/Self Study'],
        'Tuesday': ['Environmental Studies', 'Engineering Graphics', 'Mathematics I', 'Programming in C', 'Sports/Active Slot'],
        'Wednesday': ['Physics I', 'Mathematics I', 'Programming Lab', 'Programming Lab', 'English Workshop'],
        'Thursday': ['Programming in C', 'Physics I', 'Engineering Graphics', 'Environmental Studies', 'Mentor Session'],
        'Friday': ['English Workshop', 'Physics I', 'Mathematics I', 'Sports/Active Slot', 'Club Hours']
      }
    },
    'CSE-B': {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      periods: ['09:00 - 10:00', '10:15 - 11:15', '11:30 - 12:30', '01:30 - 02:30', '02:45 - 03:45'],
      schedule: {
        'Monday': ['Physics Lab', 'Physics Lab', 'Mathematics I', 'Programming in C', 'Library/Self Study'],
        'Tuesday': ['Mathematics I', 'Programming in C', 'Environmental Studies', 'Engineering Graphics', 'Sports/Active Slot'],
        'Wednesday': ['Programming Lab', 'Programming Lab', 'Physics I', 'Mathematics I', 'English Workshop'],
        'Thursday': ['Engineering Graphics', 'Environmental Studies', 'Programming in C', 'Physics I', 'Mentor Session'],
        'Friday': ['Physics I', 'Mathematics I', 'English Workshop', 'Sports/Active Slot', 'Club Hours']
      }
    },
    'ECE': {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      periods: ['09:00 - 10:00', '10:15 - 11:15', '11:30 - 12:30', '01:30 - 02:30', '02:45 - 03:45'],
      schedule: {
        'Monday': ['Basic Electrical', 'Calculus & Algebra', 'Chemistry Lab', 'Chemistry Lab', 'Self Study'],
        'Tuesday': ['Digital Logic', 'Electrical Lab', 'Electrical Lab', 'Chemistry', 'Sports/Active Slot'],
        'Wednesday': ['Chemistry', 'Calculus & Algebra', 'Digital Logic', 'Basic Electrical', 'Professional English'],
        'Thursday': ['Calculus & Algebra', 'Chemistry', 'Basic Electrical', 'Digital Logic', 'Mentor Session'],
        'Friday': ['Professional English', 'Digital Logic', 'Calculus & Algebra', 'Sports/Active Slot', 'Club Hours']
      }
    }
  };
  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const response = await API.get(`/timetable/${selectedBranch}`);
        setTimetableData(response.data);
      } catch (err) {
        // Fallback
        setTimetableData(mockTimetables[selectedBranch]);
      }
    };
    fetchTimetable();
  }, [selectedBranch]);
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <Clock size={28} className="text-info" /> Academic Timetable
          </h2>
           <p className="text-muted mb-0">Check daily periods, labs, and subject hours designated for your branch.</p>
        </div>
        <div className="d-flex gap-2">
          <select 
            className="form-select glass-input text-white text-uppercase"
            style={{ width: '180px' }}
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
          >
            <option value="CSE-A">CSE Section A</option>
            <option value="CSE-B">CSE Section B</option>
            <option value="ECE">ECE Branch</option>
          </select>
          <button 
            className="btn btn-outline-info d-flex align-items-center gap-1.5"
            onClick={() => alert('Downloading timetable as PDF...')}
          >
            <Download size={16} /> <span className="d-none d-sm-inline">PDF</span>
          </button>
        </div>
      </div>
      {timetableData ? (
         <div className="card glass-panel border-secondary border-opacity-25 p-4">
          <div className="table-responsive">
            <table className="table custom-table table-bordered text-center align-middle">
              <thead>
                <tr>
                  <th style={{ minWidth: '120px' }}>Day / Period</th>
                  {timetableData.periods.map((slot, idx) => (
                    <th key={idx}>
                      <div className="small text-muted">{slot}</div>
                      <div className="fw-bold">Period {idx + 1}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timetableData.days.map((day) => (
                  <tr key={day}>
                    <td className="fw-bold text-info text-start px-3">{day}</td>
                    {timetableData.schedule[day]?.map((subject, idx) => {
                      const isLab = subject.toLowerCase().includes('lab');
                      const isFree = subject.toLowerCase().includes('study') || subject.toLowerCase().includes('club') || subject.toLowerCase().includes('sports');
                      return (
                        <td key={idx} className={isLab ? 'bg-info bg-opacity-10' : isFree ? 'bg-success bg-opacity-10' : ''}>
                          <span className={`fw-semibold ${isLab ? 'text-info' : isFree ? 'text-success' : 'text-white'}`}>
                            {subject}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 pt-3 border-top border-secondary d-flex flex-wrap gap-4 small text-muted justify-content-center">
            <span className="d-flex align-items-center gap-1.5">
              <span className="d-inline-block rounded bg-info bg-opacity-20 border border-info" style={{ width: '12px', height: '12px' }}></span>
              Laboratory Classes (Double Slot)
            </span>
            <span className="d-flex align-items-center gap-1.5">
              <span className="d-inline-block rounded bg-success bg-opacity-20 border border-success" style={{ width: '12px', height: '12px' }}></span>
              Self Study, Club, and Sports hours
            </span>
            <span className="d-flex align-items-center gap-1.5">
              <span className="d-inline-block rounded bg-secondary-subtle border border-secondary" style={{ width: '12px', height: '12px' }}></span>
              Core Lecture Classes
            </span>
          </div>
        </div>
      ) : (
        <div className="text-center text-muted py-5">
          Loading timetable...
        </div>
      )}
    </div>
  );
};
export default Timetable;