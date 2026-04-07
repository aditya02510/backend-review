import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useActivityContext } from '../context/ActivityContext';
import ActivityCard from '../components/ActivityCard';
import Notification from '../components/Notification';
import '../styles/StudentDashboard.css';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { currentUser, logout, activities, getStudentRegistrations, notifications } = useActivityContext();
  const [selectedCategory, setSelectedCategory] = useState('All');

  if (!currentUser) {
    navigate('/');
    return null;
  }

  const myRegistrations = getStudentRegistrations(currentUser.id);
  const categories = ['All', 'STEM', 'Sports', 'Arts', 'Performing Arts', 'Games'];
  
  const filteredActivities = selectedCategory === 'All' 
    ? activities 
    : activities.filter(a => a.category === selectedCategory);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="student-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1>📚 ActivityHub</h1>
          <p className="welcome">Welcome, {currentUser.name}!</p>
        </div>
        <div className="header-right">
          <div className="user-info">
            <span>{currentUser.email}</span>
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

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Stats Section */}
        <section className="stats-section">
          <div className="stat-card">
            <h3>My Activities</h3>
            <p className="stat-number">{myRegistrations.length}</p>
          </div>
          <div className="stat-card">
            <h3>Available</h3>
            <p className="stat-number">{activities.length}</p>
          </div>
          <div className="stat-card">
            <h3>Total Categories</h3>
            <p className="stat-number">{categories.length - 1}</p>
          </div>
        </section>

        {/* My Registrations */}
        {myRegistrations.length > 0 && (
          <section className="my-registrations">
            <h2>📋 My Registered Activities</h2>
            <div className="registrations-grid">
              {myRegistrations.map(reg => {
                const activity = activities.find(a => a.id === reg.activityId);
                return activity ? (
                  <div key={reg.id} className="registration-card">
                    <div className="reg-icon">{activity.image}</div>
                    <div className="reg-content">
                      <h4>{activity.name}</h4>
                      <p>📅 {activity.schedule}</p>
                      <p>📍 {activity.location}</p>
                      <p className="registered-date">Registered: {reg.registeredDate}</p>
                    </div>
                  </div>
                ) : null;
              })}
            </div>
          </section>
        )}

        {/* Filter and Activities */}
        <section className="activities-section">
          <h2>🎯 Browse All Activities</h2>
          
          <div className="category-filter">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="activities-grid">
            {filteredActivities.length > 0 ? (
              filteredActivities.map(activity => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  isStudent={true}
                />
              ))
            ) : (
              <div className="no-activities">
                <p>No activities found in this category.</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
