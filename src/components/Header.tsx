import React, { useState, useEffect } from 'react';
import { User } from '../types';

interface HeaderProps {
  toggleSidebar: () => void;
  user: User | null;
}

export default function Header({ toggleSidebar, user }: HeaderProps) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    const savedTheme = localStorage.getItem('kelas_theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.body.classList.add('dark-mode');
    }
  }, []);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('kelas_theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('kelas_theme', 'light');
    }
  };

  return (
    <div className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={toggleSidebar}><i className='bx bx-menu'></i></button>
        <div className="header-search" style={{ position: 'relative' }}>
          <i className='bx bx-search'></i>
          <input type="text" placeholder="Cari materi, tugas, acara, jadwal..." autoComplete="off" />
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button className="theme-btn-header" onClick={toggleTheme} title="Ganti Tema">
          <i className={`bx ${isDarkMode ? 'bx-moon' : 'bx-cloud'}`}></i>
        </button>

        <div style={{ position: 'relative' }}>
          <button className="theme-btn-header" onClick={() => setShowNotif(!showNotif)} title="Notifikasi" style={{ position: 'relative' }}>
            <i className='bx bx-bell'></i>
            {notifications.length > 0 && (
              <span style={{ display: 'flex', position: 'absolute', top: '-4px', right: '-4px', background: '#f43f5e', color: 'white', fontSize: '10px', fontWeight: 800, width: '18px', height: '18px', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: '2px solid var(--surface)' }}>
                {notifications.length}
              </span>
            )}
          </button>
          
          {showNotif && (
            <div style={{ position: 'absolute', top: '45px', right: 0, width: '340px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', boxShadow: '0 15px 35px rgba(0,0,0,0.15)', zIndex: 1000, overflow: 'hidden' }}>
              <div style={{ padding: '16px', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 800, margin: 0, color: 'var(--text-main)' }}>Notifikasi</h4>
              </div>
              <div style={{ padding: '40px 20px', textAlign: 'center' }}>
                <i className='bx bx-bell-off' style={{ fontSize: '48px', color: 'var(--border)', marginBottom: '16px' }}></i>
                <h5 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-main)', marginBottom: '4px' }}>Tidak ada notifikasi</h5>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Semua info terbaru akan muncul di sini.</p>
              </div>
            </div>
          )}
        </div>
        
        <div className="user-profile">
          <div className="user-info" style={{ textAlign: 'right' }}>
            <span>{user?.name || 'Tamu'}</span>
            <small>{user?.nrp || '1 TKC 25'}</small>
          </div>
          <div className="avatar">{user?.name?.charAt(0).toUpperCase() || 'U'}</div>
        </div>
      </div>
    </div>
  );
}
