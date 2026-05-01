import { useEffect, useState } from 'react'
import api from '../services/api'

const StudentFeesPage = () => {
  const [fees, setFees] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/student/fees')
      .then((response) => setFees(response.data))
      .catch(() => setError('Unable to load fees'))
  }, [])

  return (
    <div>
      <h1>My Fees</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="table-responsive mt-3">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Due Date</th>
            </tr>
          </thead>
          <tbody>
            {fees.map((fee) => (
              <tr key={fee.id}>
                <td>{fee.id}</td>
                <td>{fee.amount}</td>
                <td>{fee.status}</td>
                <td>{fee.due_date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default StudentFeesPage
