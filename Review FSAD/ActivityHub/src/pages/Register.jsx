import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/LoginPage.css';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('student');
  const [adminCode, setAdminCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    setMessage('');
    if (!name || !email || !password) {
      setMessage('Please enter name, email and password');
      return;
    }
    if (role === 'admin' && adminCode !== 'admin123') {
      setMessage('Invalid admin code');
      return;
    }
    // basic email format validation
    const emailTrim = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(emailTrim)) {
      setMessage('Please enter a valid email address (e.g., user@example.com)');
      return;
    }
    // optional TLD whitelist to catch common typos (reject uncommon/likely-mistyped TLDs)
    const allowedTlds = ['com','net','org','edu','gov','io','co','uk','in','us','ca','au','dev'];
    const parts = emailTrim.split('.');
    const tld = parts[parts.length - 1].toLowerCase();
    if (!allowedTlds.includes(tld)) {
      setMessage('Email domain looks unusual — please check the address (e.g., .com, .net)');
      return;
    }
    if (password.length < 6) {
      setMessage('Password must be at least 6 characters');
      return;
    }
    if (password !== confirm) {
      setMessage('Passwords do not match');
      return;
    }

    const user = { id: `user-${Date.now()}`, name, email: emailTrim, password, role };
    try {
      const raw = localStorage.getItem('users');
      const users = raw ? JSON.parse(raw) : [];
      if (users.some(u => u.email === email)) {
        setMessage('A user with that email already exists');
        return;
      }
      users.push(user);
      localStorage.setItem('users', JSON.stringify(users));
      // keep single 'user' for backward compat and convenience
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('registered', 'true');
      setMessage('Registration successful — redirecting to login');
      setTimeout(() => navigate('/login'), 900);
    } catch (err) {
      setMessage('Unable to save user');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Register</h1>
        <p className="subtitle">Create your student account to continue</p>

        <form onSubmit={handleRegister} className="form-card">
          <div className="form-field">
            <label>Role</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <label style={{ fontWeight: 600 }}><input type="radio" name="role" value="student" checked={role==='student'} onChange={() => setRole('student')} /> Student</label>
              <label style={{ fontWeight: 600 }}><input type="radio" name="role" value="admin" checked={role==='admin'} onChange={() => setRole('admin')} /> Admin</label>
            </div>
          </div>

          {role === 'admin' && (
            <div className="form-field">
              <label>Admin Code</label>
              <input className="text-input" value={adminCode} onChange={e => setAdminCode(e.target.value)} placeholder="Enter admin code" />
            </div>
          )}
          <div className="form-field">
            <label>Full name</label>
            <input className="text-input" placeholder="Jane Doe" value={name} onChange={e => setName(e.target.value)} />
          </div>

          <div className="form-field">
            <label>Email</label>
            <input className="text-input" placeholder="you@school.edu" value={email} onChange={e => setEmail(e.target.value)} />
          </div>

          <div className="form-field">
            <label>Password</label>
            <input className="text-input" type="password" placeholder="At least 6 characters" value={password} onChange={e => setPassword(e.target.value)} />
          </div>

          <div className="form-field">
            <label>Confirm Password</label>
            <input className="text-input" type="password" placeholder="Repeat password" value={confirm} onChange={e => setConfirm(e.target.value)} />
          </div>

          {message && <p className="form-error">{message}</p>}

          <div className="form-actions">
            <button className="login-btn" type="submit">Register</button>
            <button type="button" className="login-btn alt" onClick={() => navigate('/login')}>Go to Login</button>
            <button type="button" className="login-btn alt" onClick={() => navigate('/')} style={{ marginLeft: 8 }}>Go Back</button>
          </div>
        </form>
      </div>
    </div>
  );
}
