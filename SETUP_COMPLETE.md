# University Management System - Setup Complete ✅

## What Changed

The system has been successfully converted from MySQL to a **JSON-based datastore**, making it ready to run without any database setup:

### Key Changes:
1. **Routes Updated** - All backend routes (`routes/auth.js`, `routes/admin.js`, `routes/student.js`) now use a local JSON datastore instead of MySQL queries.
2. **Data Storage** - All user data is stored in `data/data.json` with automatic loading and saving.
3. **Removed Dependency** - MySQL (`mysql2` package) has been removed from `package.json`.
4. **Default Admin Account** - Pre-configured admin account:
   - Email: `admin@university.com`
   - Password: `admin123` (bcrypt hashed in `data/data.json`)

## How to Run

### Prerequisites
Make sure you have Node.js and npm installed:
```bash
node --version
npm --version
```

### Step 1: Navigate to the Project
```bash
cd "c:\Users\abhay\Downloads\university-management-system-main\university-management-system-main"
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Backend Server
Open one terminal and run:
```bash
npm run server
```

You should see:
```
Server listening on http://localhost:4000
```

### Step 4: Start Frontend (in another terminal)
```bash
npm run dev
```

You should see:
```
Local: http://localhost:5173/
```

## Testing the Application

1. **Open Browser** → `http://localhost:5173/`
2. **Login as Admin:**
   - Email: `admin@university.com`
   - Password: `admin123`
3. **Admin Dashboard** - View students, courses, departments, fees, results
4. **Register as Student** - Create new student accounts

## File Structure

```
├── server.js               # Express backend
├── routes/
│   ├── auth.js            # Authentication (login, register, JWT)
│   ├── admin.js           # Admin management endpoints
│   └── student.js         # Student dashboard & profile endpoints
├── middleware/
│   └── auth.js            # JWT authentication middleware
├── utils/
│   └── dataStore.js       # JSON file persistence layer
├── data/
│   └── data.json          # Local database (users, courses, etc.)
├── src/                   # React frontend
│   ├── pages/             # Login, Register, Admin, Student pages
│   ├── components/        # Layout, Navigation, Forms
│   └── services/          # API client, Auth helpers
└── vite.config.js         # Vite build config with API proxy
```

## API Endpoints

All endpoints are proxied through Vite on `http://localhost:5173/api/`:

### Authentication
- `POST /api/auth/login` - Login (returns JWT in cookie)
- `POST /api/auth/register` - Register new student
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user profile
- `POST /api/auth/change-password` - Change password

### Admin Routes
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/students` - List students
- `POST /api/admin/students` - Add student
- `PUT /api/admin/students/:id` - Update student
- `DELETE /api/admin/students/:id` - Delete student
- Similar endpoints for: `courses`, `departments`, `faculty`, `fees`, `results`, `enrollments`

### Student Routes
- `GET /api/student/dashboard` - Student dashboard
- `GET /api/student/profile` - Student profile
- `PUT /api/student/profile` - Update profile
- `GET /api/student/enrollments` - List enrolled courses
- `GET /api/student/fees` - View fees
- `GET /api/student/results` - View results
- `GET /api/student/history` - Login history

## Troubleshooting

### "npm: The term 'npm' is not recognized"
- Ensure Node.js is installed and added to PATH
- Restart terminal after installing Node
- Or use absolute path: `C:\Program Files\nodejs\npm.cmd install`

### "Unable to connect to server"
- Check backend is running: `npm run server` in terminal
- Verify backend is on port 4000: `http://localhost:4000/`
- Check browser console for CORS errors

### "Port 5173 already in use"
- Kill existing process: `Get-Process node | Stop-Process -Force`
- Or change port in `vite.config.js`

### Add Sample Data
Edit `data/data.json` to add courses, departments, etc.:
```json
{
  "courses": [
    {"id": 1, "name": "Computer Science 101", "instructor": "Dr. Smith", "credits": 3}
  ]
}
```

## ✅ System Ready!
Your university management system is now fully functional without requiring any database installation.
