import React, { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import { Plus, Megaphone } from 'lucide-react';
const ManageAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  useEffect(() => {
    const local = JSON.parse(localStorage.getItem('mock_announcements') || '[]');
    if (local.length === 0) {
      const initial = [
        { id: 1, title: 'Freshers Welcome Party Scheduled!', type: 'events', date: '2026-07-18' },
        { id: 2, title: 'Tuition Fee Payment Date Extended', type: 'academic', date: '2026-07-17' }
      ];
      localStorage.setItem('mock_announcements', JSON.stringify(initial));
      setAnnouncements(initial);
    } else {
      setAnnouncements(local);
    }
  }, []);
  const handleCreate = () => {
    const title = prompt('Enter Alert Title:');
    const content = prompt('Enter Alert Details:');
    const type = prompt('Type (academic/alerts/sports/events):');
    if (!title || !content || !type) return;
     const newAnn = {
      id: Date.now(),
      title,
      content,
      type,
      date: new Date().toISOString().split('T')[0]
    };
    const updated = [newAnn, ...announcements];
    localStorage.setItem('mock_announcements', JSON.stringify(updated));
    setAnnouncements(updated);
  };
  const handleDelete = (row) => {
    if (!window.confirm(`Delete Alert: "${row.title}"?`)) return;
    const updated = announcements.filter(a => a.id !== row.id);
    localStorage.setItem('mock_announcements', JSON.stringify(updated));
    setAnnouncements(updated);
  };
  const columns = [
    { key: 'title', label: 'Title', sortable: true },
    { key: 'type', label: 'Category', sortable: true, render: (val) => <span className="badge bg-secondary">{val}</span> },
    { key: 'date', label: 'Date', sortable: true }
  ];
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <Megaphone size={28} className="text-info" /> Manage Announcements
          </h2>
          <p className="text-muted mb-0">Broadcast campus alerts, orientation updates, or scheduling details.</p>
        </div>
        <button className="btn glow-btn btn-sm d-flex align-items-center gap-1.5 px-3" onClick={handleCreate}>
          <Plus size={16} /> <span>New Announcement</span>
        </button>
      </div>
      <DataTable columns={columns} data={announcements} onDelete={handleDelete} searchPlaceholder="Search announcements..." />
    </div>
  );
};
export default ManageAnnouncements;