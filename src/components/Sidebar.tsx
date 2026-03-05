import React from 'react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  setActiveCourse: (course: string | null) => void;
  isOpen: boolean;
  closeSidebar: () => void;
  logout: () => void;
}

export default function Sidebar({ activeView, setActiveView, setActiveCourse, isOpen, closeSidebar, logout }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Beranda', icon: 'bx-grid-alt' },
    { id: 'anggota', label: 'Anggota Kelas', icon: 'bx-group' },
    { id: 'kas', label: 'Kas Kelas', icon: 'bx-wallet' },
  ];

  const academicItems = [
    { id: 'modul', label: 'Ikhtisar Matkul', icon: 'bx-folder-open' },
    { id: 'jadwal', label: 'Jadwal Kuliah', icon: 'bx-time-five' },
    { id: 'kalender', label: 'Kalender', icon: 'bx-calendar-event' },
    { id: 'cover', label: 'Cover Tugas', icon: 'bx-file-blank' },
  ];

  const courses = [
    { name: 'Agama', color: '#3b82f6' },
    { name: 'Pemrograman Dasar 2', color: '#ef4444' },
    { name: 'Prakt. Pemrograman Dasar 2', color: '#f43f5e' },
    { name: 'Matematika-2', color: '#a855f7' },
    { name: 'Rangkaian Elektronika 2', color: '#f59e0b' },
    { name: 'Prakt. Rangkaian Elektronika 2', color: '#d97706' },
    { name: 'Rangkaian Logika 2', color: '#10b981' },
    { name: 'Prakt. Rangkaian Logika 2', color: '#14b8a6' },
    { name: 'Workshop Basis Data', color: '#06b6d4' },
    { name: 'Workshop Instrumentasi & Telemetri', color: '#6366f1' },
  ];

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={closeSidebar}></div>
      <div className={`sidebar ${isOpen ? 'active' : ''}`} id="sidebar">
        <div className="brand">
          <div className="brand-left">
            <h2>Teknik Komputer C.</h2>
          </div>
          <button className="close-sidebar" onClick={closeSidebar}><i className='bx bx-x'></i></button>
        </div>
        
        <div className="nav-menu">
          <div className="nav-category">UMUM</div>
          {menuItems.map(item => (
            <button 
              key={item.id} 
              className={`nav-btn ${activeView === item.id ? 'active' : ''}`} 
              onClick={() => { setActiveView(item.id); closeSidebar(); }}
            >
              <i className={`bx ${item.icon}`}></i> {item.label}
            </button>
          ))}
          
          <div className="nav-category">AKADEMIK</div>
          {academicItems.map(item => (
            <button 
              key={item.id} 
              className={`nav-btn ${activeView === item.id ? 'active' : ''}`} 
              onClick={() => { setActiveView(item.id); closeSidebar(); }}
            >
              <i className={`bx ${item.icon}`}></i> {item.label}
            </button>
          ))}

          <div className="nav-category">MATA KULIAH</div>
          {courses.map(course => (
            <button 
              key={course.name} 
              className="nav-btn" 
              style={{ fontSize: '13px', padding: '10px 16px' }} 
              onClick={() => { 
                setActiveView('modul'); 
                setActiveCourse(course.name);
                closeSidebar(); 
              }}
            >
              <i className='bx bxs-circle' style={{ color: course.color, fontSize: '12px' }}></i> {course.name}
            </button>
          ))}
        </div>

        <div className="nav-category" style={{ marginTop: '24px' }}>BANTUAN</div>
            
        <button className={`nav-btn ${activeView === 'feedback' ? 'active' : ''}`} onClick={() => { setActiveView('feedback'); closeSidebar(); }}>
            <i className='bx bx-message-square-dots' style={{ color: '#f59e0b' }}></i> Lapor Bug
        </button>

        <button className="nav-btn logout-btn" onClick={logout} style={{ marginTop: 'auto' }}>
            <i className='bx bx-log-out'></i> Keluar
        </button>
      </div>
    </>
  );
}
