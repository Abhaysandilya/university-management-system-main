import { useEffect, useState } from 'react'
import api from '../services/api'

const initialAttendance = {
  student_id: '',
  course_id: '',
  date: new Date().toISOString().slice(0, 10),
  status: 'Present',
}

const AdminAttendancePage = () => {
  const [records, setRecords] = useState([])
  const [students, setStudents] = useState([])
  const [courses, setCourses] = useState([])
  const [form, setForm] = useState(initialAttendance)
  const [selectedId, setSelectedId] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadData = () => {
    setError('')
    api.get('/api/admin/attendance')
      .then((res) => setRecords(res.data))
      .catch(() => setError('Unable to load attendance records'))

    api.get('/api/admin/students').then((res) => setStudents(res.data)).catch(() => {})
    api.get('/api/admin/courses').then((res) => setCourses(res.data)).catch(() => {})
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    try {
      if (selectedId) {
        await api.put(`/api/admin/attendance/${selectedId}`, form)
        setSuccess('Attendance record updated')
      } else {
        await api.post('/api/admin/attendance', form)
        setSuccess('Attendance record created')
      }
      setForm(initialAttendance)
      setSelectedId(null)
      loadData()
    } catch {
      setError('Unable to save attendance record')
    }
  }

  const handleEdit = (record) => {
    setSelectedId(record.id)
    setForm({
      student_id: record.student_id,
      course_id: record.course_id,
      date: record.date,
      status: record.status,
    })
    setError('')
    setSuccess('')
  }

  const handleDelete = async (id) => {
    setError('')
    setSuccess('')
    try {
      await api.delete(`/api/admin/attendance/${id}`)
      setSuccess('Attendance record removed')
      if (selectedId === id) {
        setSelectedId(null)
        setForm(initialAttendance)
      }
      loadData()
    } catch {
      setError('Unable to delete attendance record')
    }
  }

  return (
    <div>
      <h1>Attendance Management</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card mb-4">
        <div className="card-body">
          <h2>{selectedId ? 'Update Attendance' : 'Mark Attendance'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-3">
                <label className="form-label">Student</label>
                <select className="form-select" value={form.student_id} onChange={(e) => handleChange('student_id', Number(e.target.value))} required>
                  <option value="">Select student</option>
                  {students.map((student) => (
                    <option key={student.id} value={student.id}>{student.name} ({student.email})</option>
                  ))}
                </select>
              </div>
              <div className="col-md-3">
                <label className="form-label">Course</label>
                <select className="form-select" value={form.course_id} onChange={(e) => handleChange('course_id', Number(e.target.value))} required>
                  <option value="">Select course</option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>{course.name}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-3">
                <label className="form-label">Date</label>
                <input type="date" className="form-control" value={form.date} onChange={(e) => handleChange('date', e.target.value)} required />
              </div>
              <div className="col-md-3">
                <label className="form-label">Status</label>
                <select className="form-select" value={form.status} onChange={(e) => handleChange('status', e.target.value)}>
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Late">Late</option>
                </select>
              </div>
            </div>
            <div className="mt-3">
              <button type="submit" className="btn btn-primary">{selectedId ? 'Update Record' : 'Save Record'}</button>
              {selectedId && <button type="button" className="btn btn-outline-secondary ms-2" onClick={() => { setSelectedId(null); setForm(initialAttendance); setError(''); setSuccess('') }}>Cancel</button>}
            </div>
          </form>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student</th>
              <th>Course</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">No attendance records yet.</td>
              </tr>
            ) : (
              records.map((record) => (
                <tr key={record.id}>
                  <td>{record.id}</td>
                  <td>{students.find((s) => s.id === record.student_id)?.name || record.student_id}</td>
                  <td>{courses.find((c) => c.id === record.course_id)?.name || record.course_id}</td>
                  <td>{record.date}</td>
                  <td>{record.status}</td>
                  <td>
                    <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(record)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(record.id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminAttendancePage
