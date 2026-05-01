import { useEffect, useState } from 'react'
import api from '../services/api'

const initialEvent = {
  title: '',
  type: 'Seminar',
  date: '',
  location: '',
  description: '',
  capacity: 50,
}

const AdminEventsPage = () => {
  const [events, setEvents] = useState([])
  const [form, setForm] = useState(initialEvent)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadEvents = () => {
    setError('')
    api.get('/api/admin/events')
      .then((response) => setEvents(response.data))
      .catch(() => setError('Unable to load events'))
  }

  useEffect(() => {
    loadEvents()
  }, [])

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    try {
      if (selectedEvent) {
        await api.put(`/api/admin/events/${selectedEvent}`, form)
        setSuccess('Event updated successfully')
      } else {
        await api.post('/api/admin/events', form)
        setSuccess('Event created successfully')
      }
      setForm(initialEvent)
      setSelectedEvent(null)
      loadEvents()
    } catch {
      setError('Unable to save event')
    }
  }

  const handleEdit = (eventItem) => {
    setSelectedEvent(eventItem.id)
    setForm({
      title: eventItem.title,
      type: eventItem.type,
      date: eventItem.date,
      location: eventItem.location,
      description: eventItem.description,
      capacity: eventItem.capacity,
    })
    setError('')
    setSuccess('')
  }

  const handleDelete = async (id) => {
    setError('')
    setSuccess('')
    try {
      await api.delete(`/api/admin/events/${id}`)
      setSuccess('Event deleted successfully')
      if (selectedEvent === id) {
        setSelectedEvent(null)
        setForm(initialEvent)
      }
      loadEvents()
    } catch {
      setError('Unable to delete event')
    }
  }

  return (
    <div>
      <h1>Event Management</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card mb-4">
        <div className="card-body">
          <h2 className="mb-3">{selectedEvent ? 'Edit Event' : 'Create New Event'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Title</label>
                <input className="form-control" value={form.title} onChange={(e) => handleChange('title', e.target.value)} required />
              </div>
              <div className="col-md-6">
                <label className="form-label">Type</label>
                <select className="form-select" value={form.type} onChange={(e) => handleChange('type', e.target.value)}>
                  <option>Seminar</option>
                  <option>Workshop</option>
                  <option>Festival</option>
                  <option>Lecture</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label">Date</label>
                <input type="date" className="form-control" value={form.date} onChange={(e) => handleChange('date', e.target.value)} required />
              </div>
              <div className="col-md-4">
                <label className="form-label">Location</label>
                <input className="form-control" value={form.location} onChange={(e) => handleChange('location', e.target.value)} required />
              </div>
              <div className="col-md-4">
                <label className="form-label">Capacity</label>
                <input type="number" className="form-control" min="1" value={form.capacity} onChange={(e) => handleChange('capacity', Number(e.target.value))} required />
              </div>
              <div className="col-12">
                <label className="form-label">Description</label>
                <textarea className="form-control" value={form.description} onChange={(e) => handleChange('description', e.target.value)} rows="3" required />
              </div>
            </div>
            <div className="mt-3">
              <button type="submit" className="btn btn-primary">{selectedEvent ? 'Update Event' : 'Create Event'}</button>
              {selectedEvent && (
                <button type="button" className="btn btn-outline-secondary ms-2" onClick={() => { setSelectedEvent(null); setForm(initialEvent); setError(''); setSuccess('') }}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Type</th>
              <th>Date</th>
              <th>Location</th>
              <th>Capacity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">No events created yet.</td>
              </tr>
            ) : (
              events.map((eventItem) => (
                <tr key={eventItem.id}>
                  <td>{eventItem.id}</td>
                  <td>{eventItem.title}</td>
                  <td>{eventItem.type}</td>
                  <td>{eventItem.date}</td>
                  <td>{eventItem.location}</td>
                  <td>{eventItem.capacity}</td>
                  <td>
                    <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(eventItem)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(eventItem.id)}>Delete</button>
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

export default AdminEventsPage
