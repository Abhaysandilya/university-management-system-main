import { useEffect, useState } from 'react'
import api from '../services/api'

const initialForm = {
  name: '',
  email: '',
  course_id: '',
}

const FacultyPage = () => {
  const [faculty, setFaculty] = useState([])
  const [courses, setCourses] = useState([])
  const [form, setForm] = useState(initialForm)
  const [selectedId, setSelectedId] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadData = () => {
    setError('')
    api.get('/api/admin/faculty')
      .then((response) => setFaculty(response.data))
      .catch(() => setError('Unable to load faculty list'))

    api.get('/api/admin/courses').then((response) => setCourses(response.data)).catch(() => {})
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
        await api.put(`/api/admin/faculty/${selectedId}`, form)
        setSuccess('Faculty updated successfully')
      } else {
        await api.post('/api/admin/faculty', form)
        setSuccess('Faculty created successfully')
      }
      setForm(initialForm)
      setSelectedId(null)
      loadData()
    } catch {
      setError('Unable to save faculty')
    }
  }

  const handleEdit = (member) => {
    setSelectedId(member.id)
    setForm({
      name: member.name,
      email: member.email,
      course_id: member.course_id || '',
    })
    setError('')
    setSuccess('')
  }

  const handleDelete = async (id) => {
    setError('')
    setSuccess('')
    try {
      await api.delete(`/api/admin/faculty/${id}`)
      setSuccess('Faculty removed successfully')
      loadData()
    } catch {
      setError('Unable to delete faculty member')
    }
  }

  return (
    <div>
      <h1>Faculty Management</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card mb-4">
        <div className="card-body">
          <h2>{selectedId ? 'Edit Faculty' : 'Add Faculty'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Name</label>
                <input className="form-control" value={form.name} onChange={(e) => handleChange('name', e.target.value)} required />
              </div>
              <div className="col-md-4">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" value={form.email} onChange={(e) => handleChange('email', e.target.value)} required />
              </div>
              <div className="col-md-4">
                <label className="form-label">Assigned Course</label>
                <select className="form-select" value={form.course_id} onChange={(e) => handleChange('course_id', Number(e.target.value))}>
                  <option value="">None</option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>{course.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-3">
              <button className="btn btn-primary">{selectedId ? 'Update Faculty' : 'Add Faculty'}</button>
              {selectedId && <button type="button" className="btn btn-outline-secondary ms-2" onClick={() => { setSelectedId(null); setForm(initialForm); setError(''); setSuccess('') }}>Cancel</button>}
            </div>
          </form>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Assigned Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {faculty.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center">No faculty members added yet.</td>
              </tr>
            ) : (
              faculty.map((member) => (
                <tr key={member.id}>
                  <td>{member.id}</td>
                  <td>{member.name}</td>
                  <td>{member.email}</td>
                  <td>{courses.find((course) => course.id === member.course_id)?.name || 'Not assigned'}</td>
                  <td>
                    <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(member)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(member.id)}>Delete</button>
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

export default FacultyPage
