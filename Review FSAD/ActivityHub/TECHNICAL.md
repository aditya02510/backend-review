# ActivityHub - Technical Documentation

## Architecture Overview

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     React Application                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │            React Router (BrowserRouter)             │   │
│  └─────────────────────────────────────────────────────┘   │
│                           │                                  │
│         ┌─────────────────┼─────────────────┐              │
│         ▼                 ▼                 ▼               │
│    LoginPage         Dashboard          AdminDash          │
│                     (Student)           (Admin)            │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │         ActivityContext (State Management)          │   │
│  ├─────────────────────────────────────────────────────┤   │
│  │  • User Authentication                              │   │
│  │  • Activities (CRUD)                                │   │
│  │  • Registrations (Create/Delete)                    │   │
│  │  • Notifications (Toast system)                     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## State Management (Context API)

### ActivityContext Structure

```javascript
{
  // User Management
  currentUser: { id, name, email, role },
  login(email): void,
  logout(): void,
  
  // Activity Management
  activities: Activity[],
  createActivity(newActivity): boolean,
  updateActivity(id, updates): boolean,
  deleteActivity(id): boolean,
  
  // Registration Management
  registrations: Registration[],
  registerForActivity(activityId): boolean,
  unregisterFromActivity(activityId): boolean,
  getStudentRegistrations(studentId): Registration[],
  getAllRegistrations(): Registration[],
  isRegistered(activityId): boolean,
  
  // Notification System
  notifications: Notification[],
  addNotification(message, type): void
}
```

## Component Hierarchy

```
App
├── BrowserRouter
│   └── Routes
│       ├── LoginPage
│       │   └── ActivityContext.useContext()
│       │
│       ├── StudentDashboard (protected)
│       │   ├── ActivityCard (multiple)
│       │   │   └── Notification handlers
│       │   └── Notification (toast display)
│       │
│       └── AdminDashboard (protected)
│           ├── ActivityManagement
│           │   ├── ActivityCard (edit/delete)
│           │   └── Form (create/update)
│           │
│           ├── RegistrationsList
│           │   ├── Filters & Sorting
│           │   └── CSV Export
│           │
│           └── Notification (toast display)
```

## Data Flow

### Registration Flow

```
User clicks Register
         │
         ▼
ActivityCard component triggered
         │
         ▼
registerForActivity() called in Context
         │
    ┌────┴────┐
    ▼         ▼
Check capacity   Check if already registered
    │             │
    ▼             ▼
If valid:
  • Create registration object
  • Update activities array
  • Increase registered count
  • Add success notification
  • Return true
         │
         ▼
UI updates through re-render
         │
         ▼
Notification displayed
Activity card button changed to "✓ Registered"
```

### Admin Activity Creation Flow

```
Admin fills form
         │
         ▼
Click "Create Activity"
         │
         ▼
handleSubmit() triggered
         │
         ▼
Validate form data
         │
    ┌────┴────┐
    ▼         ▼
Valid    Invalid
    │
    ▼
createActivity() in Context
         │
         ▼
Add to activities array
Add success notification
         │
         ▼
Form cleared
Activity appears in list
```

## Styling Architecture

### CSS Organization

- **Global Styles** (`index.css`, `App.css`)
  - CSS variables for colors
  - Base element styling
  - Typography

- **Component Styles**
  - Each component has its own CSS file
  - Component-scoped styling
  - Responsive breakpoints

### CSS Variables

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #ec4899;
  --success-color: #10b981;
  --warning-color: #f59e0b;
  --danger-color: #ef4444;
  --gray-*: various shades
}
```

### Responsive Design Strategy

- Mobile-first approach
- Breakpoint at 768px
- Grid layouts: `grid-template-columns: repeat(auto-fill, minmax(...))`
- Flexbox for navigation and controls

## Key Features Implementation

### 1. Authentication & Authorization

```javascript
// In LoginPage
const handleLogin = () => {
  if (selectedRole === 'admin') {
    login('admin@school.edu');  // Sets admin user
    navigate('/admin');          // Routes to admin dashboard
  } else {
    login('student@school.edu'); // Sets student user
    navigate('/dashboard');      // Routes to student dashboard
  }
};
```

**Protection:** Dashboard components check `currentUser?.role` to prevent unauthorized access.

### 2. Activity Registration System

```javascript
// Context function
registerForActivity(activityId) {
  // Check: user exists, activity exists
  // Check: not already registered
  // Check: capacity available
  
  if (valid) {
    // Create registration
    // Update activity registered count
    // Add notification
    return true;
  }
  return false;
}
```

### 3. Role-Based Access Control

```javascript
// StudentDashboard
if (!currentUser || currentUser.role !== 'student') {
  navigate('/'); // Redirect unauthorized users
}

// AdminDashboard
if (!currentUser || currentUser.role !== 'admin') {
  navigate('/'); // Redirect unauthorized users
}
```

### 4. Notification System

```javascript
// Auto-dismissing toast notifications
addNotification(message, type = 'info') {
  const notification = { id: Date.now(), message, type, timestamp };
  setNotifications([notification, ...notifications]);
  
  // Auto-remove after 4 seconds
  setTimeout(() => {
    setNotifications(prev => 
      prev.filter(n => n.id !== notification.id)
    );
  }, 4000);
}
```

### 5. CSV Export Functionality

```javascript
// RegistrationsList component
exportToCSV() {
  const headers = ['Student Name', 'Activity', 'Date', 'Status'];
  const csv = headers.join(',') + '\n' + 
              registrations.map(r => [
                r.studentName, 
                r.activityName, 
                r.registeredDate, 
                r.status
              ]).join('\n');
  
  // Create blob and trigger download
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  // Download file
}
```

## Performance Considerations

### Optimization Techniques

1. **Component Structure**
   - Separate components for independent features
   - Reduce re-render scope

2. **State Updates**
   - Batch related state updates
   - Use array methods (map, filter) for immutability

3. **Event Handlers**
   - Direct handler references
   - No unnecessary wrapper functions

4. **CSS Performance**
   - CSS variables for theme switching
   - Hardware-accelerated transforms
   - Minimal animation scope

## Error Handling

### User Input Validation

```javascript
// Activity creation validation
if (!formData.name || !formData.description) {
  // Validation error - form has required fields
}

// Registration validation
if (isFull || alreadyRegistered) {
  // Prevent registration
  return false;
}
```

### Routing Protection

```javascript
// Protected route check
if (!currentUser) {
  navigate('/'); // Redirect to login
}
```

## Testing Strategy

### Manual Testing Checklist

- **Student Flow**
  - [ ] Login as student
  - [ ] Browse activities
  - [ ] Filter by category
  - [ ] Register for activity
  - [ ] View registered activities
  - [ ] Unregister from activity
  - [ ] Receive notifications
  - [ ] Logout

- **Admin Flow**
  - [ ] Login as admin
  - [ ] Create new activity
  - [ ] Edit existing activity
  - [ ] Delete activity
  - [ ] View registrations
  - [ ] Filter registrations
  - [ ] Sort registrations
  - [ ] Export CSV
  - [ ] View statistics
  - [ ] Logout

## Deployment Considerations

### For Production

1. **Build Process**
   ```bash
   npm run build
   ```
   Creates optimized build in `dist/` folder

2. **Environment Variables** (Future)
   - Database URLs
   - API endpoints
   - Authentication keys

3. **Database Integration** (Future)
   - Replace mock data with backend
   - Implement persistent storage
   - Add proper authentication

4. **Security** (Future)
   - Implement JWT authentication
   - Validate all inputs server-side
   - Use HTTPS
   - Implement CORS properly

## Code Quality

### Naming Conventions

- **Components**: PascalCase (`ActivityCard`, `StudentDashboard`)
- **Functions**: camelCase (`registerForActivity`, `handleLogin`)
- **Variables**: camelCase (`selectedRole`, `currentUser`)
- **CSS Classes**: kebab-case (`login-container`, `role-btn`)
- **Constants**: UPPER_SNAKE_CASE (`MOCK_ACTIVITIES`)

### File Organization

- Components grouped by feature
- Styles co-located with components
- Context isolated in separate folder
- Pages separately organized
- Clear naming for easy navigation

## Scalability

### To Add Features

1. **New Activity Type**: Update category enum in context
2. **Additional Admin Features**: Add new tab component
3. **Student Features**: Extend StudentDashboard
4. **New Page**: Create in pages/, add route
5. **New Component**: Create in components/, import where needed

### To Scale to Production

1. Replace Context API with Redux or Zustand
2. Implement backend API
3. Add database (MongoDB, PostgreSQL, etc.)
4. Implement proper authentication
5. Add error handling and logging
6. Implement caching strategies
7. Add analytics
8. Implement real-time updates (WebSocket)

## Resources

- React Documentation: https://react.dev
- React Router: https://reactrouter.com
- Vite: https://vitejs.dev
- CSS Grid: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout
- JavaScript: https://developer.mozilla.org/en-US/docs/Web/JavaScript
