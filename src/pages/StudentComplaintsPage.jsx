import { useEffect, useState } from 'react'
import api from '../services/api'

const initialForm = {
  subject: '',
  message: '',
  type: 'General',
}

const StudentComplaintsPage = () => {
  const [form, setForm] = useState(initialForm)
  const [complaints, setComplaints] = useState([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadComplaints = () => {
    setError('')
    api.get('/api/student/complaints')
      .then((response) => setComplaints(response.data))
      .catch(() => setError('Unable to load complaints'))
  }

  useEffect(() => {
    loadComplaints()
  }, [])

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    try {
      await api.post('/api/student/complaints', form)
      setSuccess('Complaint submitted successfully')
      setForm(initialForm)
      loadComplaints()
    } catch (err) {
      setError(err?.response?.data?.error || 'Unable to submit complaint')
    }
  }

  return (
    <div>
      <div className="section-heading">
        <h1>Raise a Complaint</h1>
        <p>Send your query or complaint directly to university administration.</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card mb-4">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Subject</label>
                <input className="form-control" value={form.subject} onChange={(e) => handleChange('subject', e.target.value)} required />
              </div>
              <div className="col-md-6">
                <label className="form-label">Type</label>
                <select className="form-select" value={form.type} onChange={(e) => handleChange('type', e.target.value)}>
                  <option>General</option>
                  <option>Fees</option>
                  <option>Results</option>
                  <option>Events</option>
                </select>
              </div>
              <div className="col-12">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows="4" value={form.message} onChange={(e) => handleChange('message', e.target.value)} required />
              </div>
            </div>
            <div className="mt-3">
              <button type="submit" className="btn btn-primary">Submit Complaint</button>
            </div>
          </form>
        </div>
      </div>

      <div className="section-heading">
        <h2>My Complaints</h2>
        <p>View the status of your submitted requests.</p>
      </div>
      <div className="landing-grid">
        {complaints.length === 0 ? (
          <div className="notice-card">You have not submitted any complaints yet.</div>
        ) : (
          complaints.map((complaint) => (
            <div key={complaint.id} className="notice-card">
              <div className="notice-header">
                <span className="badge badge-primary">{complaint.type}</span>
                <span>{complaint.status || 'Open'}</span>
              </div>
              <h3>{complaint.subject}</h3>
              <p>{complaint.message}</p>
              <small className="text-secondary">Submitted on {new Date(complaint.created_at).toLocaleDateString()}</small>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default StudentComplaintsPage
