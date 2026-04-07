import { createContext, useState, useContext, useEffect, useRef } from 'react';

const ActivityContext = createContext();

export const useActivityContext = () => {
  const context = useContext(ActivityContext);
  if (!context) {
    throw new Error('useActivityContext must be used within ActivityProvider');
  }
  return context;
};

// Mock data
const MOCK_ACTIVITIES = [
  {
    id: 1,
    name: 'Robotics Club',
    description: 'Build and program robots for competitions',
    category: 'STEM',
    schedule: 'Wed & Fri 4:00 PM - 5:30 PM',
    location: 'Lab 101',
    capacity: 20,
    registered: 15,
    image: '🤖'
  },
  {
    id: 2,
    name: 'Basketball Team',
    description: 'Competitive basketball - All levels welcome',
    category: 'Sports',
    schedule: 'Mon, Wed, Fri 5:00 PM - 6:30 PM',
    location: 'Gymnasium',
    capacity: 12,
    registered: 10,
    image: '🏀'
  },
  {
    id: 3,
    name: 'Art & Design Club',
    description: 'Explore digital and traditional art forms',
    category: 'Arts',
    schedule: 'Tuesday 3:30 PM - 5:00 PM',
    location: 'Studio 202',
    capacity: 25,
    registered: 18,
    image: '🎨'
  },
  {
    id: 4,
    name: 'Coding Club',
    description: 'Learn web development and competitive programming',
    category: 'STEM',
    schedule: 'Thu 4:00 PM - 5:30 PM',
    location: 'Computer Lab',
    capacity: 30,
    registered: 25,
    image: '💻'
  },
  {
    id: 5,
    name: 'Drama Society',
    description: 'Theater productions and acting classes',
    category: 'Performing Arts',
    schedule: 'Sat 10:00 AM - 1:00 PM',
    location: 'Auditorium',
    capacity: 40,
    registered: 35,
    image: '🎭'
  },
  {
    id: 6,
    name: 'Chess Club',
    description: 'Casual and competitive chess matches',
    category: 'Games',
    schedule: 'Sunday 2:00 PM - 4:00 PM',
    location: 'Library Room 5',
    capacity: 15,
    registered: 8,
    image: '♟️'
  }
];

const ADMIN_USER = {
  id: 'admin1',
  name: 'Admin User',
  email: 'admin@school.edu',
  role: 'admin'
};

const STUDENT_USER = {
  id: 'student1',
  name: 'John Doe',
  email: 'student@school.edu',
  role: 'student'
};

export const ActivityProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [activities, setActivities] = useState(MOCK_ACTIVITIES);
  const [registrations, setRegistrations] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [lastRemoved, setLastRemoved] = useState(null);
  const removeTimerRef = useRef(null);

  const login = (payload) => {
    // Accept either an email string (legacy/admin) or a user object stored at registration
    if (typeof payload === 'string') {
      if (payload === 'admin@school.edu') {
        setCurrentUser(ADMIN_USER);
      } else {
        setCurrentUser(STUDENT_USER);
      }
    } else if (payload && payload.email) {
      setCurrentUser({
        id: payload.id || `student-${Date.now()}`,
        name: payload.name || 'Student',
        email: payload.email,
        role: payload.role || 'student'
      });
    }
  };

  useEffect(() => {
    // initialize user from localStorage if available
    try {
      const rawUser = localStorage.getItem('user');
      if (rawUser) {
        const u = JSON.parse(rawUser);
        if (u && u.email) {
          setCurrentUser({ id: u.id || 'student1', name: u.name, email: u.email, role: u.role || 'student' });
        }
      }

      const rawActivities = localStorage.getItem('activities');
      if (rawActivities) {
        setActivities(JSON.parse(rawActivities));
      }

      const rawRegs = localStorage.getItem('registrations');
      if (rawRegs) {
        setRegistrations(JSON.parse(rawRegs));
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // persist activities and registrations to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('activities', JSON.stringify(activities));
    } catch (e) {}
  }, [activities]);

  useEffect(() => {
    try {
      localStorage.setItem('registrations', JSON.stringify(registrations));
    } catch (e) {}
  }, [registrations]);

  const logout = () => {
    setCurrentUser(null);
    // keep registrations and activities persisted; only clear current user and notifications
    setNotifications([]);
  };

  const registerForActivity = (activityId) => {
    if (!currentUser) return false;

    const activity = activities.find(a => a.id === activityId);
    if (!activity) return false;

    if (registrations.some(r => r.studentId === currentUser.id && r.activityId === activityId)) {
      return false;
    }

    if (activity.registered >= activity.capacity) {
      return false;
    }

    const registration = {
      id: Date.now(),
      studentId: currentUser.id,
      studentName: currentUser.name,
      activityId: activityId,
      activityName: activity.name,
      registeredDate: new Date().toLocaleDateString(),
      status: 'registered'
    };

    const nextRegs = [...registrations, registration];
    setRegistrations(nextRegs);

    // Update activity registered count
    const nextActivities = activities.map(a =>
      a.id === activityId ? { ...a, registered: a.registered + 1 } : a
    );
    setActivities(nextActivities);

    // Add notification
    addNotification(`Successfully registered for ${activity.name}!`, 'success');
    return true;
  };

  const unregisterFromActivity = (activityId) => {
    if (!currentUser) return false;

    const registration = registrations.find(
      r => r.studentId === currentUser.id && r.activityId === activityId
    );

    if (!registration) return false;

    const nextRegs = registrations.filter(r => r.id !== registration.id);
    setRegistrations(nextRegs);

    // Update activity registered count
    const nextActivities = activities.map(a =>
      a.id === activityId ? { ...a, registered: Math.max(0, a.registered - 1) } : a
    );
    setActivities(nextActivities);

    const activity = activities.find(a => a.id === activityId);
    addNotification(`Unregistered from ${activity?.name}`, 'info');
    return true;
  };

  const addNotification = (message, type = 'info', action = null) => {
    const id = Date.now();
    const wrappedAction = action
      ? {
          label: action.label,
          onClick: () => {
            try {
              action.onClick && action.onClick();
            } catch (e) {}
            setNotifications(prev => prev.filter(n => n.id !== id));
          }
        }
      : null;

    const notification = {
      id,
      message,
      type,
      action: wrappedAction,
      timestamp: new Date()
    };

    setNotifications(prev => [notification, ...prev]);

    // Auto-remove after 6 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 6000);
  };

  const updateActivity = (activityId, updates) => {
    if (currentUser?.role !== 'admin') return false;
    
    setActivities(activities.map(a =>
      a.id === activityId ? { ...a, ...updates } : a
    ));
    
    addNotification('Activity updated successfully', 'success');
    return true;
  };

  const deleteActivity = (activityId) => {
    if (currentUser?.role !== 'admin') return false;
    
    setActivities(activities.filter(a => a.id !== activityId));
    setRegistrations(registrations.filter(r => r.activityId !== activityId));
    addNotification('Activity deleted', 'info');
    return true;
  };

  const createActivity = (newActivity) => {
    if (currentUser?.role !== 'admin') return false;
    
    const activity = {
      id: Date.now(),
      ...newActivity,
      registered: 0
    };
    
    setActivities([...activities, activity]);
    addNotification('Activity created successfully', 'success');
    return true;
  };

  const getStudentRegistrations = (studentId) => {
    return registrations.filter(r => r.studentId === studentId);
  };

  const getRegistrationsForActivity = (activityId) => {
    return registrations.filter(r => r.activityId === activityId);
  };

  const removeRegistration = (registrationId) => {
    if (currentUser?.role !== 'admin') return false;

    const reg = registrations.find(r => r.id === registrationId);
    if (!reg) return false;

    const nextRegs = registrations.filter(r => r.id !== registrationId);
    setRegistrations(nextRegs);

    // Decrement activity registered count
    const nextActivities = activities.map(a =>
      a.id === reg.activityId ? { ...a, registered: Math.max(0, a.registered - 1) } : a
    );
    setActivities(nextActivities);

    // store last removed for undo
    setLastRemoved(reg);
    if (removeTimerRef.current) clearTimeout(removeTimerRef.current);
    removeTimerRef.current = setTimeout(() => setLastRemoved(null), 8000);

    addNotification(
      `Removed registration for ${reg.studentName} from ${reg.activityName}`,
      'info',
      { label: 'Undo', onClick: undoRemove }
    );
    return true;
  };

  const undoRemove = () => {
    if (!lastRemoved) return false;

    // restore registration
    setRegistrations(prev => [...prev, lastRemoved]);

    // increment activity count back
    setActivities(prev => prev.map(a => a.id === lastRemoved.activityId ? { ...a, registered: (a.registered || 0) + 1 } : a));

    addNotification(`Restored registration for ${lastRemoved.studentName}`, 'success');
    setLastRemoved(null);
    if (removeTimerRef.current) {
      clearTimeout(removeTimerRef.current);
      removeTimerRef.current = null;
    }
    return true;
  };

  const getAllRegistrations = () => {
    return registrations;
  };

  const isRegistered = (activityId) => {
    if (!currentUser) return false;
    return registrations.some(r => r.studentId === currentUser.id && r.activityId === activityId);
  };

  const value = {
    currentUser,
    activities,
    registrations,
    notifications,
    login,
    logout,
    registerForActivity,
    unregisterFromActivity,
    addNotification,
    updateActivity,
    deleteActivity,
    createActivity,
    getStudentRegistrations,
    getRegistrationsForActivity,
    removeRegistration,
    lastRemoved,
    undoRemove,
    getAllRegistrations,
    isRegistered
  };

  return (
    <ActivityContext.Provider value={value}>
      {children}
    </ActivityContext.Provider>
  );
};
