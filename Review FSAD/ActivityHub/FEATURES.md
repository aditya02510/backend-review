# ActivityHub - Student Extracurricular Activity Management Platform

A modern web application for organizing and managing student involvement in extracurricular activities such as clubs, sports, and events.

## Features

### 🎓 Student Features
- **Browse Activities**: Explore all available activities organized by category
- **Easy Registration**: Register for activities with one click
- **Track Participation**: View all activities you're registered for
- **Activity Details**: See detailed information about each activity including schedule, location, and capacity
- **Real-time Notifications**: Get instant feedback on your registrations

### 👨‍💼 Admin Features
- **Manage Activities**: Create, edit, and delete activities
- **Track Registrations**: View all student registrations with detailed analytics
- **Capacity Management**: Monitor and manage activity capacity
- **Export Data**: Export registrations to CSV for further analysis
- **Activity Statistics**: View real-time statistics on participation and capacity usage

## Project Structure

```
ActivityHub/
├── src/
│   ├── components/          # Reusable components
│   │   ├── ActivityCard.jsx
│   │   ├── ActivityManagement.jsx
│   │   ├── RegistrationsList.jsx
│   │   └── Notification.jsx
│   ├── context/            # State management
│   │   └── ActivityContext.jsx
│   ├── pages/             # Page components
│   │   ├── LoginPage.jsx
│   │   ├── StudentDashboard.jsx
│   │   └── AdminDashboard.jsx
│   ├── styles/            # CSS files
│   │   ├── LoginPage.css
│   │   ├── StudentDashboard.css
│   │   ├── AdminDashboard.css
│   │   ├── ActivityCard.css
│   │   ├── ActivityManagement.css
│   │   ├── RegistrationsList.css
│   │   └── Notification.css
│   ├── App.jsx            # Main app component with routing
│   ├── App.css            # Global styles
│   ├── main.jsx           # Entry point
│   └── index.css          # Global CSS
├── package.json           # Dependencies
├── vite.config.js         # Vite configuration
└── index.html             # HTML entry point
```

## Installation

1. Navigate to the project directory:
```bash
cd ActivityHub
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173/`

## Usage

### Login

The application has a flexible login system. You can log in as:

**Student Account:**
- Email: `student@school.edu`
- Role: Student (default selection)

**Admin Account:**
- Email: `admin@school.edu`
- Role: Administrator

Simply click on the role button and click "Login".

### Student Dashboard

Once logged in as a student, you can:
1. **Browse Activities** - Filter by category (STEM, Sports, Arts, Performing Arts, Games, etc.)
2. **View Details** - See activity schedule, location, and capacity
3. **Register** - Click "Register" button to join an activity
4. **Manage Registration** - View your registered activities and unregister if needed
5. **Track Capacity** - See how many spots are available

### Admin Dashboard

As an admin, you have two main sections:

**Manage Activities:**
- Create new activities with category, schedule, location, and capacity
- Edit existing activities
- Delete activities
- Set custom emojis/icons for activities

**View Registrations:**
- See all student registrations
- Filter by activity
- Sort by date, student name, or activity name
- Export registrations to CSV

## Technologies Used

- **React 19** - UI framework
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **CSS3** - Styling with CSS variables and Grid/Flexbox

## Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Data Management

The application uses **React Context API** for state management with mock data. The data persists during the session and includes:

- 6 pre-loaded activities
- Student and admin user accounts
- Registration tracking
- Notification system

### Sample Activities

1. **Robotics Club** - STEM (Wed & Fri 4:00 PM - 5:30 PM)
2. **Basketball Team** - Sports (Mon, Wed, Fri 5:00 PM - 6:30 PM)
3. **Art & Design Club** - Arts (Tue 3:30 PM - 5:00 PM)
4. **Coding Club** - STEM (Thu 4:00 PM - 5:30 PM)
5. **Drama Society** - Performing Arts (Sat 10:00 AM - 1:00 PM)
6. **Chess Club** - Games (Sun 2:00 PM - 4:00 PM)

## Key Features

### Authentication & Authorization
- Simple role-based access control
- Separate views for students and admins
- Protected routes with navigation

### Real-time Updates
- Instant capacity updates when registering/unregistering
- Live notification system
- Auto-updating registration counts

### Responsive Design
- Mobile-friendly interface
- Adaptive grid layouts
- Touch-friendly buttons and controls

### Data Export
- Export registrations as CSV
- Sortable and filterable registration list

## Color Scheme

The application uses a modern gradient color scheme:
- **Primary**: Indigo (#6366f1)
- **Secondary**: Red/Pink (#f5576c)
- **Success**: Green (#10b981)
- **Warning**: Amber (#f59e0b)
- **Danger**: Red (#ef4444)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

Potential features for future development:
- Email notifications for activity updates
- Activity waitlist functionality
- Student profiles with activity history
- Event attendance tracking
- Feedback and rating system
- Calendar view for activities
- Search and advanced filtering
- User authentication with database
- Activity reminders

## License

This project is created as part of the FSAD curriculum.
