# ActivityHub User Guide

## Getting Started

### Starting the Application

1. Open your terminal/command prompt
2. Navigate to the ActivityHub directory
3. Run the following commands:

```bash
npm install    # Install dependencies (first time only)
npm run dev    # Start development server
```

4. Open your browser and go to `http://localhost:5173/`

## Login Instructions

### For Students

1. On the login page, **Student** is selected by default
2. Click the blue **Login** button
3. You'll be taken to the Student Dashboard

### For Administrators

1. On the login page, click the **Administrator** button
2. The button will highlight to show it's selected
3. Click the blue **Login** button
4. You'll be taken to the Admin Dashboard

## Student Guide

### Browsing Activities

1. **View Statistics**
   - Top cards show: My Activities, Available Activities, Total Categories
   
2. **My Registered Activities**
   - If you've registered for activities, they appear in this section
   - Shows activity details: schedule, location, registration date

3. **Browse Categories**
   - Click on category buttons to filter activities
   - Categories: All, STEM, Sports, Arts, Performing Arts, Games
   - Click "All" to see all activities again

### Registering for Activities

1. Find an activity you're interested in
2. Look at the details:
   - **Icon** - Visual identifier
   - **Title** - Activity name
   - **Description** - What the activity is about
   - **Schedule** - When it meets
   - **Location** - Where it meets
   - **Capacity** - How many students can join (e.g., 15/20)
   - **Capacity bar** - Visual representation of available spots

3. To register:
   - Click the **"➕ Register"** button
   - You'll get a success notification
   - Your registered activities appear in "My Registered Activities"

4. To unregister:
   - Go to "My Registered Activities"
   - Click the **"✓ Registered"** button (appears as green)
   - You'll get a confirmation notification

### Understanding Activity Status

- **➕ Register** - Available, spots open
- **❌ Full** - Activity is full, no more spots
- **✓ Registered** - You're already registered
- **Capacity bar** - Shows how many spots are filled (green bar)

### Notifications

- Green notifications appear at the top right for successful actions
- Automatically disappear after 4 seconds
- Include messages like "Successfully registered for [Activity]!"

---

## Administrator Guide

### Accessing Admin Features

1. Login as Administrator
2. See the Admin Dashboard with:
   - 4 statistics cards at the top
   - 2 tabs: "⚙️ Manage Activities" and "📋 View Registrations"

### Understanding Dashboard Statistics

- **📌 Total Activities** - How many activities exist
- **👥 Students Registered** - Number of unique students with registrations
- **📝 Total Registrations** - Total registration entries
- **📈 Capacity Usage** - Average percentage of capacity used

### Managing Activities

#### Creating a New Activity

1. Click **"⚙️ Manage Activities"** tab
2. Click **"➕ Add New Activity"** button
3. Fill in the form:
   - **Activity Name*** - Required. Give your activity a clear name
   - **Description*** - Required. Explain what the activity is about
   - **Category*** - Select from: STEM, Sports, Arts, Performing Arts, Games, Cultural, Academic
   - **Icon** - Choose an emoji to represent the activity
   - **Schedule*** - When the activity meets (e.g., "Mon & Wed 4:00 PM - 5:30 PM")
   - **Location*** - Where it meets (e.g., "Lab 101")
   - **Capacity*** - Maximum number of students allowed

4. Click **"Create Activity"** button
5. Success notification confirms the activity was created

#### Editing an Activity

1. Go to "Manage Activities" tab
2. Find the activity you want to edit
3. Click **"✏️ Edit"** button on the activity card
4. Update any fields you want to change
5. Click **"Update Activity"** button
6. Success notification confirms the update

#### Deleting an Activity

1. Go to "Manage Activities" tab
2. Find the activity you want to delete
3. Click **"🗑️ Delete"** button
4. Confirm deletion in the prompt
5. Activity is removed from the system

### Viewing Registrations

#### Registration Overview

1. Click **"📋 View Registrations"** tab
2. See all student registrations in a table format
3. Each row shows:
   - Row number
   - Student name
   - Activity name
   - Registration date
   - Status (✓ Registered)

#### Filtering Registrations

1. Use the **"Filter by Activity"** dropdown
2. Select an activity to see only its registrations
3. Select **"All"** to see all registrations again

#### Sorting Registrations

1. Use the **"Sort by"** dropdown
2. Options:
   - **Registration Date (Latest)** - Most recent first
   - **Student Name** - Alphabetical order
   - **Activity Name** - By activity name

#### Exporting Data

1. Click **"📥 Export to CSV"** button
2. File downloads with all registrations
3. Open in Excel or Google Sheets for further analysis

### Tips for Administrators

- **Monitor Capacity** - Check the capacity bar on the statistics dashboard
- **Track Growth** - Use statistics to see activity popularity
- **Export Reports** - Export registrations regularly for record-keeping
- **Update Schedules** - Edit activities if times or locations change
- **Create Seasonal** - Add new activities for different seasons or semesters

---

## Troubleshooting

### Application Won't Start
- Make sure you're in the correct directory
- Try: `npm install` then `npm run dev`
- Check that port 5173 is available

### Login Not Working
- Make sure you selected the correct role
- Try refreshing the page
- Use the exact login credentials provided

### Can't Register for Activity
- The activity might be full (check capacity)
- You might already be registered (button shows "✓ Registered")
- Try refreshing the page

### Notifications Aren't Showing
- Notifications auto-hide after 4 seconds
- Perform an action to see new notifications
- Check the top-right corner of the dashboard

### Export CSV Not Working
- Make sure you have the latest browser version
- Try using a different browser
- Check your browser's download settings

---

## Keyboard Shortcuts

- **Logout** - Manually click the Logout button in the top right
- **Refresh** - Press F5 or Ctrl+R to refresh the page
- **Go to Home** - Click the ActivityHub logo to return to login

---

## Data Privacy & Session Notes

- **Session-Based** - All data is stored in your current session
- **No Persistence** - Data is cleared when you close the browser
- **No External Data** - All data stays on your computer
- **Logout** - Clicking logout clears your session
- **Shared Demo Data** - All users see the same activity list

---

## Contact & Support

For issues or questions:
1. Check this user guide
2. Review the troubleshooting section
3. Try a different browser
4. Refresh and try again

---

## Glossary

- **Activity** - A club, sport, or event students can join
- **Registration** - A student signing up for an activity
- **Capacity** - Maximum number of students for an activity
- **Category** - Type of activity (STEM, Sports, etc.)
- **Admin** - Administrator who manages activities
- **Student** - User who registers for activities

---

**Version 1.0** - ActivityHub Platform
Last Updated: February 2025
