import { useEffect, useState } from 'react'
import api from '../services/api'

const initialNotice = {
  title: '',
  category: 'General',
  date: new Date().toISOString().slice(0, 10),
  summary: '',
}

const AdminNoticesPage = () => {
  const [notices, setNotices] = useState([])
  const [form, setForm] = useState(initialNotice)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadNotices = () => {
    setError('')
    api.get('/api/admin/notices')
      .then((response) => setNotices(response.data))
      .catch(() => setError('Unable to load notices'))
  }

  useEffect(() => {
    loadNotices()
  }, [])

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    try {
      await api.post('/api/admin/notices', form)
      setSuccess('Notice published successfully')
      setForm(initialNotice)
      loadNotices()
    } catch {
      setError('Unable to publish notice')
    }
  }

  const handleDelete = async (id) => {
    setError('')
    setSuccess('')
    try {
      await api.delete(`/api/admin/notices/${id}`)
      setSuccess('Notice removed')
      loadNotices()
    } catch {
      setError('Unable to delete notice')
    }
  }

  return (
    <div>
      <h1>Notice Management</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card mb-4">
        <div className="card-body">
          <h2 className="mb-3">Publish a New Notice</h2>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Title</label>
                <input className="form-control" value={form.title} onChange={(e) => handleChange('title', e.target.value)} required />
              </div>
              <div className="col-md-3">
                <label className="form-label">Category</label>
                <select className="form-select" value={form.category} onChange={(e) => handleChange('category', e.target.value)}>
                  <option>General</option>
                  <option>Exam</option>
                  <option>Holiday</option>
                  <option>Urgent</option>
                </select>
              </div>
              <div className="col-md-3">
                <label className="form-label">Date</label>
                <input type="date" className="form-control" value={form.date} onChange={(e) => handleChange('date', e.target.value)} required />
              </div>
              <div className="col-12">
                <label className="form-label">Summary</label>
                <textarea className="form-control" rows="3" value={form.summary} onChange={(e) => handleChange('summary', e.target.value)} required />
              </div>
            </div>
            <div className="mt-3">
              <button type="submit" className="btn btn-primary">Publish Notice</button>
            </div>
          </form>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Category</th>
              <th>Date</th>
              <th>Summary</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {notices.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">No notices published yet.</td>
              </tr>
            ) : (
              notices.map((notice) => (
                <tr key={notice.id}>
                  <td>{notice.id}</td>
                  <td>{notice.title}</td>
                  <td>{notice.category}</td>
                  <td>{notice.date}</td>
                  <td>{notice.summary}</td>
                  <td>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(notice.id)}>Delete</button>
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

export default AdminNoticesPage
