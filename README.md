# University Management System

A simple React frontend with a Node.js backend using a local JSON datastore.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the Node backend:
   ```bash
   npm run server
   ```

3. In another terminal, start the React frontend:
   ```bash
   npm run dev
   ```

### Single-link production mode

1. Build the frontend and start the backend together:
   ```bash
   npm run serve
   ```

2. Open the app at:
   ```bash
   http://localhost:4000
   ```

## Notes

- Backend API runs on `http://localhost:4000`
- In development, frontend runs on `http://localhost:5173`
- In production mode with `npm run serve`, both frontend and backend run on `http://localhost:4000`
- User and admin data are stored locally in `data/data.json`
- Use `admin@university.com` / `admin123` to login as admin

Example `.env` values:

```env
JWT_SECRET=supersecretkey123
PORT=4000
```

## Features

- Authentication system for Admin and Student
- Secure JWT session cookie login
- Admin panel with student, course, department, faculty, fee, and result management
- Student dashboard, profile, course enrollment, fee and result views
- MySQL relational tables for students, admin, courses, departments, faculty, enrollments, fees, results, and login history
- Bootstrap-powered responsive UI

## Database schema

The SQL schema is available at `sql/schema.sql`.

```sql
CREATE TABLE courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  instructor VARCHAR(255),
  credits INT
);
```
