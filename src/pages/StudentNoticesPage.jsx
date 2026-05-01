import { useEffect, useState } from 'react'
import api from '../services/api'

const StudentNoticesPage = () => {
  const [notices, setNotices] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/student/notices')
      .then((response) => setNotices(response.data))
      .catch(() => setError('Unable to load notices'))
  }, [])

  return (
    <div>
      <div className="section-heading">
        <h1>Campus Notices</h1>
        <p>Latest updates from university administration, exam schedules, holidays, and urgent alerts.</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="landing-grid">
        {notices.length === 0 ? (
          <div className="notice-card">
            <p>No notices available at the moment.</p>
          </div>
        ) : (
          notices.map((notice) => (
            <div key={notice.id} className="notice-card">
              <div className="notice-header">
                <span className="badge badge-primary">{notice.category}</span>
                <span>{notice.date}</span>
              </div>
              <h3>{notice.title}</h3>
              <p>{notice.summary}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default StudentNoticesPage
