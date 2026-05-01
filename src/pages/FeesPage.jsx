import { useEffect, useState } from 'react'
import api from '../services/api'

const initialForm = {
  student_id: '',
  amount: '',
  status: 'pending',
  due_date: new Date().toISOString().slice(0, 10),
}

const FeesPage = () => {
  const [fees, setFees] = useState([])
  const [form, setForm] = useState(initialForm)
  const [selectedFee, setSelectedFee] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadFees = () => {
    setError('')
    api.get('/api/admin/fees')
      .then((response) => setFees(response.data))
      .catch(() => setError('Unable to load fees'))
  }

  useEffect(() => {
    loadFees()
  }, [])

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    try {
      if (selectedFee) {
        await api.put(`/api/admin/fees/${selectedFee}`, form)
        setSuccess('Fee updated successfully')
      } else {
        await api.post('/api/admin/fees', form)
        setSuccess('Fee created successfully')
      }
      setForm(initialForm)
      setSelectedFee(null)
      loadFees()
    } catch {
      setError('Unable to save fee')
    }
  }

  const handleEdit = (fee) => {
    setSelectedFee(fee.id)
    setForm({
      student_id: fee.student_id,
      amount: fee.amount,
      status: fee.status,
      due_date: fee.due_date,
    })
    setError('')
    setSuccess('')
  }

  const handleDelete = async (id) => {
    setError('')
    setSuccess('')
    try {
      await api.delete(`/api/admin/fees/${id}`)
      setSuccess('Fee removed successfully')
      loadFees()
    } catch {
      setError('Unable to delete fee')
    }
  }

  return (
    <div>
      <h1>Fee Management</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card mb-4">
        <div className="card-body">
          <h2>{selectedFee ? 'Edit Fee' : 'Add Fee'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-3">
                <label className="form-label">Student ID</label>
                <input className="form-control" value={form.student_id} onChange={(e) => handleChange('student_id', e.target.value)} required />
              </div>
              <div className="col-md-3">
                <label className="form-label">Amount</label>
                <input type="number" className="form-control" value={form.amount} onChange={(e) => handleChange('amount', e.target.value)} required />
              </div>
              <div className="col-md-3">
                <label className="form-label">Status</label>
                <select className="form-select" value={form.status} onChange={(e) => handleChange('status', e.target.value)}>
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                </select>
              </div>
              <div className="col-md-3">
                <label className="form-label">Due Date</label>
                <input type="date" className="form-control" value={form.due_date} onChange={(e) => handleChange('due_date', e.target.value)} required />
              </div>
            </div>
            <div className="mt-3">
              <button type="submit" className="btn btn-primary">{selectedFee ? 'Update Fee' : 'Create Fee'}</button>
              {selectedFee && <button type="button" className="btn btn-outline-secondary ms-2" onClick={() => { setSelectedFee(null); setForm(initialForm); setError(''); setSuccess('') }}>Cancel</button>}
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
              <th>Amount</th>
              <th>Status</th>
              <th>Due Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {fees.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.student_id}</td>
                <td>{item.amount}</td>
                <td>{item.status}</td>
                <td>{item.due_date}</td>
                <td>
                  <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(item)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default FeesPage
