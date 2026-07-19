import React, { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import { Plus, Award } from 'lucide-react';
const ManageScholarships = () => {
  const [scholarships, setScholarships] = useState([]);
  useEffect(() => {
    const mockSch = [
      { id: 1, name: 'Merit-Cum-Means Scholarship Scheme', provider: 'State Government', amount: 'Full Tuition Fee Waiver' },
      { id: 2, name: 'Alumni Association Endowment Fund', provider: 'College Alumni Trust', amount: '$500 per semester' }
    ];
    setScholarships(mockSch);
  }, []);
  const handleCreate = () => {
    const name = prompt('Scholarship Scheme Name:');
    const provider = prompt('Provider:');
    const amount = prompt('Amount / Award details:');
    if (!name || !provider || !amount) return;
    const newSch = { id: Date.now(), name, provider, amount };
    setScholarships([...scholarships, newSch]);
  };
  const handleDelete = (row) => {
     if (!window.confirm(`Delete scheme "${row.name}"?`)) return;
    setScholarships(scholarships.filter(s => s.id !== row.id));
  };
  const columns = [
    { key: 'name', label: 'Scheme Name', sortable: true },
    { key: 'provider', label: 'Provider Organization', sortable: true },
    { key: 'amount', label: 'Rebate Amount / Value' }
  ];
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex align-items-center justify-content-between mb-4">
         <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <Award size={28} className="text-info" /> Manage Scholarships
          </h2>
          <p className="text-muted mb-0">Publish new state financial waivers or college trust endowment funds.</p>
        </div>
        <button className="btn glow-btn btn-sm d-flex align-items-center gap-1.5 px-3" onClick={handleCreate}>
          <Plus size={16} /> <span>Add Scholarship</span>
        </button>
      </div>
      <DataTable columns={columns} data={scholarships} onDelete={handleDelete} searchPlaceholder="Search scholarships..." />
    </div>
  );
};
export default ManageScholarships;
      