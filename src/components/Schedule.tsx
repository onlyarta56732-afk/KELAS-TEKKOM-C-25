import React from 'react';

export default function Schedule() {
  const schedule = [
    {
      day: 'Senin', items: [
        { name: 'Agama', time: '11:20 - 13:10', room: 'SAW-04.08', lecturer: 'Imamul Arifin' },
        { name: 'Prakt. Pemrograman Dasar 2', time: '13:10 - 14:30', room: 'HI-204', lecturer: 'Sigit Wasista' }
      ]
    },
    {
      day: 'Selasa', items: [
        { name: 'Rangkaian Elektronika 2', time: '08:00 - 09:20', room: 'B 304', lecturer: 'Bayu Sandi Marta' },
        { name: 'Matematika-2', time: '10:00 - 11:20', room: 'B 203', lecturer: 'Tri Harsono' },
        { name: 'Pemrograman Dasar 2', time: '12:30 - 13:50', room: 'B 303', lecturer: 'Sigit Wasista' }
      ]
    },
    {
      day: 'Rabu', items: [
        { name: 'Rangkaian Logika 2', time: '08:40 - 10:00', room: 'SAW-04.08', lecturer: 'Fernando Ardilla' },
        { name: 'Prakt. Rangkaian Elektronika 2', time: '10:40 - 12:00', room: 'HI-303', lecturer: 'Fernando Ardilla' }
      ]
    },
    {
      day: 'Kamis', items: [
        { name: 'Prakt. Rangkaian Logika 2', time: '08:00 - 09:20', room: 'HI-304', lecturer: 'Fernando Ardilla' },
        { name: 'Workshop Basis Data', time: '09:20 - 11:20', room: 'HI-202', lecturer: 'Dwi Kurnia Basuki' },
        { name: 'Workshop Instrumentasi', time: '12:30 - 14:30', room: 'HI-304', lecturer: 'Dewi Mutiara Sari' }
      ]
    }
  ];

  return (
    <div className="page-content">
      <h2 style={{ marginBottom: '20px' }}>Jadwal Perkuliahan</h2>
      <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
        {schedule.map(day => (
          <div key={day.day} className="card-box">
            <div className="box-header"><h3>{day.day}</h3></div>
            <div className="list-group">
              {day.items.map((item, idx) => (
                <div key={idx} className="list-item">
                  <div className="item-icon bg-indigo"><i className='bx bx-time'></i></div>
                  <div className="item-info">
                    <h4>{item.name}</h4>
                    <small>{item.time} • {item.room}</small>
                    <small style={{ color: 'var(--primary)', marginTop: '4px' }}>{item.lecturer}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
