import React, { useState, useEffect } from 'react';
import { KasStudent, KasHistory } from '../types';

export default function Cash() {
  const [students, setStudents] = useState<KasStudent[]>([]);
  const [history, setHistory] = useState<KasHistory[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);

  useEffect(() => {
    fetch('/api/kas_students').then(res => res.json()).then(setStudents);
    fetch('/api/kas_history').then(res => res.json()).then(setHistory);
    fetch('/api/kas_headers').then(res => res.json()).then(setHeaders);
  }, []);

  const totalTerkumpul = students.reduce((sum, s) => sum + s.status.filter(st => st === 1).length * 5000, 0);
  const totalPengeluaran = history.reduce((sum, h) => sum + h.amount, 0);
  const saldo = totalTerkumpul - totalPengeluaran;

  return (
    <div className="page-content">
      <div className="card-box" style={{ background: 'linear-gradient(135deg, #6366f1, #3b82f6)', color: 'white' }}>
        <h2><i className='bx bx-money-withdraw'></i> Kas Kelas</h2>
        <p>Saldo Bersih: Rp {saldo.toLocaleString()}</p>
        <button className="btn btn-outline-white" onClick={() => alert('Fitur bayar via QRIS')}>Bayar via QRIS</button>
      </div>

      <div className="dashboard-grid">
        <div className="main-column">
          <div className="card-box">
            <h3>Rekapitulasi Kas</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th>Nama</th>
                    {headers.map(h => <th key={h}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {students.map(s => (
                    <tr key={s.id}>
                      <td>{s.nama}</td>
                      {s.status.map((st, idx) => (
                        <td key={idx}>
                          {st === 1 ? <i className='bx bx-check' style={{ color: '#10b981' }}></i> :
                            st === 'libur' ? <span style={{ color: '#94a3b8' }}>-</span> :
                              <i className='bx bx-x' style={{ color: '#f43f5e' }}></i>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="side-column">
          <div className="card-box">
            <h3>Riwayat Pengeluaran</h3>
            {history.map(h => (
              <div key={h.id} className="list-item">
                <div className="item-icon bg-rose"><i className={`bx ${h.icon}`}></i></div>
                <div className="item-info">
                  <h4>{h.title}</h4>
                  <small>{h.desc}</small>
                  <small style={{ color: '#f43f5e' }}>- Rp {h.amount.toLocaleString()}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
