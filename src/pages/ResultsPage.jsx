import { useEffect, useState } from 'react'
import api from '../services/api'

const initialForm = {
  student_id: '',
  course_id: '',
  marks: '',
  grade: '',
}

const ResultsPage = () => {
  const [results, setResults] = useState([])
  const [form, setForm] = useState(initialForm)
  const [selectedResult, setSelectedResult] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadResults = () => {
    setError('')
    api.get('/api/admin/results')
      .then((response) => setResults(response.data))
      .catch(() => setError('Unable to load results'))
  }

  useEffect(() => {
    loadResults()
  }, [])

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    try {
      if (selectedResult) {
        await api.put(`/api/admin/results/${selectedResult}`, form)
        setSuccess('Result updated successfully')
      } else {
        await api.post('/api/admin/results', form)
        setSuccess('Result created successfully')
      }
      setForm(initialForm)
      setSelectedResult(null)
      loadResults()
    } catch {
      setError('Unable to save result')
    }
  }

  const handleEdit = (result) => {
    setSelectedResult(result.id)
    setForm({
      student_id: result.student_id,
      course_id: result.course_id,
      marks: result.marks,
      grade: result.grade,
    })
    setError('')
    setSuccess('')
  }

  const handleDelete = async (id) => {
    setError('')
    setSuccess('')
    try {
      await api.delete(`/api/admin/results/${id}`)
      setSuccess('Result removed successfully')
      loadResults()
    } catch {
      setError('Unable to delete result')
    }
  }

  return (
    <div>
      <h1>Results Management</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card mb-4">
        <div className="card-body">
          <h2>{selectedResult ? 'Edit Result' : 'Add Result'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-3">
                <label className="form-label">Student ID</label>
                <input className="form-control" value={form.student_id} onChange={(e) => handleChange('student_id', e.target.value)} required />
              </div>
              <div className="col-md-3">
                <label className="form-label">Course ID</label>
                <input className="form-control" value={form.course_id} onChange={(e) => handleChange('course_id', e.target.value)} required />
              </div>
              <div className="col-md-3">
                <label className="form-label">Marks</label>
                <input type="number" className="form-control" value={form.marks} onChange={(e) => handleChange('marks', e.target.value)} required />
              </div>
              <div className="col-md-3">
                <label className="form-label">Grade</label>
                <input className="form-control" value={form.grade} onChange={(e) => handleChange('grade', e.target.value)} required />
              </div>
            </div>
            <div className="mt-3">
              <button type="submit" className="btn btn-primary">{selectedResult ? 'Update Result' : 'Create Result'}</button>
              {selectedResult && <button type="button" className="btn btn-outline-secondary ms-2" onClick={() => { setSelectedResult(null); setForm(initialForm); setError(''); setSuccess('') }}>Cancel</button>}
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
              <th>Marks</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => (
              <tr key={result.id}>
                <td>{result.id}</td>
                <td>{result.student_id}</td>
                <td>{result.course_id}</td>
                <td>{result.marks}</td>
                <td>{result.grade}</td>
                <td>
                  <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(result)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(result.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ResultsPage
