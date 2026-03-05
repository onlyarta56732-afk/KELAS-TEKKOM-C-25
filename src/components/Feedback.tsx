import React, { useState, useEffect } from 'react';
import { Feedback } from '../types';

export default function FeedbackView() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [kategori, setKategori] = useState('Bug');
  const [pesan, setPesan] = useState('');

  useEffect(() => {
    fetch('/api/feedbacks').then(res => res.json()).then(setFeedbacks);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newFeedback = {
      id: 'FB' + Date.now(),
      sender: localStorage.getItem('user_name') || 'Anonim',
      kategori,
      pesan,
      waktu: new Date().toLocaleString(),
      reply: null
    };

    await fetch('/api/feedbacks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newFeedback)
    });

    setFeedbacks([...feedbacks, newFeedback]);
    setPesan('');
    alert('Laporan terkirim!');
  };

  return (
    <div className="page-content">
      <h2>Lapor Bug & Saran</h2>

      <div className="dashboard-grid">
        <div className="main-column">
          <div className="card-box">
            <h3>Buat Laporan Baru</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Kategori</label>
                <select className="form-control" value={kategori} onChange={e => setKategori(e.target.value)}>
                  <option value="Bug">Bug (Error)</option>
                  <option value="Fitur">Request Fitur</option>
                  <option value="Pertanyaan">Pertanyaan</option>
                </select>
              </div>
              <div className="form-group">
                <label>Pesan</label>
                <textarea className="form-control" rows={4} value={pesan} onChange={e => setPesan(e.target.value)} required></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Kirim</button>
            </form>
          </div>
        </div>

        <div className="side-column">
          <div className="card-box">
            <h3>Riwayat Laporan</h3>
            {feedbacks.map(fb => (
              <div key={fb.id} className="list-item" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <h4>{fb.sender}</h4>
                  <small>{fb.waktu}</small>
                </div>
                <p>{fb.pesan}</p>
                {fb.reply && (
                  <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '10px', borderRadius: '8px', marginTop: '10px', width: '100%' }}>
                    <strong>Admin:</strong> {fb.reply}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
