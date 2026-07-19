import React from 'react';
import { CheckCircle } from 'lucide-react';

const EventForm = ({ event, formData, handleChange, handleSubmit, onCancel }) => {
  return (
    <form onSubmit={handleSubmit} className="glass-card p-4 rounded-4">
      <div className="row g-3">
        <div className="col-md-12">
          <label className="form-label text-muted small">Event Title</label>
          <input
            type="text"
            name="title"
            required
            className="form-control glass-input"
            placeholder="e.g. Freshers Welcome Bash"
            value={formData.title || ''}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label text-muted small">Date</label>
          <input
            type="date"
            name="date"
            required
            className="form-control glass-input"
            value={formData.date || ''}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label text-muted small">Time</label>
          <input
            type="time"
            name="time"
            required
            className="form-control glass-input"
            value={formData.time || ''}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-12">
          <label className="form-label text-muted small">Description</label>
          <textarea
            name="description"
            rows="3"
            className="form-control glass-input"
            placeholder="Describe the event"
            value={formData.description || ''}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label text-muted small">Location</label>
          <input
            type="text"
            name="location"
            required
            className="form-control glass-input"
            placeholder="e.g. Open Air Theatre (OAT)"
            value={formData.location || ''}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label text-muted small">Interests / Category Tag</label>
          <select
            name="category"
            className="form-select glass-input"
            value={formData.category || 'General'}
            onChange={handleChange}
          >
            <option value="General">General / All</option>
            <option value="tech">Technology / Programming</option>
            <option value="sports">Sports / Athletics</option>
            <option value="music">Music / Concerts</option>
            <option value="cultural">Cultural / Arts</option>
            <option value="orientation">Academic / Orientation</option>
          </select>
        </div>
      </div>

      <div className="d-flex justify-content-end gap-3 mt-4 pt-3 border-top border-secondary">
        {onCancel && (
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn glow-btn btn-sm d-flex align-items-center gap-2 px-4">
          <CheckCircle size={16} />
          <span>{event ? 'Save Changes' : 'Publish Event'}</span>
        </button>
      </div>
    </form>
  );
};

export default EventForm;
