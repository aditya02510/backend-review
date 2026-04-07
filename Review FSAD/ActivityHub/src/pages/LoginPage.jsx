import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useActivityContext } from '../context/ActivityContext';
import '../styles/LoginPage.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useActivityContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const registered = localStorage.getItem('registered') === 'true';
    if (!registered) {
      navigate('/register');
    }
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    // Check registered users list first
    try {
      const raw = localStorage.getItem('users');
      const users = raw ? JSON.parse(raw) : [];
      const found = users.find(u => u.email === email && u.password === password);
      if (found) {
        login(found);
        if (found.role === 'admin') navigate('/admin');
        else navigate('/dashboard');
        return;
      }
    } catch (err) {
      // fall through to legacy admin check
    }

    // Legacy admin quick check (allow demo admin)
    if (email === 'admin@school.edu' && password === 'admin123') {
      login('admin@school.edu');
      navigate('/admin');
      return;
    }

    setError('Invalid email or password');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>📚 ActivityHub</h1>
        <p className="subtitle">Student Activity Management Platform</p>

        <form onSubmit={handleLogin} className="role-selector form-card">
          <div className="form-field">
            <label>Email</label>
            <input className="text-input" placeholder="you@school.edu" value={email} onChange={e => setEmail(e.target.value)} />
          </div>

          <div className="form-field">
            <label>Password</label>
            <input className="text-input" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions">
            <button className="login-btn" type="submit">Login</button>
            <button type="button" className="login-btn alt" onClick={() => navigate('/register')}>Register</button>
            <button type="button" className="login-btn alt" onClick={() => navigate('/')} style={{ marginLeft: 8 }}>Go Back</button>
          </div>
        </form>
      </div>
    </div>
  );
}
