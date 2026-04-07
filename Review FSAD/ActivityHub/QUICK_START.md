# ActivityHub - Quick Start Guide

## 🚀 Quick Setup (5 minutes)

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- A modern web browser

### Installation

```bash
# 1. Navigate to project directory
cd ActivityHub

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open browser
# Visit: http://localhost:5173/
```

## 🎯 Quick Test

### Test as Student
1. Click **Student** button (default selected)
2. Click **Login**
3. Browse activities and register
4. Click **Logout**

### Test as Admin
1. Click **Administrator** button
2. Click **Login**
3. Create/Edit/Delete activities
4. View and export registrations
5. Click **Logout**

## 📁 Key Files

### Core Files
- `src/App.jsx` - Main app with routing
- `src/context/ActivityContext.jsx` - State management
- `src/pages/` - Page components
- `src/components/` - Reusable components
- `src/styles/` - CSS files

### Configuration
- `package.json` - Dependencies
- `vite.config.js` - Vite settings
- `.eslintrc.js` - Linting rules

## 🔧 Available Scripts

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Check code quality
```

## 📊 Project Statistics

- **Components**: 4 main components
- **Pages**: 3 pages
- **Context Providers**: 1 (ActivityContext)
- **Routes**: 3 routes
- **Activities**: 6 pre-loaded
- **Styles**: 8 CSS files
- **Lines of Code**: ~2000+

## 🎨 Color Scheme

```
Primary:   #6366f1 (Indigo)
Secondary: #ec4899 (Pink)
Success:   #10b981 (Green)
Warning:   #f59e0b (Amber)
Danger:    #ef4444 (Red)
```

## 📚 Documentation

- `README.md` - Project overview
- `USER_GUIDE.md` - How to use the app
- `FEATURES.md` - Feature list
- `IMPLEMENTATION.md` - What was built
- `TECHNICAL.md` - Architecture details
- `QUICK_START.md` - This file

## 🔐 Default Test Accounts

**Student**
- Email: student@school.edu
- Password: (no password required)

**Admin**
- Email: admin@school.edu
- Password: (no password required)

## ✅ Features At a Glance

### Student Features
✓ Login with role selection
✓ Browse activities by category
✓ Register for activities
✓ View registered activities
✓ Unregister from activities
✓ Real-time notifications
✓ Capacity tracking

### Admin Features
✓ Create activities
✓ Edit activities
✓ Delete activities
✓ View all registrations
✓ Filter & sort registrations
✓ Export to CSV
✓ View statistics

## 🛠️ Customization

### Change Colors
Edit `:root` in `src/App.css`

### Add Activities
Edit mock data in `src/context/ActivityContext.jsx`

### Add Routes
Edit routing in `src/App.jsx`

### Modify Styles
Edit CSS files in `src/styles/`

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 5173 already in use | Change port: `vite --port 3000` |
| npm install fails | Clear cache: `npm cache clean --force` |
| Styles not loading | Check CSS import paths |
| Notifications not showing | Perform an action and check top-right |

## 📈 Next Steps

### To Learn More
1. Read `USER_GUIDE.md` for detailed usage
2. Check `TECHNICAL.md` for architecture
3. Review `IMPLEMENTATION.md` for features

### To Extend
1. Add database backend
2. Implement user authentication
3. Add email notifications
4. Create activity calendar view
5. Add user profiles

### To Deploy
1. Build: `npm run build`
2. Host on Vercel, Netlify, or any static host
3. Configure database for production
4. Set up authentication

## 📞 Support

- Check the User Guide for usage questions
- Check Technical.md for architecture questions
- Review code comments for implementation details
- Test with default credentials provided

## 🎓 Learning Outcomes

By exploring this project, you'll understand:
- React component structure
- Context API for state management
- React Router for navigation
- CSS Grid and Flexbox layouts
- Form handling and validation
- Data export functionality
- Responsive web design
- Component composition

## 📋 Checklist for First Time Use

- [ ] Install Node.js
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Open http://localhost:5173/
- [ ] Test as student
- [ ] Test as admin
- [ ] Explore all features
- [ ] Review documentation

## 🎉 You're Ready!

The application is fully functional and ready to use. Start by logging in and exploring the features. Enjoy!

---

**Version**: 1.0
**Last Updated**: February 2025
**Status**: ✅ Production Ready (for demo/learning)
