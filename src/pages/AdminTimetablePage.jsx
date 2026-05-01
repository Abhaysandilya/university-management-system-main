import { useEffect, useState } from 'react'
import api from '../services/api'

const initialTimetable = {
  course_id: '',
  department_id: '',
  day: 'Monday',
  time: '09:00',
  room: '',
  instructor: '',
}

const AdminTimetablePage = () => {
  const [entries, setEntries] = useState([])
  const [courses, setCourses] = useState([])
  const [form, setForm] = useState(initialTimetable)
  const [selectedId, setSelectedId] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadData = () => {
    setError('')
    api.get('/api/admin/timetables')
      .then((res) => setEntries(res.data))
      .catch(() => setError('Unable to load timetable'))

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
        await api.put(`/api/admin/timetables/${selectedId}`, form)
        setSuccess('Timetable entry updated')
      } else {
        await api.post('/api/admin/timetables', form)
        setSuccess('Timetable entry created')
      }
      setForm(initialTimetable)
      setSelectedId(null)
      loadData()
    } catch {
      setError('Unable to save timetable entry')
    }
  }

  const handleEdit = (entry) => {
    setSelectedId(entry.id)
    setForm({
      course_id: entry.course_id,
      department_id: entry.department_id,
      day: entry.day,
      time: entry.time,
      room: entry.room,
      instructor: entry.instructor,
    })
    setError('')
    setSuccess('')
  }

  const handleDelete = async (id) => {
    setError('')
    setSuccess('')
    try {
      await api.delete(`/api/admin/timetables/${id}`)
      setSuccess('Timetable entry removed')
      if (selectedId === id) {
        setSelectedId(null)
        setForm(initialTimetable)
      }
      loadData()
    } catch {
      setError('Unable to delete timetable entry')
    }
  }

  return (
    <div>
      <h1>Timetable Management</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card mb-4">
        <div className="card-body">
          <h2>{selectedId ? 'Edit Timetable Entry' : 'Add Timetable Entry'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Course</label>
                <select className="form-select" value={form.course_id} onChange={(e) => handleChange('course_id', Number(e.target.value))} required>
                  <option value="">Select a course</option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>{course.name}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label">Department</label>
                <input className="form-control" value={form.department_id} onChange={(e) => handleChange('department_id', e.target.value)} required />
              </div>
              <div className="col-md-4">
                <label className="form-label">Instructor</label>
                <input className="form-control" value={form.instructor} onChange={(e) => handleChange('instructor', e.target.value)} required />
              </div>
              <div className="col-md-3">
                <label className="form-label">Day</label>
                <select className="form-select" value={form.day} onChange={(e) => handleChange('day', e.target.value)}>
                  <option>Monday</option>
                  <option>Tuesday</option>
                  <option>Wednesday</option>
                  <option>Thursday</option>
                  <option>Friday</option>
                </select>
              </div>
              <div className="col-md-3">
                <label className="form-label">Time</label>
                <input type="time" className="form-control" value={form.time} onChange={(e) => handleChange('time', e.target.value)} required />
              </div>
              <div className="col-md-3">
                <label className="form-label">Room</label>
                <input className="form-control" value={form.room} onChange={(e) => handleChange('room', e.target.value)} required />
              </div>
            </div>
            <div className="mt-3">
              <button type="submit" className="btn btn-primary">{selectedId ? 'Update' : 'Create'}</button>
              {selectedId && <button type="button" className="btn btn-outline-secondary ms-2" onClick={() => { setSelectedId(null); setForm(initialTimetable); setError(''); setSuccess('') }}>Cancel</button>}
            </div>
          </form>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Course</th>
              <th>Department</th>
              <th>Day</th>
              <th>Time</th>
              <th>Room</th>
              <th>Instructor</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {entries.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center">No timetable entries yet.</td>
              </tr>
            ) : (
              entries.map((entry) => (
                <tr key={entry.id}>
                  <td>{entry.id}</td>
                  <td>{courses.find((c) => c.id === entry.course_id)?.name || entry.course_id}</td>
                  <td>{entry.department_id}</td>
                  <td>{entry.day}</td>
                  <td>{entry.time}</td>
                  <td>{entry.room}</td>
                  <td>{entry.instructor}</td>
                  <td>
                    <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(entry)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(entry.id)}>Delete</button>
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

export default AdminTimetablePage
