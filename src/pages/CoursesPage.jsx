import { useEffect, useState } from 'react'
import api from '../services/api'

const initialForm = {
  name: '',
  category: '',
  instructor: '',
  credits: 3,
  department_id: '',
}

const CoursesPage = () => {
  const [courses, setCourses] = useState([])
  const [form, setForm] = useState(initialForm)
  const [selectedId, setSelectedId] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadCourses = () => {
    setError('')
    api.get('/api/admin/courses')
      .then((response) => setCourses(response.data))
      .catch(() => setError('Unable to load courses'))
  }

  useEffect(() => {
    loadCourses()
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
        await api.put(`/api/admin/courses/${selectedId}`, form)
        setSuccess('Course updated successfully')
      } else {
        await api.post('/api/admin/courses', form)
        setSuccess('Course created successfully')
      }
      setForm(initialForm)
      setSelectedId(null)
      loadCourses()
    } catch {
      setError('Unable to save course')
    }
  }

  const handleEdit = (course) => {
    setSelectedId(course.id)
    setForm({
      name: course.name,
      category: course.category,
      instructor: course.instructor,
      credits: course.credits,
      department_id: course.department_id || '',
    })
    setError('')
    setSuccess('')
  }

  const handleDelete = async (id) => {
    setError('')
    setSuccess('')
    try {
      await api.delete(`/api/admin/courses/${id}`)
      setSuccess('Course deleted successfully')
      loadCourses()
    } catch {
      setError('Unable to delete course')
    }
  }

  return (
    <div>
      <h1>Course Management</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card mb-4">
        <div className="card-body">
          <h2>{selectedId ? 'Edit Course' : 'Add Course'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Name</label>
                <input className="form-control" value={form.name} onChange={(e) => handleChange('name', e.target.value)} required />
              </div>
              <div className="col-md-4">
                <label className="form-label">Category</label>
                <input className="form-control" value={form.category} onChange={(e) => handleChange('category', e.target.value)} required />
              </div>
              <div className="col-md-4">
                <label className="form-label">Instructor</label>
                <input className="form-control" value={form.instructor} onChange={(e) => handleChange('instructor', e.target.value)} required />
              </div>
              <div className="col-md-3">
                <label className="form-label">Credits</label>
                <input type="number" className="form-control" value={form.credits} onChange={(e) => handleChange('credits', Number(e.target.value))} required />
              </div>
              <div className="col-md-3">
                <label className="form-label">Department ID</label>
                <input className="form-control" value={form.department_id} onChange={(e) => handleChange('department_id', e.target.value)} required />
              </div>
            </div>
            <div className="mt-3">
              <button type="submit" className="btn btn-primary">{selectedId ? 'Update Course' : 'Create Course'}</button>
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
              <th>Category</th>
              <th>Instructor</th>
              <th>Credits</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">No courses defined yet.</td>
              </tr>
            ) : (
              courses.map((course) => (
                <tr key={course.id}>
                  <td>{course.id}</td>
                  <td>{course.name}</td>
                  <td>{course.category || 'General'}</td>
                  <td>{course.instructor}</td>
                  <td>{course.credits}</td>
                  <td>{course.department_id}</td>
                  <td>
                    <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(course)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(course.id)}>Delete</button>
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

export default CoursesPage
