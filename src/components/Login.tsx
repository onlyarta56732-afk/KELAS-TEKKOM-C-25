import React, { useState } from 'react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      onLogin({ role: 'admin', name: 'Dosen / PIC', nrp: 'Administrator' });
    } else {
      // Simple mock login for students
      // In a real app, verify against database
      onLogin({ role: 'mahasiswa', name: 'Mahasiswa', nrp: username });
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2>CE C 25</h2>
          <p className="subtitle">Politeknik Elektronika Negeri Surabaya</p>
        </div>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username / NRP</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Masukkan NRP" 
              value={username}
              onChange={e => setUsername(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              className="form-control" 
              placeholder="Masukkan Password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Masuk</button>
        </form>
        <div className="demo-text">
          <p><strong>Akses Demo:</strong></p>
          <p>Admin: <code>admin</code> / <code>admin123</code></p>
          <p>Mahasiswa: <code>NRP</code> / <code>NRP</code></p>
        </div>
      </div>
    </div>
  );
}
