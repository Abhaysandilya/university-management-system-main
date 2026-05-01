import { useEffect, useState } from 'react'
import api from '../services/api'

const HistoryPage = () => {
  const [history, setHistory] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/student/history')
      .then((response) => setHistory(response.data))
      .catch(() => setError('Unable to load login history'))
  }, [])

  return (
    <div>
      <h1>Login History</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <table className="table mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Event</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {history.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.event_type}</td>
              <td>{new Date(item.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default HistoryPage
