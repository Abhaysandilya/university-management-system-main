import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import HomePage from './pages/HomePage'
import NoticesPage from './pages/NoticesPage'
import AdminDashboard from './pages/AdminDashboard'
import StudentDashboard from './pages/StudentDashboard'
import ProfilePage from './pages/ProfilePage'
import AdminProfilePage from './pages/AdminProfilePage'
import AdminEventsPage from './pages/AdminEventsPage'
import AdminNoticesPage from './pages/AdminNoticesPage'
import AdminComplaintsPage from './pages/AdminComplaintsPage'
import AdminAttendancePage from './pages/AdminAttendancePage'
import AdminTimetablePage from './pages/AdminTimetablePage'
import StudentsPage from './pages/StudentsPage'
import CoursesPage from './pages/CoursesPage'
import DepartmentsPage from './pages/DepartmentsPage'
import FacultyPage from './pages/FacultyPage'
import FeesPage from './pages/FeesPage'
import ResultsPage from './pages/ResultsPage'
import StudentEventsPage from './pages/StudentEventsPage'
import StudentNoticesPage from './pages/StudentNoticesPage'
import StudentComplaintsPage from './pages/StudentComplaintsPage'
import StudentAttendancePage from './pages/StudentAttendancePage'
import StudentTimetablePage from './pages/StudentTimetablePage'
import StudentEnrollmentsPage from './pages/StudentEnrollmentsPage'
import StudentFeesPage from './pages/StudentFeesPage'
import StudentResultsPage from './pages/StudentResultsPage'
import HistoryPage from './pages/HistoryPage'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/notices" element={<NoticesPage />} />
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute role="admin">
              <Layout role="admin" />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="students" element={<StudentsPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="departments" element={<DepartmentsPage />} />
          <Route path="faculty" element={<FacultyPage />} />
          <Route path="events" element={<AdminEventsPage />} />
          <Route path="attendance" element={<AdminAttendancePage />} />
          <Route path="timetable" element={<AdminTimetablePage />} />
          <Route path="notices" element={<AdminNoticesPage />} />
          <Route path="complaints" element={<AdminComplaintsPage />} />
          <Route path="fees" element={<FeesPage />} />
          <Route path="results" element={<ResultsPage />} />
          <Route path="profile" element={<AdminProfilePage />} />
          <Route path="" element={<Navigate to="dashboard" replace />} />
        </Route>
        <Route
          path="/student/*"
          element={
            <ProtectedRoute role="student">
              <Layout role="student" />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="events" element={<StudentEventsPage />} />
          <Route path="attendance" element={<StudentAttendancePage />} />
          <Route path="timetable" element={<StudentTimetablePage />} />
          <Route path="notices" element={<StudentNoticesPage />} />
          <Route path="complaints" element={<StudentComplaintsPage />} />
          <Route path="enrollments" element={<StudentEnrollmentsPage />} />
          <Route path="fees" element={<StudentFeesPage />} />
          <Route path="results" element={<StudentResultsPage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="" element={<Navigate to="dashboard" replace />} />
        </Route>
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
