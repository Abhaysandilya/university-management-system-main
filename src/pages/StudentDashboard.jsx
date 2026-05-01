import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

const StudentDashboard = () => {
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/student/dashboard')
      .then((response) => setData(response.data))
      .catch(() => setError('Unable to load student dashboard'))
  }, [])

  return (
    <div>
      <div className="card card-highlight" style={{ marginBottom: '24px' }}>
        <div className="card-body">
          <h1>Student Dashboard</h1>
          <p className="text-muted">Your campus overview for enrollments, fees, attendance, results, and schedule.</p>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {!data ? (
        <div className="card">
          <div className="card-body text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p style={{ marginTop: '16px' }}>Loading your data...</p>
          </div>
        </div>
      ) : (
        <>
          <div className="card profile-summary" style={{ marginBottom: '24px' }}>
            <div className="card-body">
              <h2>Welcome back, {data.profile?.name || 'Student'}</h2>
              <div className="profile-row">
                <div>
                  <p className="text-secondary">Email</p>
                  <p>{data.profile?.email}</p>
                </div>
                <div>
                  <p className="text-secondary">Department</p>
                  <p>{data.profile?.department_id || 'Not assigned'}</p>
                </div>
                <div>
                  <p className="text-secondary">Attendance</p>
                  <p>{data.attendance?.percentage || 0}%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="dashboard-actions">
            <button type="button" className="btn btn-primary" onClick={() => navigate('/student/enrollments')}>View Enrollments</button>
            <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/student/fees')}>View Fees</button>
            <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/student/results')}>View Results</button>
            <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/student/timetable')}>View Timetable</button>
          </div>

          <div className="grid">
            <div className="tile stat-card">
              <h3>Active Enrollments</h3>
              <p className="stat-value">{data.enrollments?.length || 0}</p>
              <p>Courses you are enrolled in</p>
            </div>
            <div className="tile stat-card">
              <h3>Pending Fees</h3>
              <p className="stat-value">{data.fees?.filter((fee) => fee.status === 'pending').length || 0}</p>
              <p>Unpaid fee items</p>
            </div>
            <div className="tile stat-card">
              <h3>Results Available</h3>
              <p className="stat-value">{data.results?.length || 0}</p>
              <p>Exam marks ready</p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default StudentDashboard
