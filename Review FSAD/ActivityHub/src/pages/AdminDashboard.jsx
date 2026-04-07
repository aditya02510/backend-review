import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useActivityContext } from '../context/ActivityContext';
import ActivityManagement from '../components/ActivityManagement';
import RegistrationsList from '../components/RegistrationsList';
import Notification from '../components/Notification';
import '../styles/AdminDashboard.css';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { currentUser, logout, activities, getAllRegistrations, notifications } = useActivityContext();
  const [activeTab, setActiveTab] = useState('activities');

  if (!currentUser || currentUser.role !== 'admin') {
    navigate('/');
    return null;
  }

  const allRegistrations = getAllRegistrations();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Calculate stats
  const totalStudents = new Set(allRegistrations.map(r => r.studentId)).size;
  const totalRegistrations = allRegistrations.length;
  const avgCapacityUsage = activities.length > 0 
    ? Math.round((activities.reduce((sum, a) => sum + a.registered, 0) / activities.reduce((sum, a) => sum + a.capacity, 0)) * 100)
    : 0;

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="admin-header">
        <div className="header-left">
          <h1>📊 ActivityHub Admin</h1>
          <p className="admin-title">Administration Panel</p>
        </div>
        <div className="header-right">
          <div className="user-info">
            <span>{currentUser.name}</span>
            <span className="email">{currentUser.email}</span>
            <span className="role-badge">{currentUser.role}</span>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="notifications-container">
          {notifications.map(notif => (
            <Notification key={notif.id} notification={notif} />
          ))}
        </div>
      )}

      {/* Stats Section */}
      <section className="admin-stats">
        <div className="stat-box">
          <h3>📌 Total Activities</h3>
          <p className="big-number">{activities.length}</p>
        </div>
        <div className="stat-box">
          <h3>👥 Students Registered</h3>
          <p className="big-number">{totalStudents}</p>
        </div>
        <div className="stat-box">
          <h3>📝 Total Registrations</h3>
          <p className="big-number">{totalRegistrations}</p>
        </div>
        <div className="stat-box">
          <h3>📈 Capacity Usage</h3>
          <p className="big-number">{avgCapacityUsage}%</p>
        </div>
      </section>

      {/* Tabs */}
      <div className="admin-tabs">
        <button 
          className={`tab-btn ${activeTab === 'activities' ? 'active' : ''}`}
          onClick={() => setActiveTab('activities')}
        >
          ⚙️ Manage Activities
        </button>
        <button 
          className={`tab-btn ${activeTab === 'registrations' ? 'active' : ''}`}
          onClick={() => setActiveTab('registrations')}
        >
          📋 View Registrations
        </button>
      </div>

      {/* Tab Content */}
      <main className="admin-main">
        {activeTab === 'activities' && <ActivityManagement />}
        {activeTab === 'registrations' && <RegistrationsList registrations={allRegistrations} />}
      </main>
    </div>
  );
}
