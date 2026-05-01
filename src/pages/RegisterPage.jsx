import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../services/api'

const RegisterPage = () => {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [departmentId, setDepartmentId] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    try {
      await api.post('/api/auth/register', { name, email, password, department_id: departmentId || null })
      setMessage('Registration successful. Redirecting to login...')
      setTimeout(() => navigate('/login'), 1200)
    } catch (err) {
      setError(err?.response?.data?.error || 'Unable to register')
    }
  }

  return (
    <div className="auth-page auth-page--small">
      <div className="auth-hero auth-hero--secondary">
        <div className="auth-hero-content">
          <span className="eyebrow">Join UMS</span>
          <h1>Register as a new student</h1>
          <p>Create your campus account to track enrollments, pay fees, and view results.</p>
        </div>
      </div>

      <div className="auth-card glass-card">
        <div className="auth-card-header">
          <h2>Student Registration</h2>
          <p>Fill in your details to get started.</p>
        </div>

        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <div className="mb-4">
            <label className="form-label">Department ID</label>
            <input className="form-control" value={departmentId} onChange={(e) => setDepartmentId(e.target.value)} placeholder="e.g. CTAS" />
          </div>

          <div className="d-grid gap-3">
            <button type="submit" className="btn btn-success btn-lg">Register Now</button>
            <Link to="/login" className="btn btn-outline-secondary btn-lg">Already have an account?</Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default RegisterPage
