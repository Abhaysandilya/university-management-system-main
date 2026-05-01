import { useEffect, useState } from 'react'
import api from '../services/api'

const StudentTimetablePage = () => {
  const [schedule, setSchedule] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/student/timetable')
      .then((response) => setSchedule(response.data))
      .catch(() => setError('Unable to load timetable'))
  }, [])

  return (
    <div>
      <h1>Class Timetable</h1>
      <p className="text-muted">View your course schedule and classroom assignments.</p>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row gy-3 mt-3">
        {schedule.length === 0 ? (
          <div className="col-12">
            <div className="card">
              <div className="card-body text-center">No timetable entries available.</div>
            </div>
          </div>
        ) : (
          schedule.map((entry) => (
            <div key={entry.id} className="col-md-6">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <div>
                      <h3>{entry.course_name || `Course ${entry.course_id}`}</h3>
                      <p className="text-secondary mb-1">{entry.day} • {entry.time} • {entry.room}</p>
                    </div>
                    <span className="badge badge-primary">{entry.department_id}</span>
                  </div>
                  <p className="mb-1"><strong>Instructor</strong>: {entry.instructor}</p>
                  <p className="mb-0"><strong>Department</strong>: {entry.department_id}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default StudentTimetablePage
