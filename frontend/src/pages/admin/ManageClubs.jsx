import React, { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import { Users, Plus } from 'lucide-react';
const ManageClubs = () => {
  const [clubs, setClubs] = useState([]);
  useEffect(() => {
    const local = JSON.parse(localStorage.getItem('mock_clubs') || '[]');
    if (local.length === 0) {
      const initial = [
        { id: 1, name: 'Athletics & Track Club', category: 'Sports', email: 'athletics@college.edu' },
        { id: 2, name: 'Cricket Club', category: 'Sports', email: 'cricket@college.edu' },
        { id: 3, name: 'Coding & Robotics Club', category: 'Tech', email: 'robotics@college.edu' }
      ];
      localStorage.setItem('mock_clubs', JSON.stringify(initial));
      setClubs(initial);
    } else {
      setClubs(local);
    }
  }, []);
  const handleCreate = () => {
    const name = prompt('Enter Club Name:');
    const category = prompt('Enter Club Category (Sports/Tech/Cultural):');
    const email = prompt('Enter Club Contact Email:');
    if (!name || !category || !email) return;
    const newClub = { id: Date.now(), name, category, email };
    const updated = [...clubs, newClub];
    localStorage.setItem('mock_clubs', JSON.stringify(updated));
    setClubs(updated);
  };
  const handleDelete = (row) => {
    if (!window.confirm(`Delete "${row.name}"?`)) return;
    const updated = clubs.filter(c => c.id !== row.id);
    localStorage.setItem('mock_clubs', JSON.stringify(updated));
    setClubs(updated);
  };
  const columns = [
    { key: 'name', label: 'Club Name', sortable: true },
    { key: 'category', label: 'Category', sortable: true, render: (val) => <span className="badge bg-secondary">{val}</span> },
    { key: 'email', label: 'Contact Email' }
  ];
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex align-items-center justify-content-between mb-4"> <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <Users size={28} className="text-info" /> Manage Clubs
          </h2>
          <p className="text-muted mb-0">Onboard new extra-curricular or sports clubs into the campus directory.</p>
        </div>
        <button className="btn glow-btn btn-sm d-flex align-items-center gap-1.5 px-3" onClick={handleCreate}>
          <Plus size={16} /> <span>Create Club</span>
        </button>
      </div>
      <DataTable columns={columns} data={clubs} onDelete={handleDelete} searchPlaceholder="Search clubs..." />
    </div>
  );
};
export default ManageClubs;