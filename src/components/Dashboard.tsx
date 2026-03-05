import React, { useEffect, useState } from 'react';
import { Task, Event } from '../types';

export default function Dashboard({ setActiveView }: { setActiveView: (view: string) => void }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    fetch('/api/tasks').then(res => res.json()).then(setTasks);
    fetch('/api/events').then(res => res.json()).then(setEvents);
  }, []);

  const upcomingTasks = tasks.filter(t => new Date(t.deadline) > new Date()).slice(0, 3);
  const upcomingEvents = events.filter(e => new Date(e.date) >= new Date()).slice(0, 3);

  return (
    <div className="page-content">
      <div className="hero-banner">
        <div className="hero-content">
          <h2>Hai, Selamat Datang 👋</h2>
          <p>Mahasiswa Teknik Komputer C 2025 • PENS 2026</p>
        </div>
        <div className="hero-actions">
          <button className="btn btn-outline-white" onClick={() => setActiveView('kalender')}>
            <i className='bx bx-calendar'></i> Lihat Agenda
          </button>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="main-column">
          <div className="card-box">
            <div className="box-header">
              <h3><i className='bx bx-alarm-exclamation' style={{ color: '#f59e0b' }}></i> Tugas Terdekat</h3>
            </div>
            {upcomingTasks.length > 0 ? (
              upcomingTasks.map(task => (
                <div key={task.id} className="list-item">
                  <div className="item-icon bg-amber"><i className='bx bx-task'></i></div>
                  <div className="item-info">
                    <h4>{task.title}</h4>
                    <small>{new Date(task.deadline).toLocaleString()}</small>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>Tidak ada tugas dekat.</p>
            )}
          </div>

          <div className="card-box">
            <div className="box-header">
              <h3><i className='bx bx-book-bookmark'></i> Sekilas Mata Kuliah</h3>
              <button className="link-muted" onClick={() => setActiveView('modul')}>Lihat Semua</button>
            </div>
            <div className="list-group">
              <div className="list-item" onClick={() => setActiveView('modul')}>
                <div className="item-icon bg-indigo"><i className='bx bx-book'></i></div>
                <div className="item-info"><h4>Agama</h4><small>Senin • 11:20</small></div>
              </div>
              <div className="list-item" onClick={() => setActiveView('modul')}>
                <div className="item-icon bg-rose"><i className='bx bx-chip'></i></div>
                <div className="item-info"><h4>Rangkaian Elektronika 2</h4><small>Selasa • 08:00</small></div>
              </div>
            </div>
          </div>
        </div>

        <div className="side-column">
          <div className="card-box">
            <div className="box-header">
              <h3><i className='bx bx-calendar-star' style={{ color: '#3b82f6' }}></i> Acara Terdekat</h3>
            </div>
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map(event => (
                <div key={event.id} className="list-item">
                  <div className="item-icon bg-indigo"><i className='bx bx-calendar'></i></div>
                  <div className="item-info">
                    <h4>{event.title}</h4>
                    <small>{new Date(event.date).toLocaleDateString()}</small>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>Tidak ada acara dekat.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
