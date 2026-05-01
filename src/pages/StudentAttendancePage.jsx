import { useEffect, useState } from 'react'
import api from '../services/api'

const StudentAttendancePage = () => {
  const [attendance, setAttendance] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/student/attendance')
      .then((response) => setAttendance(response.data))
      .catch(() => setError('Unable to load attendance details'))
  }, [])

  return (
    <div>
      <h1>Attendance Overview</h1>
      <p className="text-muted">Track your presence, absences, and attendance percentage.</p>
      {error && <div className="alert alert-danger">{error}</div>}
      {!attendance ? (
        <div className="card">
          <div className="card-body text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="grid">
            <div className="tile">
              <h3>Attendance Percentage</h3>
              <p className="stat-value">{attendance.percentage}%</p>
              <p>{attendance.present} present / {attendance.total} classes</p>
            </div>
            <div className="tile">
              <h3>Present</h3>
              <p className="stat-value">{attendance.present}</p>
              <p>Classes attended</p>
            </div>
            <div className="tile">
              <h3>Absent</h3>
              <p className="stat-value">{attendance.absent}</p>
              <p>Missed classes</p>
            </div>
          </div>

          <div className="table-responsive mt-4">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Course</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {attendance.records.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center">No attendance data available.</td>
                  </tr>
                ) : (
                  attendance.records.map((record) => (
                    <tr key={record.id}>
                      <td>{record.id}</td>
                      <td>{record.course_name || record.course_id}</td>
                      <td>{record.date}</td>
                      <td>{record.status}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}

export default StudentAttendancePage
