import { useEffect, useState } from 'react'
import api from '../services/api'

const AdminProfilePage = () => {
  const [profile, setProfile] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/auth/me')
      .then((res) => setProfile(res.data))
      .catch(() => setError('Unable to load profile'))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    try {
      await api.post('/api/auth/change-password', {
        email: profile.email,
        role: 'admin',
        oldPassword: profile.oldPassword,
        newPassword: profile.newPassword,
      })
      setMessage('Password change request submitted')
    } catch (err) {
      setError(err?.response?.data?.error || 'Unable to change password')
    }
  }

  return (
    <div>
      <h1>Admin Profile</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {!profile ? (
        <div className="spinner-border text-primary mt-3" role="status"><span className="visually-hidden">Loading...</span></div>
      ) : (
        <div className="mt-3">
          <p><strong>Name:</strong> {profile.name || 'Admin'}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          <form onSubmit={handleSubmit} className="mt-4">
            <div className="mb-3">
              <label className="form-label">Old Password</label>
              <input type="password" className="form-control" value={profile.oldPassword || ''} onChange={(e) => setProfile({ ...profile, oldPassword: e.target.value })} required />
            </div>
            <div className="mb-3">
              <label className="form-label">New Password</label>
              <input type="password" className="form-control" value={profile.newPassword || ''} onChange={(e) => setProfile({ ...profile, newPassword: e.target.value })} required />
            </div>
            <button className="btn btn-primary">Change Password</button>
          </form>
          {message && <div className="alert alert-success mt-3">{message}</div>}
        </div>
      )}
    </div>
  )
}

export default AdminProfilePage
