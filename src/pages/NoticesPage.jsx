const notices = [
  {
    id: 1,
    title: 'Semester Exam Schedule Announced',
    category: 'Exam',
    date: '2026-05-10',
    summary: 'The final exam timetable is now available for all undergraduate programs.',
  },
  {
    id: 2,
    title: 'Campus Holiday on May 15',
    category: 'Holiday',
    date: '2026-05-15',
    summary: 'The university will remain closed for Eid-ul-Fitr. All online classes are postponed.',
  },
  {
    id: 3,
    title: 'Workshop: Resume Building for Placements',
    category: 'Urgent',
    date: '2026-05-20',
    summary: 'A resume building session for final year students with placement cell experts.',
  },
]

const NoticesPage = () => {
  return (
    <div>
      <div className="section-heading">
        <h1>Notices & Announcements</h1>
        <p>Stay informed about campus updates, exam schedules, holidays and urgent alerts.</p>
      </div>

      <div className="landing-grid">
        {notices.map((notice) => (
          <div key={notice.id} className="notice-card">
            <div className="notice-header">
              <span className="badge badge-primary">{notice.category}</span>
              <span>{notice.date}</span>
            </div>
            <h3>{notice.title}</h3>
            <p>{notice.summary}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default NoticesPage
