import { useState } from 'react';
import '../styles/RegistrationsList.css';

export default function RegistrationsList({ registrations }) {
  const [selectedActivity, setSelectedActivity] = useState('All');
  const [sortBy, setSortBy] = useState('date');

  // Get unique activity names
  const activities = ['All', ...new Set(registrations.map(r => r.activityName))];

  // Filter and sort registrations
  let filteredRegistrations = selectedActivity === 'All'
    ? registrations
    : registrations.filter(r => r.activityName === selectedActivity);

  if (sortBy === 'date') {
    filteredRegistrations = [...filteredRegistrations].reverse();
  } else if (sortBy === 'name') {
    filteredRegistrations = [...filteredRegistrations].sort((a, b) => 
      a.studentName.localeCompare(b.studentName)
    );
  } else if (sortBy === 'activity') {
    filteredRegistrations = [...filteredRegistrations].sort((a, b) => 
      a.activityName.localeCompare(b.activityName)
    );
  }

  const exportToCSV = () => {
    const headers = ['Student Name', 'Activity', 'Registration Date', 'Status'];
    const rows = filteredRegistrations.map(r => [
      r.studentName,
      r.activityName,
      r.registeredDate,
      r.status
    ]);

    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
      csv += row.map(cell => `"${cell}"`).join(',') + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'registrations.csv';
    a.click();
  };

  return (
    <div className="registrations-list">
      <div className="list-header">
        <h2>Student Registrations</h2>
        <button className="btn btn-secondary" onClick={exportToCSV}>
          📥 Export to CSV
        </button>
      </div>

      <div className="list-controls">
        <div className="filter-group">
          <label>Filter by Activity:</label>
          <select value={selectedActivity} onChange={(e) => setSelectedActivity(e.target.value)}>
            {activities.map(activity => (
              <option key={activity} value={activity}>{activity}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="date">Registration Date (Latest)</option>
            <option value="name">Student Name</option>
            <option value="activity">Activity Name</option>
          </select>
        </div>

        <div className="count-info">
          Total: {filteredRegistrations.length} registration{filteredRegistrations.length !== 1 ? 's' : ''}
        </div>
      </div>

      {filteredRegistrations.length > 0 ? (
        <div className="table-container">
          <table className="registrations-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Student Name</th>
                <th>Activity</th>
                <th>Registration Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredRegistrations.map((reg, index) => (
                <tr key={reg.id}>
                  <td>{index + 1}</td>
                  <td>{reg.studentName}</td>
                  <td>{reg.activityName}</td>
                  <td>{reg.registeredDate}</td>
                  <td>
                    <span className={`status status-${reg.status}`}>
                      {reg.status === 'registered' ? '✓ Registered' : reg.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="no-registrations">
          <p>No registrations found.</p>
        </div>
      )}
    </div>
  );
}
