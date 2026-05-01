import { useEffect, useState } from 'react'
import api from '../services/api'

const AdminComplaintsPage = () => {
  const [complaints, setComplaints] = useState([])
  const [students, setStudents] = useState([])
  const [selectedComplaint, setSelectedComplaint] = useState(null)
  const [responseText, setResponseText] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadData = () => {
    setError('')
    api.get('/api/admin/complaints')
      .then((response) => setComplaints(response.data))
      .catch(() => setError('Unable to load complaints'))

    api.get('/api/admin/students').then((res) => setStudents(res.data)).catch(() => {})
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleStatusChange = async (id, status, response = null) => {
    setError('')
    setSuccess('')
    try {
      await api.put(`/api/admin/complaints/${id}`, { status, response })
      setSuccess('Complaint updated successfully')
      setSelectedComplaint(null)
      setResponseText('')
      loadData()
    } catch {
      setError('Unable to update complaint')
    }
  }

  const startReply = (complaint) => {
    setSelectedComplaint(complaint)
    setResponseText(complaint.response || '')
  }

  return (
    <div>
      <h1>Student Complaints</h1>
      <p>Review and resolve student issues. Add responses and update status.</p>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="table-responsive mt-3">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student</th>
              <th>Subject</th>
              <th>Type</th>
              <th>Status</th>
              <th>Response</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {complaints.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">No complaints submitted yet.</td>
              </tr>
            ) : (
              complaints.map((complaint) => (
                <tr key={complaint.id}>
                  <td>{complaint.id}</td>
                  <td>{students.find((student) => student.id === complaint.student_id)?.name || complaint.student_id}</td>
                  <td>{complaint.subject}</td>
                  <td>{complaint.type}</td>
                  <td>{complaint.status || 'Open'}</td>
                  <td>{complaint.response || 'Not replied yet'}</td>
                  <td>
                    <button className="btn btn-sm btn-success me-2" onClick={() => handleStatusChange(complaint.id, 'Resolved', complaint.response)}>
                      Resolve
                    </button>
                    <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => handleStatusChange(complaint.id, 'In Progress', complaint.response)}>
                      In Progress
                    </button>
                    <button className="btn btn-sm btn-primary" onClick={() => startReply(complaint)}>
                      Reply
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selectedComplaint && (
        <div className="card mt-4">
          <div className="card-body">
            <h2>Reply to complaint #{selectedComplaint.id}</h2>
            <p><strong>Student:</strong> {students.find((student) => student.id === selectedComplaint.student_id)?.name || selectedComplaint.student_id}</p>
            <p><strong>Subject:</strong> {selectedComplaint.subject}</p>
            <div className="mb-3">
              <label className="form-label">Response</label>
              <textarea
                className="form-control"
                rows="4"
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
              />
            </div>
            <div className="d-flex gap-2">
              <button
                className="btn btn-success"
                onClick={() => handleStatusChange(selectedComplaint.id, 'Resolved', responseText)}
              >
                Submit Reply
              </button>
              <button className="btn btn-outline-secondary" onClick={() => setSelectedComplaint(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminComplaintsPage
