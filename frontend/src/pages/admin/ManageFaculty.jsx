import React, { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import { Plus, GraduationCap } from 'lucide-react';
const ManageFaculty = () => {
  const [faculty, setFaculty] = useState([]);
  useEffect(() => {
    const local = JSON.parse(localStorage.getItem('mock_faculty') || '[]');
    if (local.length === 0) {
      const initial = [
        { id: 1, name: 'Dr. Evelyn Thomas', designation: 'Head of Department', department: 'Computer Science', officeRoom: 'A-201' },
        { id: 2, name: 'Dr. Sarah Jenkins', designation: 'Associate Professor', department: 'Electronics' }
      ];
      localStorage.setItem('mock_faculty', JSON.stringify(initial));
      setFaculty(initial);
    } else {
      setFaculty(local);
    }
    }, []);
    const handleCreate = () => {
    const name = prompt('Enter Faculty Name:');
    const designation = prompt('Enter Designation:');
    const department = prompt('Department:');
    const officeRoom = prompt('Office Room:');
    if (!name || !designation || !department) return;
    const newFaculty = { id: Date.now(), name, designation, department, officeRoom };
    const updated = [...faculty, newFaculty];
    localStorage.setItem('mock_faculty', JSON.stringify(updated));
    setFaculty(updated);
  };
  const handleDelete = (row) => {
    if (!window.confirm(`Delete "${row.name}"?`)) return;
    const updated = faculty.filter(f => f.id !== row.id);
    localStorage.setItem('mock_faculty', JSON.stringify(updated));
    setFaculty(updated);
  };
  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'designation', label: 'Designation' },
    { key: 'department', label: 'Department', sortable: true },
    { key: 'officeRoom', label: 'Office Room' }
  ];
  return (
     <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <GraduationCap size={28} className="text-info" /> Manage Faculty
          </h2>
          <p className="text-muted mb-0">Add professors, room details, and email listings.</p>
        </div>
        <button className="btn glow-btn btn-sm d-flex align-items-center gap-1.5 px-3" onClick={handleCreate}>
          <Plus size={16} /> <span>Add Faculty</span>
        </button>
      </div>
      <DataTable columns={columns} data={faculty} onDelete={handleDelete} searchPlaceholder="Search faculty..." />
    </div>
  );
};
export default ManageFaculty;
