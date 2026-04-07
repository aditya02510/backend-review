import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/LoginPage.css';

export default function Home() {
  const navigate = useNavigate();
  const [registered, setRegistered] = useState(false);
  

  useEffect(() => {
    const r = localStorage.getItem('registered') === 'true';
    setRegistered(r);
  }, []);


  return (
    <div className="home-page">
      <header className="home-header">
        <div className="home-brand">📚 ActivityHub</div>
        <nav className="home-nav">
          <button className="nav-btn" onClick={() => navigate('/login')}>Login</button>
          <button className="nav-btn outline" onClick={() => navigate('/register')}>Register</button>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <h1>Welcome to ActivityHub</h1>
          <p className="hero-sub">Discover campus activities, register, and track participation — all in one place.</p>
          <div className="activity-icons">
            <div className="icon">🤖<div className="icon-label">Robotics</div></div>
            <div className="icon">🏀<div className="icon-label">Basketball</div></div>
            <div className="icon">🎨<div className="icon-label">Art</div></div>
            <div className="icon">💻<div className="icon-label">Coding</div></div>
            <div className="icon">🎭<div className="icon-label">Drama</div></div>
            <div className="icon">♟️<div className="icon-label">Chess</div></div>
          </div>
          <div className="hero-ctas" style={{ marginTop: 12 }}>
            <button className="login-btn" onClick={() => (registered ? navigate('/login') : navigate('/register'))}>Get Started</button>
          </div>
        </div>
      </section>

      <main className="info-area">
        
        <section className="info-card">
          <h2>About the Project</h2>
          <p>ActivityHub is a lightweight student activity management platform built for demonstration purposes. It allows students to discover extracurricular activities, register for events, and receive notifications. Administrators can manage activities, view registrations, and keep schedules up to date.</p>
        </section>

        <section className="info-card">
          <h2>Key Features</h2>
          <ul>
            <li>Browse and filter activities by category</li>
            <li>Student registration and participation tracking</li>
            <li>Admin tools for creating and managing activities</li>
            <li>Notifications for important updates</li>
          </ul>
        </section>

        <section className="info-card">
          <h2>How It Works</h2>
          <ol>
            <li>Register an account as a student.</li>
            <li>Login and browse available activities.</li>
            <li>Register for activities to reserve your spot.</li>
            <li>View your registrations in the dashboard.</li>
          </ol>
        </section>
      </main>
    </div>
  );
}
