import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../services/api'
import { setUser } from '../services/auth'

const LoginPage = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    try {
      await api.post('/api/auth/login', { email, password, role })
      setUser({ email, role })
      navigate(role === 'admin' ? '/admin/dashboard' : '/student/dashboard')
    } catch (err) {
      setError(err?.response?.data?.error || 'Unable to login')
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-hero">
        <div className="auth-hero-content">
          <span className="eyebrow">Welcome back</span>
          <h1>Login to your UMS account</h1>
          <p>Secure access for students and admins. Manage enrollments, fees, results, and profile information in one place.</p>
        </div>
      </div>

      <div className="auth-card glass-card">
        <div className="auth-card-header">
          <h2>Sign in</h2>
          <p>Use your campus email and password.</p>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <div className="mb-4">
            <label className="form-label">Login as</label>
            <div className="role-buttons">
              <button type="button" className={`btn action-pill ${role === 'student' ? 'active-pill' : ''}`} onClick={() => setRole('student')}>Student</button>
              <button type="button" className={`btn action-pill ${role === 'admin' ? 'active-pill' : ''}`} onClick={() => setRole('admin')}>Admin</button>
            </div>
          </div>

          <div className="d-grid gap-3">
            <button type="submit" className="btn btn-primary btn-lg">Sign In</button>
            <Link to="/register" className="btn btn-outline-secondary btn-lg">Create student account</Link>
          </div>
        </form>

        <div className="auth-footer">
          <p>Recommended login for admin users is <strong>admin@university.com</strong> with password <strong>admin123</strong>.</p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
