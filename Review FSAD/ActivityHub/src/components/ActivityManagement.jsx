import { useState } from 'react';
import { useActivityContext } from '../context/ActivityContext';
import ActivityCard from './ActivityCard';
import '../styles/ActivityManagement.css';

export default function ActivityManagement() {
  const { activities, createActivity, deleteActivity, updateActivity } = useActivityContext();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'STEM',
    schedule: '',
    location: '',
    capacity: 20,
    image: '📌'
  });

  const categories = ['STEM', 'Sports', 'Arts', 'Performing Arts', 'Games', 'Cultural', 'Academic'];
  const emojis = ['📌', '🤖', '🏀', '🎨', '🎭', '💻', '♟️', '🎬', '📖', '🎵'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'capacity' ? parseInt(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingId) {
      updateActivity(editingId, formData);
      setEditingId(null);
    } else {
      createActivity(formData);
    }

    setFormData({
      name: '',
      description: '',
      category: 'STEM',
      schedule: '',
      location: '',
      capacity: 20,
      image: '📌'
    });
    setShowForm(false);
  };

  const handleEdit = (activity) => {
    setFormData({
      name: activity.name,
      description: activity.description,
      category: activity.category,
      schedule: activity.schedule,
      location: activity.location,
      capacity: activity.capacity,
      image: activity.image
    });
    setEditingId(activity.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this activity?')) {
      deleteActivity(id);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      name: '',
      description: '',
      category: 'STEM',
      schedule: '',
      location: '',
      capacity: 20,
      image: '📌'
    });
  };

  return (
    <div className="activity-management">
      <div className="management-header">
        <h2>Manage Activities</h2>
        {!showForm && (
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            ➕ Add New Activity
          </button>
        )}
      </div>

      {showForm && (
        <div className="form-container">
          <h3>{editingId ? 'Edit Activity' : 'Create New Activity'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Activity Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="e.g., Robotics Club"
              />
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                placeholder="Describe the activity..."
                rows="3"
              ></textarea>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Icon</label>
                <select
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                >
                  {emojis.map(emoji => (
                    <option key={emoji} value={emoji}>{emoji}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Schedule *</label>
              <input
                type="text"
                name="schedule"
                value={formData.schedule}
                onChange={handleInputChange}
                required
                placeholder="e.g., Mon & Wed 4:00 PM - 5:30 PM"
              />
            </div>

            <div className="form-group">
              <label>Location *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
                placeholder="e.g., Lab 101"
              />
            </div>

            <div className="form-group">
              <label>Capacity *</label>
              <input
                type="number"
                name="capacity"
                value={formData.capacity}
                onChange={handleInputChange}
                required
                min="1"
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update Activity' : 'Create Activity'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="activities-list">
        <div className="activities-grid">
          {activities.map(activity => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              isStudent={false}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
