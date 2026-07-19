import React, { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import { Plus, FileText } from 'lucide-react';
const ManageResources = () => {
  const [resources, setResources] = useState([]);
  useEffect(() => {
    const mockRes = [
      { id: 1, name: 'Campus Map & Classroom Guide', format: 'PDF (3.2 MB)' },
      { id: 2, name: 'First Year Engineering Syllabus', format: 'PDF (1.8 MB)' },
      { id: 3, name: 'Student Handbook & Code of Conduct', format: 'PDF (2.4 MB)' }
    ];
    setResources(mockRes);
  }, []);
  const handleCreate = () => {
    const name = prompt('File Name:');
    const format = prompt('Format & Size (e.g. PDF (1.5 MB)):');
    if (!name || !format) return;
    const newRes = { id: Date.now(), name, format };
    setResources([...resources, newRes]);
  };
   const handleDelete = (row) => {
    if (!window.confirm(`Delete document "${row.name}"?`)) return;
    setResources(resources.filter(r => r.id !== row.id));
  };
  const columns = [
    { key: 'name', label: 'Document Name', sortable: true },
    { key: 'format', label: 'File Type / Size' }
  ];
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <FileText size={28} className="text-info" /> Manage Resources
          </h2>
          <p className="text-muted mb-0">Upload new syllabus sheets, anti-ragging affidavits, or orientation booklets.</p>
        </div>
        <button className="btn glow-btn btn-sm d-flex align-items-center gap-1.5 px-3" onClick={handleCreate}>
          <Plus size={16} /> <span>Upload Document</span>
        </button>
      </div>
      <DataTable columns={columns} data={resources} onDelete={handleDelete} searchPlaceholder="Search documents..." />
    </div>
  );
};
export default ManageResources;