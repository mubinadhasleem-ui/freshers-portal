import React, { useState, useEffect } from 'react';
import FacultyCard from '../../components/student/FacultyCard';
import { GraduationCap, Search } from 'lucide-react';
import API from '../../services/api';
const FacultyDirectory = () => {
  const [facultyList, setFacultyList] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  useEffect(() => {
    const loadFaculty = async () => {
      try {
        const response = await API.get('/faculty');
        setFacultyList(response.data);
      } catch (err) {
        console.warn('Backend offline, loading mock faculty list');
        const mockFaculty = [
            { id: 1, name: 'Dr. Evelyn Thomas', designation: 'Head of Department', department: 'Computer Science', officeRoom: 'A-201', email: 'evelyn.thomas@college.edu', phone: '+1 (555) 019-2831', officeHours: 'Mon/Wed 2:00 PM - 4:00 PM', imageUrl: '' },
          { id: 2, name: 'Prof. Marcus Vance', designation: 'Assistant Professor', department: 'Computer Science', officeRoom: 'A-205', email: 'marcus.vance@college.edu', phone: '+1 (555) 019-2835', officeHours: 'Tue/Thu 10:00 AM - 12:00 PM', imageUrl: '' },
          { id: 3, name: 'Dr. Sarah Jenkins', designation: 'Associate Professor', department: 'Electronics & Communication', officeRoom: 'B-104', email: 'sarah.jenkins@college.edu', phone: '+1 (555) 019-4821', officeHours: 'Wed 1:00 PM - 3:00 PM', imageUrl: '' },
          { id: 4, name: 'Prof. Alan Vance', designation: 'Senior Lecturer', department: 'Mechanical Engineering', officeRoom: 'C-302', email: 'alan.vance@college.edu', phone: '+1 (555) 019-5842', officeHours: 'Friday 9:00 AM - 11:00 AM', imageUrl: '' },
          { id: 5, name: 'Dr. Linda Ross', designation: 'Dean of Student Affairs', department: 'Applied Sciences', officeRoom: 'Admin-102', email: 'linda.ross@college.edu', phone: '+1 (555) 019-1002', officeHours: 'Mon-Fri 11:00 AM - 12:30 PM', imageUrl: '' }
        ];
        setFacultyList(mockFaculty);
      }
    };
    loadFaculty();
  }, []);
const departments = ['all', 'Computer Science', 'Electronics & Communication', 'Mechanical Engineering', 'Applied Sciences'];
  const filteredFaculty = facultyList.filter((fac) => {
    const matchesDept = selectedDept === 'all' || fac.department === selectedDept;
    const matchesSearch = fac.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          fac.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          fac.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          fac.officeRoom.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <GraduationCap size={28} className="text-info" /> Faculty Directory
          </h2>
          <p className="text-muted mb-0">Search contact details, office room locations, and consultation hours of your professors.</p>
        </div>
      </div>
       {/* Filters and search */}
      <div className="row g-3 mb-4">
        <div className="col-md-7">
          <div className="position-relative">
            <input
              type="text"
              placeholder="Search faculty by name, room, designation..."
              className="form-control glass-input ps-4"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search size={16} className="text-muted position-absolute end-0 me-3 top-50 translate-middle-y" />
          </div>
        </div>
        <div className="col-md-5">
          <select 
            className="form-select glass-input text-white" 
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
          >
            {departments.map((dept) => (
              <option key={dept} value={dept} className="bg-dark">
                {dept === 'all' ? 'All Departments' : dept}
              </option>
            ))}
          </select>
        </div>
      </div>
       {/* Faculty grid */}
      <div className="row g-4">
        {filteredFaculty.length > 0 ? (
          filteredFaculty.map((fac) => (
            <div key={fac.id} className="col-md-6 col-lg-4">
              <FacultyCard faculty={fac} />
            </div>
          ))
        ) : (
          <div className="col-12 text-center text-muted py-5 glass-panel border-secondary border-opacity-10">
            No faculty members found.
          </div>
        )}
      </div>
    </div>
  );
};
export default FacultyDirectory;
