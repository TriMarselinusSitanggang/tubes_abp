'use client';

import { useState } from 'react';
import styles from '../AdminPages.module.css';
import UserNameDisplay from '@/components/UserNameDisplay';

const pesertaData = [
  { id: '#1001', name: 'Ahmad Fadli', email: 'ahmad@example.com', program: 'Bahasa Jepang N4', domisili: 'Bandung', status: 'Verified', statusClass: 'badgeSuccess' },
  { id: '#1002', name: 'Maya Putri', email: 'maya@example.com', program: 'Skill Manufaktur', domisili: 'Surabaya', status: 'Pending', statusClass: 'badgeWarning' },
  { id: '#1003', name: 'Reza Pratama', email: 'reza@example.com', program: 'Bahasa Jepang N5', domisili: 'Jakarta', status: 'Verified', statusClass: 'badgeSuccess' },
  { id: '#1004', name: 'Desi Anwar', email: 'desi@example.com', program: 'Keperawatan (Kaigo)', domisili: 'Semarang', status: 'Pending', statusClass: 'badgeWarning' },
  { id: '#1005', name: 'Budi Santoso', email: 'budi@example.com', program: 'Bahasa Jepang N5', domisili: 'Yogyakarta', status: 'Verified', statusClass: 'badgeSuccess' },
];

export default function DataPesertaPage() {
  const [search, setSearch] = useState('');
  const [filterProgram, setFilterProgram] = useState('Semua Program');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const q = search.toLowerCase();

  const filteredPeserta = pesertaData.filter(p => {
    const matchSearch =
      p.name.toLowerCase().includes(q) ||
      p.email.toLowerCase().includes(q) ||
      p.program.toLowerCase().includes(q) ||
      p.domisili.toLowerCase().includes(q) ||
      p.id.includes(q);
    const matchProgram = filterProgram === 'Semua Program' || p.program.includes(filterProgram);
    const matchStatus = filterStatus === 'Semua' || p.status === filterStatus;
    return matchSearch && matchProgram && matchStatus;
  });

  return (
    <>
      <header className={styles.topNav}>
        <div className={styles.searchContainer}>
          <input
            type="text"
            placeholder="Cari peserta..."
            className={styles.searchInput}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className={styles.userMenu}>
          <span className={styles.icon}>🔔</span>
          <span className={styles.icon}>⚙️</span>
          <div className={styles.userProfile}>
            <div className={styles.avatarMini}></div>
            <UserNameDisplay className={styles.userName} fallback="Admin" />
            <span className={styles.icon}>⌄</span>
          </div>
        </div>
      </header>

      <div className={styles.headerRow}>
        <div className={styles.greeting}>
          <h1>Data Peserta Terdaftar</h1>
          <p>DATA PESERTA</p>
          <span>Kelola dan verifikasi profil peserta pelatihan</span>
        </div>
        <button className={styles.actionButton}>Tambah Peserta</button>
      </div>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <div className={styles.filterRow}>
            <select
              className={styles.filterSelect}
              value={filterProgram}
              onChange={(e) => setFilterProgram(e.target.value)}
            >
              <option>Semua Program</option>
              <option>Bahasa Jepang N5</option>
              <option>Bahasa Jepang N4</option>
              <option>Skill Manufaktur</option>
              <option>Keperawatan (Kaigo)</option>
            </select>
            <select
              className={styles.filterSelect}
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option>Semua</option>
              <option>Verified</option>
              <option>Pending</option>
            </select>
          </div>
        </div>

        <table className={styles.dataTable}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama Lengkap</th>
              <th>Program Keahlian</th>
              <th>Domisili</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredPeserta.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>
                  <strong>{p.name}</strong>
                  <br />
                  <span className={styles.subText}>{p.email}</span>
                </td>
                <td>{p.program}</td>
                <td>{p.domisili}</td>
                <td><span className={styles[p.statusClass]}>{p.status}</span></td>
                <td><button className={styles.detailBtn}>Detail</button></td>
              </tr>
            ))}
            {filteredPeserta.length === 0 && (
              <tr>
                <td colSpan={6} className={styles.emptyState}>
                  Tidak ada peserta yang cocok dengan pencarian.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        
        <div className={styles.tableFooter}>
          <span className={styles.footerText}>Menampilkan {filteredPeserta.length} dari {pesertaData.length} peserta</span>
          <div className={styles.paginationButtons}>
            <button className={styles.pageBtn}>Sebelumnya</button>
            <button className={styles.pageBtn}>Selanjutnya</button>
          </div>
        </div>
      </div>
    </>
  );
}
