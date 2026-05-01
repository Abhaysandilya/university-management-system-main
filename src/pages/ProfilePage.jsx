import { useEffect, useState } from 'react'
import api from '../services/api'

const ProfilePage = () => {
  const [profile, setProfile] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/student/profile')
      .then((response) => setProfile(response.data))
      .catch(() => setError('Unable to load profile'))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')
    try {
      await api.put('/api/student/profile', profile)
      setMessage('Profile updated successfully')
    } catch (err) {
      setError(err?.response?.data?.error || 'Unable to save profile')
    }
  }

  return (
    <div>
      <h1>Profile</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}
      {!profile ? (
        <div className="spinner-border text-primary mt-3" role="status"><span className="visually-hidden">Loading...</span></div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-3">
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input className="form-control" value={profile.name || ''} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" value={profile.email || ''} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Department ID</label>
            <input className="form-control" value={profile.department_id || ''} onChange={(e) => setProfile({ ...profile, department_id: e.target.value })} />
          </div>
          <button className="btn btn-primary">Save</button>
        </form>
      )}
    </div>
  )
}

export default ProfilePage
