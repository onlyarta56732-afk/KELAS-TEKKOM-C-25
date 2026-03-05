import React, { useState, useEffect } from 'react';
import { Event } from '../types';

export default function Calendar() {
  const [events, setEvents] = useState<Event[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    fetch('/api/events').then(res => res.json()).then(setEvents);
  }, []);

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const changeMonth = (offset: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
  };

  const renderCalendar = () => {
    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="cal-cell empty"></div>);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      const dayEvents = events.filter(e => e.date === dateStr);
      const isToday = new Date().toDateString() === new Date(currentDate.getFullYear(), currentDate.getMonth(), i).toDateString();

      days.push(
        <div key={i} className={`cal-cell ${isToday ? 'today' : ''}`}>
          <div className="cal-date">{i}</div>
          {dayEvents.map((ev, idx) => (
            <div key={idx} className={`event-badge ${ev.type === 'wajib' ? 'event-wajib' : 'event-opsional'}`}>
              {ev.title}
            </div>
          ))}
        </div>
      );
    }
    return days;
  };

  return (
    <div className="page-content">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Kalender</h2>
        <button className="btn btn-primary" onClick={() => alert('Fitur tambah acara hanya untuk admin')}>Tambah Acara</button>
      </div>

      <div className="card-box" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="calendar-header">
          <button className="btn-icon" onClick={() => changeMonth(-1)}><i className='bx bx-left-arrow-alt'></i></button>
          <h3>{currentDate.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}</h3>
          <button className="btn-icon" onClick={() => changeMonth(1)}><i className='bx bx-right-arrow-alt'></i></button>
        </div>
        <div className="calendar-grid-wrapper">
          <div className="calendar-grid">
            {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map(d => (
              <div key={d} className="cal-day-name">{d}</div>
            ))}
            {renderCalendar()}
          </div>
        </div>
      </div>
    </div>
  );
}
