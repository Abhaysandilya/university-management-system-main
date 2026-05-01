import { useEffect, useState } from 'react'
import api from '../services/api'

const initialForm = {
  name: '',
  email: '',
  department_id: '',
}

const StudentsPage = () => {
  const [students, setStudents] = useState([])
  const [form, setForm] = useState(initialForm)
  const [selectedId, setSelectedId] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadStudents = () => {
    setError('')
    api.get('/api/admin/students')
      .then((response) => setStudents(response.data))
      .catch(() => setError('Unable to load students'))
  }

  useEffect(() => {
    loadStudents()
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
        await api.put(`/api/admin/students/${selectedId}`, form)
        setSuccess('Student updated successfully')
      } else {
        await api.post('/api/admin/students', form)
        setSuccess('Student created successfully')
      }
      setForm(initialForm)
      setSelectedId(null)
      loadStudents()
    } catch {
      setError('Unable to save student')
    }
  }

  const handleEdit = (student) => {
    setSelectedId(student.id)
    setForm({
      name: student.name,
      email: student.email,
      department_id: student.department_id,
    })
    setError('')
    setSuccess('')
  }

  const handleDelete = async (id) => {
    setError('')
    setSuccess('')
    try {
      await api.delete(`/api/admin/students/${id}`)
      setSuccess('Student removed successfully')
      loadStudents()
    } catch {
      setError('Unable to delete student')
    }
  }

  return (
    <div>
      <h1>Student Management</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card mb-4">
        <div className="card-body">
          <h2>{selectedId ? 'Edit Student' : 'Add Student'}</h2>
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
                <label className="form-label">Department</label>
                <input className="form-control" value={form.department_id} onChange={(e) => handleChange('department_id', e.target.value)} required />
              </div>
            </div>
            <div className="mt-3">
              <button type="submit" className="btn btn-primary">{selectedId ? 'Update Student' : 'Create Student'}</button>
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
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center">No students found.</td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.department_id}</td>
                  <td>
                    <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(student)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(student.id)}>Delete</button>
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

export default StudentsPage
