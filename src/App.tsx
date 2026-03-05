import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import CourseList from './components/CourseList';
import Schedule from './components/Schedule';
import Calendar from './components/Calendar';
import Cash from './components/Cash';
import FeedbackView from './components/Feedback';
import Login from './components/Login';
import { User } from './types';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeView, setActiveView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeCourse, setActiveCourse] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user_role');
    if (savedUser) {
      setUser({
        role: savedUser as 'admin' | 'mahasiswa',
        name: localStorage.getItem('user_name') || 'User',
        nrp: localStorage.getItem('user_nrp') || ''
      });
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user_role', userData.role);
    localStorage.setItem('user_name', userData.name);
    localStorage.setItem('user_nrp', userData.nrp);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_nrp');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <>
      <Sidebar
        activeView={activeView}
        setActiveView={(view) => {
          setActiveView(view);
          if (view !== 'modul') setActiveCourse(null);
        }}
        setActiveCourse={setActiveCourse}
        isOpen={isSidebarOpen}
        closeSidebar={() => setIsSidebarOpen(false)}
        logout={handleLogout}
      />

      <div className="main-content">
        <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} user={user} />

        {activeView === 'dashboard' && <Dashboard setActiveView={setActiveView} />}
        {activeView === 'modul' && <CourseList activeCourse={activeCourse} setActiveCourse={setActiveCourse} />}
        {activeView === 'jadwal' && <Schedule />}
        {activeView === 'kalender' && <Calendar />}
        {activeView === 'kas' && <Cash />}
        {activeView === 'feedback' && <FeedbackView />}
        {activeView === 'anggota' && <div className="view-section active"><h2>Anggota Kelas</h2><p>Segera hadir.</p></div>}
        {activeView === 'cover' && <div className="view-section active"><h2>Cover Tugas</h2><p>Segera hadir.</p></div>}
      </div>
    </>
  );
}
