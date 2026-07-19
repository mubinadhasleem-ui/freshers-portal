import React, { useState, useEffect } from 'react';
import ComplaintManager from '../../components/admin/ComplaintManager';
import { MessageSquare } from 'lucide-react';
import API from '../../services/api';
const ManageComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const fetchComplaints = async () => {
    try {
      const response = await API.get('/admin/complaints');
      setComplaints(response.data);
    } catch (err) {
      console.warn('Backend offline, loading complaints from local storage');
      const local = JSON.parse(localStorage.getItem('mock_complaints') || '[]');
      if (local.length === 0) {
        const initial = [
          {
            id: 1,
            subject: 'Hostel allocation details missing',
            description: 'I submitted my documents 3 days ago but haven\'t received any room booking update yet in Block B.',
            status: 'pending',
            createdAt: new Date().toISOString(),
            studentName: 'John Doe',
            studentEmail: 'johndoe@college.edu',
            adminRemarks: null
          },
           {
            id: 2,
            subject: 'Tuition fee payment confirmation pending',
            description: 'My transaction succeeded and amount was deducted, but portal still lists the fee as unpaid.',
            status: 'investigating',
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            studentName: 'Alice Vance',
            studentEmail: 'alicev@college.edu',
            adminRemarks: 'We are verifying the payment logs with the bank gateway logs.'
          }
        ];
        localStorage.setItem('mock_complaints', JSON.stringify(initial));
        setComplaints(initial);
      } else {
        setComplaints(local);
      }
    }
  };
  useEffect(() => {
    fetchComplaints();
  }, []);
  const handleUpdateStatus = async (id, status, adminRemarks) => {
    try {
        await API.put(`/admin/complaints/${id}`, { status, adminRemarks });
      fetchComplaints();
    } catch (err) {
      console.warn('Updating status offline:', err);
      const local = JSON.parse(localStorage.getItem('mock_complaints') || '[]');
      const updated = local.map(c => c.id === id ? { ...c, status, adminRemarks } : c);
      localStorage.setItem('mock_complaints', JSON.stringify(updated));
      setComplaints(updated);
      alert('Status updated successfully!');
    }
  };
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="mb-4">
        <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
          <MessageSquare size={28} className="text-info" /> Manage Student Complaints
        </h2>
        <p className="text-muted mb-0">Track and respond to queries and complaints submitted by first-year students.</p>
      </div>
      <ComplaintManager complaints={complaints} onUpdateStatus={handleUpdateStatus} />
    </div>
  );
};
export default ManageComplaints;