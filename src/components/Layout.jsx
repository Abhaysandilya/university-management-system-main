import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import api from '../services/api'
import { clearUser, getUser } from '../services/auth'

const Layout = ({ role }) => {
  const navigate = useNavigate()
  const user = getUser() || {}

  const handleLogout = async () => {
    try {
      await api.post('/api/auth/logout')
    } catch {
      // ignore logout errors
    }
    clearUser()
    navigate('/login')
  }

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Dashboard' },
    { to: '/admin/students', label: 'Students' },
    { to: '/admin/courses', label: 'Courses' },
    { to: '/admin/departments', label: 'Departments' },
    { to: '/admin/faculty', label: 'Faculty' },
    { to: '/admin/attendance', label: 'Attendance' },
    { to: '/admin/timetable', label: 'Timetable' },
    { to: '/admin/events', label: 'Events' },
    { to: '/admin/notices', label: 'Notices' },
    { to: '/admin/complaints', label: 'Complaints' },
    { to: '/admin/fees', label: 'Fees' },
    { to: '/admin/results', label: 'Results' },
    { to: '/admin/profile', label: 'Profile' },
  ]

  const studentLinks = [
    { to: '/student/dashboard', label: 'Dashboard' },
    { to: '/student/profile', label: 'Profile' },
    { to: '/student/events', label: 'Events' },
    { to: '/student/attendance', label: 'Attendance' },
    { to: '/student/timetable', label: 'Timetable' },
    { to: '/student/notices', label: 'Notices' },
    { to: '/student/complaints', label: 'Complaints' },
    { to: '/student/enrollments', label: 'Enrollments' },
    { to: '/student/fees', label: 'Fees' },
    { to: '/student/results', label: 'Results' },
    { to: '/student/history', label: 'Login History' },
  ]

  const links = role === 'admin' ? adminLinks : studentLinks

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h4>UMS {role === 'admin' ? 'Admin' : 'Student'}</h4>
          <small>{user.email || 'User'}</small>
        </div>
        <nav className="nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      </aside>
      <main className="main-content">
        <header className="main-header">
          <h1>University Management System</h1>
        </header>
        <div className="main-body">
          <Outlet />
        </div>
        <footer className="footer">
          <p>&copy; 2026 University Management System. All rights reserved.</p>
        </footer>
      </main>
    </div>
  )
}

export default Layout
