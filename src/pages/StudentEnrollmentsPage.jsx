import { useEffect, useState } from 'react'
import api from '../services/api'

const StudentEnrollmentsPage = () => {
  const [enrollments, setEnrollments] = useState([])
  const [courseId, setCourseId] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/student/enrollments')
      .then((response) => setEnrollments(response.data))
      .catch(() => setError('Unable to load enrollments'))
  }, [])

  const handleEnroll = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')
    try {
      await api.post('/api/student/enrollments', { course_id: courseId })
      setMessage('Enrollment created successfully')
    } catch (err) {
      setError(err?.response?.data?.error || 'Unable to enroll')
    }
  }

  return (
    <div>
      <h1>Course Enrollment</h1>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleEnroll} className="mb-4 row g-3 align-items-end">
        <div className="col-md-6">
          <label className="form-label">Course ID</label>
          <input className="form-control" value={courseId} onChange={(e) => setCourseId(e.target.value)} required />
        </div>
        <div className="col-md-6">
          <button className="btn btn-primary">Enroll</button>
        </div>
      </form>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Course</th>
            <th>Instructor</th>
          </tr>
        </thead>
        <tbody>
          {enrollments.map((enrollment) => (
            <tr key={enrollment.id}>
              <td>{enrollment.id}</td>
              <td>{enrollment.course_name}</td>
              <td>{enrollment.instructor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default StudentEnrollmentsPage
