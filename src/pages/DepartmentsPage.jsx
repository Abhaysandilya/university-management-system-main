import { useEffect, useState } from 'react'
import api from '../services/api'

const initialForm = {
  name: '',
  description: '',
}

const DepartmentsPage = () => {
  const [departments, setDepartments] = useState([])
  const [form, setForm] = useState(initialForm)
  const [selectedId, setSelectedId] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadDepartments = () => {
    setError('')
    api.get('/api/admin/departments')
      .then((response) => setDepartments(response.data))
      .catch(() => setError('Unable to load departments'))
  }

  useEffect(() => {
    loadDepartments()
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
        await api.put(`/api/admin/departments/${selectedId}`, form)
        setSuccess('Department updated successfully')
      } else {
        await api.post('/api/admin/departments', form)
        setSuccess('Department created successfully')
      }
      setForm(initialForm)
      setSelectedId(null)
      loadDepartments()
    } catch {
      setError('Unable to save department')
    }
  }

  const handleEdit = (department) => {
    setSelectedId(department.id)
    setForm({ name: department.name, description: department.description })
    setError('')
    setSuccess('')
  }

  const handleDelete = async (id) => {
    setError('')
    setSuccess('')
    try {
      await api.delete(`/api/admin/departments/${id}`)
      setSuccess('Department deleted successfully')
      loadDepartments()
    } catch {
      setError('Unable to delete department')
    }
  }

  return (
    <div>
      <h1>Department Management</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card mb-4">
        <div className="card-body">
          <h2>{selectedId ? 'Edit Department' : 'Add Department'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Department Name</label>
                <input className="form-control" value={form.name} onChange={(e) => handleChange('name', e.target.value)} required />
              </div>
              <div className="col-md-6">
                <label className="form-label">Description</label>
                <input className="form-control" value={form.description} onChange={(e) => handleChange('description', e.target.value)} required />
              </div>
            </div>
            <div className="mt-3">
              <button type="submit" className="btn btn-primary">{selectedId ? 'Update Department' : 'Create Department'}</button>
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
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center">No departments found.</td>
              </tr>
            ) : (
              departments.map((department) => (
                <tr key={department.id}>
                  <td>{department.id}</td>
                  <td>{department.name}</td>
                  <td>{department.description}</td>
                  <td>
                    <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(department)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(department.id)}>Delete</button>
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

export default DepartmentsPage
