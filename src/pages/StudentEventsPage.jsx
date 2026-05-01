import { useEffect, useState } from 'react'
import api from '../services/api'

const StudentEventsPage = () => {
  const [events, setEvents] = useState([])
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const loadEvents = () => {
    setError('')
    api.get('/api/student/events')
      .then((response) => setEvents(response.data))
      .catch(() => setError('Unable to load events'))
  }

  useEffect(() => {
    loadEvents()
  }, [])

  const handleRegister = async (eventId) => {
    setError('')
    setMessage('')
    try {
      await api.post('/api/student/events/register', { event_id: eventId })
      setMessage('Registration successful')
      loadEvents()
    } catch (err) {
      setError(err?.response?.data?.error || 'Unable to register')
    }
  }

  return (
    <div>
      <h1>Campus Events</h1>
      <p className="text-muted">Browse upcoming university events and register as a student.</p>
      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <div className="row gy-3">
        {events.length === 0 ? (
          <div className="col-12">
            <div className="card">
              <div className="card-body text-center">No events are available right now.</div>
            </div>
          </div>
        ) : (
          events.map((event) => (
            <div className="col-md-6" key={event.id}>
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h3>{event.title}</h3>
                      <p className="text-secondary mb-1">{event.type} • {event.date} • {event.location}</p>
                    </div>
                    <span className={`badge ${event.registered ? 'badge-success' : 'badge-secondary'}`}>
                      {event.registered ? 'Registered' : 'Open'}
                    </span>
                  </div>
                  <p>{event.description}</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <small>Capacity: {event.capacity}</small>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => handleRegister(event.id)}
                      disabled={event.registered}
                    >
                      {event.registered ? 'Already Registered' : 'Register'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default StudentEventsPage
