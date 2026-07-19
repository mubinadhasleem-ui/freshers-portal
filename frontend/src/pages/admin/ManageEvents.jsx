import React, { useState, useEffect } from 'react';
import DataTable from '../../components/admin/DataTable';
import EventForm from '../../components/admin/EventForm';
import { Calendar, Plus, ChevronLeft } from 'lucide-react';
import API from '../../services/api';
const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const fetchEvents = async () => {
    try {
      const response = await API.get('/events');
      setEvents(response.data);
    } catch (err) {
      console.warn('Backend offline, loading events from local storage');
      const localEvents = JSON.parse(localStorage.getItem('mock_events') || '[]');
      if (localEvents.length === 0) {
        // Initial setup
        const initial = [
             { id: 1, title: 'Freshers Welcome Party 2026', description: 'Join us for an epic night of music, dances, networking, and food! Bring your ID cards.', date: '2026-07-28', time: '6:00 PM - 10:00 PM', location: 'OAT Auditorium', category: 'cultural' },
          { id: 2, title: 'Annual Hackathon Launchpad', description: '48-hour team coding marathon for freshers. Exciting prizes and mentorship opportunities.', date: '2026-08-05', time: '9:00 AM onwards', location: 'Block C Lab 3', category: 'tech' }
        ];
        localStorage.setItem('mock_events', JSON.stringify(initial));
        setEvents(initial);
      } else {
        setEvents(localEvents);
      }
    }
  };
  useEffect(() => {
    fetchEvents();
  }, []);
  const handleCreateOrUpdate = async (formData) => {
    try {
      if (editingEvent) {
        await API.put(`/admin/events/${editingEvent.id}`, formData);
      } else {
        await API.post('/admin/events', formData);
      }
      fetchEvents();
      setEditingEvent(null);
      setIsAdding(false);
    } catch (err) {
      console.warn('Saving offline:', err);
      const localEvents = JSON.parse(localStorage.getItem('mock_events') || '[]');
      if (editingEvent) {
        const updated = localEvents.map(e => e.id === editingEvent.id ? { ...e, ...formData } : e);
        localStorage.setItem('mock_events', JSON.stringify(updated));
        setEvents(updated);
      } else {
        const newEvent = { id: Date.now(), ...formData };
        const updated = [...localEvents, newEvent];
        localStorage.setItem('mock_events', JSON.stringify(updated));
        setEvents(updated);
      }
      setEditingEvent(null);
      setIsAdding(false);
    }
  };
  const handleDelete = async (row) => {
    if (!window.confirm(`Are you sure you want to delete "${row.title}"?`)) return;
    try {
      await API.delete(`/admin/events/${row.id}`);
      fetchEvents();
    } catch (err) {
      console.warn('Deleting offline:', err);
      const localEvents = JSON.parse(localStorage.getItem('mock_events') || '[]');
      const updated = localEvents.filter(e => e.id !== row.id);
      localStorage.setItem('mock_events', JSON.stringify(updated));
      setEvents(updated);
    }
  };
  const columns = [
    { key: 'title', label: 'Event Title', sortable: true },
    { key: 'date', label: 'Date', sortable: true, render: (val) => new Date(val).toLocaleDateString() },
    { key: 'time', label: 'Time' },
    { key: 'location', label: 'Location' },
    { key: 'category', label: 'Category', render: (val) => <span className="badge bg-secondary text-capitalize">{val}</span> }
  ];
  return (
    <div className="container-fluid py-4 animate-fade-in-up">
      <div className="d-flex align-items-center justify-content-between mb-4">
         <div>
          <h2 className="text-white fw-bold mb-1 d-flex align-items-center gap-2">
            <Calendar size={28} className="text-info" /> Manage Events
          </h2>
          <p className="text-muted mb-0">Publish new orientation activities or edit calendar schedules.</p>
        </div>
        {!isAdding && !editingEvent && (
          <button 
            className="btn glow-btn btn-sm d-flex align-items-center gap-1.5 px-3"
            onClick={() => setIsAdding(true)}
          >
            <Plus size={16} /> <span>Create Event</span>
          </button>
        )}
      </div>
      {isAdding || editingEvent ? (
        <div>
          <button 
            className="btn btn-outline-secondary btn-sm mb-4 d-flex align-items-center gap-1.5"
            onClick={() => { setIsAdding(false); setEditingEvent(null); }}
          >
            <ChevronLeft size={16} /> Back to List
          </button>
          <EventForm 
            event={editingEvent} 
            onSubmit={handleCreateOrUpdate}
            onCancel={() => { setIsAdding(false); setEditingEvent(null); }} 
            /> 
             </div>
      ) : (
        <DataTable 
          columns={columns} 
          data={events} 
          onEdit={(row) => setEditingEvent(row)} 
          onDelete={handleDelete} 
          searchPlaceholder="Search events..."
        />
      )}
    </div>
  );
};
export default ManageEvents;

    