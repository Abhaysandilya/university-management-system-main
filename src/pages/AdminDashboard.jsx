import { useEffect, useState } from 'react'
import api from '../services/api'

const AdminDashboard = () => {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/admin/analytics')
      .then((response) => setStats(response.data))
      .catch(() => setError('Unable to load dashboard summary'))
  }, [])

  return (
    <div>
      <h1 style={{ marginBottom: '24px', color: 'var(--text-primary)' }}>Admin Dashboard</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {stats ? (
        <>
          <div className="grid">
            <div className="tile">
              <h3>Total Students</h3>
              <p className="stat-value">{stats.totalStudents}</p>
            </div>
            <div className="tile">
              <h3>Total Courses</h3>
              <p className="stat-value">{stats.totalCourses}</p>
            </div>
            <div className="tile">
              <h3>Total Fees</h3>
              <p className="stat-value">${stats.totalFees || 0}</p>
            </div>
            <div className="tile">
              <h3>Open Complaints</h3>
              <p className="stat-value">{stats.openComplaints}</p>
            </div>
          </div>

          <div className="grid" style={{ marginTop: '24px' }}>
            <div className="tile">
              <h3>Attendance Trend</h3>
              {stats.attendanceTrend.length === 0 ? (
                <p>No attendance trend data yet.</p>
              ) : (
                stats.attendanceTrend.map((entry) => (
                  <div key={entry.date} style={{ marginBottom: '12px' }}>
                    <strong>{entry.date}</strong>
                    <div style={{ display: 'flex', gap: '12px', marginTop: '6px' }}>
                      <span>{entry.present} present</span>
                      <span>{entry.total} total</span>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="tile">
              <h3>Grade Distribution</h3>
              {Object.keys(stats.gradeDistribution).length === 0 ? (
                <p>No result data yet.</p>
              ) : (
                Object.entries(stats.gradeDistribution).map(([grade, count]) => (
                  <div key={grade} style={{ marginBottom: '10px' }}>
                    <strong>{grade}:</strong> {count}
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      ) : (
        <div className="card">
          <div className="card-body" style={{ textAlign: 'center' }}>
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p style={{ marginTop: '16px' }}>Loading dashboard data...</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard
