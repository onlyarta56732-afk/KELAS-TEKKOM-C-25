import React, { useEffect, useState } from 'react';
import { Module, Task } from '../types';

interface CourseListProps {
  activeCourse: string | null;
  setActiveCourse: (course: string | null) => void;
}

export default function CourseList({ activeCourse, setActiveCourse }: CourseListProps) {
  const [modules, setModules] = useState<Module[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeTab, setActiveTab] = useState<'materi' | 'tugas'>('materi');
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'pending'>('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const courses = [
    'Agama', 'Pemrograman Dasar 2', 'Prakt. Pemrograman Dasar 2', 'Matematika-2',
    'Rangkaian Elektronika 2', 'Prakt. Rangkaian Elektronika 2', 'Rangkaian Logika 2',
    'Prakt. Rangkaian Logika 2', 'Workshop Basis Data', 'Workshop Instrumentasi & Telemetri'
  ];

  useEffect(() => {
    if (activeCourse) {
      fetch(`/api/modules?courseName=${encodeURIComponent(activeCourse)}`)
        .then(res => res.json())
        .then(setModules);
      fetch(`/api/tasks?courseName=${encodeURIComponent(activeCourse)}`)
        .then(res => res.json())
        .then(data => setTasks(data.map((t: any) => ({ ...t, completed: !!t.completed }))));
    }
  }, [activeCourse]);

  const toggleTaskCompletion = async (task: Task) => {
    const newStatus = !task.completed;
    setTasks(tasks.map(t => t.id === task.id ? { ...t, completed: newStatus } : t));

    await fetch(`/api/tasks/${task.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: newStatus })
    });
  };

  const filteredTasks = tasks
    .filter(task => {
      if (filterStatus === 'all') return true;
      if (filterStatus === 'completed') return task.completed;
      if (filterStatus === 'pending') return !task.completed;
      return true;
    })
    .sort((a, b) => {
      const dateA = new Date(a.deadline).getTime();
      const dateB = new Date(b.deadline).getTime();
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    });

  if (!activeCourse) {
    return (
      <div className="page-content">
        <h2 style={{ marginBottom: '20px' }}>Mata Kuliah</h2>
        <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
          {courses.map(course => (
            <div key={course} className="card-box course-card" onClick={() => setActiveCourse(course)}>
              <div className="folder-icon"><i className='bx bx-folder'></i></div>
              <h4>{course}</h4>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <button className="btn btn-outline" onClick={() => setActiveCourse(null)} style={{ marginBottom: '20px' }}>
        <i className='bx bx-arrow-back'></i> Kembali
      </button>

      <div className="hero-banner" style={{ padding: '30px', marginBottom: '20px' }}>
        <div>
          <h2>{activeCourse}</h2>
          <p>Semester Genap 2026</p>
        </div>
      </div>

      <div className="course-tabs">
        <button className={`course-tab-btn ${activeTab === 'materi' ? 'active' : ''}`} onClick={() => setActiveTab('materi')}>Materi</button>
        <button className={`course-tab-btn ${activeTab === 'tugas' ? 'active' : ''}`} onClick={() => setActiveTab('tugas')}>Tugas</button>
      </div>

      {activeTab === 'materi' && (
        <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
          {modules.length > 0 ? modules.map(mod => (
            <div key={mod.id} className="card-box">
              <h4>{mod.title}</h4>
              <a href={mod.link} target="_blank" className="btn btn-outline" style={{ marginTop: '10px', width: '100%' }}>
                Buka Materi
              </a>
            </div>
          )) : <p>Belum ada materi.</p>}
        </div>
      )}

      {activeTab === 'tugas' && (
        <>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <select
              className="form-control"
              style={{ width: 'auto', padding: '8px 12px' }}
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
            >
              <option value="all">Semua Status</option>
              <option value="pending">Belum Selesai</option>
              <option value="completed">Selesai</option>
            </select>
            <select
              className="form-control"
              style={{ width: 'auto', padding: '8px 12px' }}
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as any)}
            >
              <option value="asc">Deadline Terdekat</option>
              <option value="desc">Deadline Terjauh</option>
            </select>
          </div>

          <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
            {filteredTasks.length > 0 ? filteredTasks.map(task => (
              <div key={task.id} className="card-box" style={{ borderLeft: task.completed ? '4px solid #10b981' : '4px solid #f59e0b', opacity: task.completed ? 0.7 : 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <h4>{task.title}</h4>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTaskCompletion(task)}
                    style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                  />
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '10px' }}>
                  <i className='bx bx-time'></i> {new Date(task.deadline).toLocaleString()}
                </p>
                <button className="btn btn-primary" style={{ marginTop: '10px', width: '100%' }} disabled={task.completed}>
                  {task.completed ? 'Selesai' : 'Kumpulkan'}
                </button>
              </div>
            )) : <p>Tidak ada tugas yang sesuai filter.</p>}
          </div>
        </>
      )}
    </div>
  );
}
