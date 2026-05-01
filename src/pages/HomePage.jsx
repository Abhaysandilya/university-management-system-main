import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <div className="homepage-shell">
      <header className="landing-header">
        <div className="landing-brand">UniversityMS</div>
        <nav className="landing-nav">
          <a href="#about">About</a>
          <Link to="/notices">Notices</Link>
          <a href="#events">Events</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="landing-actions">
          <Link to="/login" className="btn btn-outline-secondary">Admin</Link>
          <Link to="/login" className="btn btn-primary">Student</Link>
        </div>
      </header>

      <main className="landing-main">
        <section className="landing-hero">
          <div className="hero-copy">
            <p className="eyebrow">University Portal</p>
            <h1>Modern campus management for students and faculty</h1>
            <p className="hero-text">Manage courses, events, notices, registrations and academic records from one powerful system.</p>
            <div className="hero-buttons">
              <Link to="/login" className="btn btn-primary">Student Login</Link>
              <Link to="/register" className="btn btn-outline-secondary">Student Registration</Link>
            </div>
          </div>
          <div className="hero-card">
            <div className="hero-stat">
              <span>+120</span>
              <p>Active courses</p>
            </div>
            <div className="hero-stat">
              <span>30</span>
              <p>Upcoming events</p>
            </div>
            <div className="hero-stat">
              <span>500+</span>
              <p>Registered students</p>
            </div>
          </div>
        </section>

        <section id="about" className="landing-section">
          <div className="section-heading">
            <h2>What this platform offers</h2>
            <p>Build a smarter campus experience with event management, notice publishing, student registration, and academic tracking.</p>
          </div>
          <div className="landing-grid">
            <div className="feature-card">
              <h3>Event management</h3>
              <p>Create campus workshops, seminars, and festivals. Students can register and track attendance.</p>
            </div>
            <div className="feature-card">
              <h3>Notice board</h3>
              <p>Publish urgent updates, exam schedules, holidays, and campus announcements in one place.</p>
            </div>
            <div className="feature-card">
              <h3>Academic portal</h3>
              <p>Track enrollments, fees, results, and student profiles with a clean dashboard design.</p>
            </div>
            <div className="feature-card">
              <h3>Course categories</h3>
              <p>Support Tech, Non-Tech, Pharmacy and more with course classification and easy browsing.</p>
            </div>
          </div>
        </section>

        <section id="events" className="landing-section landing-events">
          <div className="section-heading">
            <h2>Upcoming campus events</h2>
            <p>Join live seminars, career workshops, and community celebrations curated for students.</p>
          </div>
          <div className="landing-grid">
            <article className="event-card">
              <h3>Campus Seminar: Future of AI</h3>
              <p className="event-meta">Seminar • Jun 15 • Main Auditorium</p>
              <p>Discover how AI is shaping careers, research and innovation on campus.</p>
            </article>
            <article className="event-card">
              <h3>Workshop: Startup & Innovation</h3>
              <p className="event-meta">Workshop • Jun 22 • Innovation Lab</p>
              <p>Learn how to build ideas, pitch startups, and grow your student ventures.</p>
            </article>
          </div>
        </section>

        <section id="contact" className="landing-section landing-contact">
          <div className="section-heading">
            <h2>Ready to transform your campus?</h2>
            <p>Use the dashboard to manage students, events, notices, and course operations all from one place.</p>
            <div className="hero-buttons">
              <Link to="/login" className="btn btn-primary">Login</Link>
              <Link to="/register" className="btn btn-outline-secondary">Register</Link>
            </div>
          </div>
          <div className="contact-card">
            <p><strong>Contact:</strong> support@universityms.com</p>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Location:</strong> Campus Road, City</p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default HomePage
