import { useState } from 'react';
import { useActivityContext } from '../context/ActivityContext';
import ConfirmDialog from './ConfirmDialog';
import '../styles/ActivityCard.css';

export default function ActivityCard({ activity, isStudent = false, onEdit = null, onDelete = null }) {
  const { registerForActivity, unregisterFromActivity, isRegistered, currentUser, getRegistrationsForActivity, removeRegistration, lastRemoved, undoRemove, addNotification } = useActivityContext();
  const [showStudents, setShowStudents] = useState(false);
  const [studentsList, setStudentsList] = useState([]);
  const [confirm, setConfirm] = useState({ open: false, title: '', message: '', onConfirm: null });

  const userIsRegistered = isRegistered(activity.id);
  const isFull = activity.registered >= activity.capacity;

  const handleRegister = () => {
    if (!currentUser) {
      addNotification('Please login to register for activities.', 'warning');
      return;
    }
    setConfirm({
      open: true,
      title: 'Register',
      message: `Register for "${activity.name}"?`,
      onConfirm: () => {
        registerForActivity(activity.id);
        setConfirm(prev => ({ ...prev, open: false }));
      }
    });
  };

  const handleUnregister = () => {
    setConfirm({
      open: true,
      title: 'Unregister',
      message: `Unregister from "${activity.name}"?`,
      onConfirm: () => {
        unregisterFromActivity(activity.id);
        setConfirm(prev => ({ ...prev, open: false }));
      }
    });
  };

  return (
    <div className="activity-card">
      <div className="activity-header">
        <span className="activity-image">{activity.image}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="activity-category">{activity.category}</span>
          <span className="reg-count">{activity.registered}/{activity.capacity}</span>
        </div>
      </div>

      <div className="activity-body">
        <h3>{activity.name}</h3>
        <p className="description">{activity.description}</p>

        <div className="activity-details">
          <div className="detail-item">
            <span className="label">📅 Schedule:</span>
            <span>{activity.schedule}</span>
          </div>
          <div className="detail-item">
            <span className="label">📍 Location:</span>
            <span>{activity.location}</span>
          </div>
          <div className="detail-item">
            <span className="label">👥 Capacity:</span>
            <span>{activity.registered}/{activity.capacity}</span>
          </div>
        </div>

        <div className="capacity-bar">
          <div 
            className="capacity-fill"
            style={{ width: `${(activity.registered / activity.capacity) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="activity-footer">
        {isStudent && currentUser?.role === 'student' ? (
          <>
            {userIsRegistered ? (
              <button 
                className="btn btn-unregister"
                onClick={handleUnregister}
              >
                ✓ Registered
              </button>
            ) : (
              <button 
                className={`btn btn-register ${isFull ? 'disabled' : ''}`}
                onClick={handleRegister}
                disabled={isFull}
              >
                {isFull ? '❌ Full' : '➕ Register'}
              </button>
            )}
          </>
        ) : !isStudent && currentUser?.role === 'admin' ? (
          <div className="admin-buttons">
            {onEdit && <button className="btn btn-edit" onClick={() => onEdit(activity)}>✏️ Edit</button>}
            {onDelete && <button className="btn btn-delete" onClick={() => onDelete(activity.id)}>🗑️ Delete</button>}
            <button className="btn btn-secondary" onClick={() => {
              const regs = getRegistrationsForActivity ? getRegistrationsForActivity(activity.id) : [];
              setStudentsList(regs);
              setShowStudents(true);
            }}>👥 View Students</button>
          </div>
        ) : null}
      </div>
      {showStudents && (
        <div className="modal-overlay" onClick={() => setShowStudents(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Registered Students</h3>
            {studentsList.length === 0 ? (
              <p>No students registered yet.</p>
            ) : (
              <ul className="students-list">
                {studentsList.map(s => (
                  <li key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>{s.studentName} — {s.registeredDate}</span>
                      {currentUser?.role === 'admin' && (
                        <button className="btn btn-delete" style={{ marginLeft: 12 }} onClick={() => {
                          setConfirm({
                            open: true,
                            title: 'Remove Registration',
                            message: `Remove ${s.studentName} from ${activity.name}?`,
                            onConfirm: () => {
                              removeRegistration(s.id);
                              setStudentsList(prev => prev.filter(p => p.id !== s.id));
                              setConfirm(prev => ({ ...prev, open: false }));
                            }
                          });
                        }}>Remove</button>
                      )}
                  </li>
                ))}
              </ul>
            )}
            {lastRemoved && lastRemoved.activityId === activity.id && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                <div style={{ color: 'var(--gray-700)' }}>Removed {lastRemoved.studentName}</div>
                <div>
                  <button className="btn" onClick={() => {
                    undoRemove();
                    // refresh students list from context
                    const regs = getRegistrationsForActivity ? getRegistrationsForActivity(activity.id) : [];
                    setStudentsList(regs);
                  }}>Undo</button>
                </div>
              </div>
            )}
            <div style={{ textAlign: 'right', marginTop: 12 }}>
              <button className="btn btn-primary" onClick={() => setShowStudents(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
      <ConfirmDialog
        open={confirm.open}
        title={confirm.title}
        message={confirm.message}
        onConfirm={confirm.onConfirm}
        onCancel={() => setConfirm(prev => ({ ...prev, open: false }))}
      />
    </div>
  );
}
