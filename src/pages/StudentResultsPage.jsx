import { useEffect, useState } from 'react'
import api from '../services/api'

const StudentResultsPage = () => {
  const [results, setResults] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/student/results')
      .then((response) => setResults(response.data))
      .catch(() => setError('Unable to load results'))
  }, [])

  return (
    <div>
      <h1>My Results</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="table-responsive mt-3">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Course</th>
              <th>Marks</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => (
              <tr key={result.id}>
                <td>{result.id}</td>
                <td>{result.course_name}</td>
                <td>{result.marks}</td>
                <td>{result.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default StudentResultsPage
