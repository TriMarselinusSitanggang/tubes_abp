'use client';

import { useState } from 'react';
import styles from '../AdminPages.module.css';
import UserNameDisplay from '@/components/UserNameDisplay';

const tableData = [
  { name: 'Budi Santoso', activity: 'Ujian N4 Selesai', status: 'Lulus', statusClass: 'badgeSuccess', time: '10 mnt lalu' },
  { name: 'Siti Aminah', activity: 'Upload Dokumen Visa', status: 'Pending Review', statusClass: 'badgeWarning', time: '1 jam lalu' },
  { name: 'Andi Wijaya', activity: 'Mendaftar Program Basic', status: 'Aktif', statusClass: 'badgeSuccess', time: '2 jam lalu' },
  { name: 'Dewi Lestari', activity: 'Selesai Kelas Speaking', status: 'Lulus', statusClass: 'badgeSuccess', time: '3 jam lalu' },
];

const notifications = [
  { icon: '📄', title: '30 Dokumen menunggu verifikasi', desc: 'Segera periksa tab dokumen' },
  { icon: '👥', title: 'Jadwal Kelas Besok: 3 Sesi', desc: 'Instruktur: Bapak Tanaka' },
  { icon: '🏢', title: '2 Lowongan Baru Tayang', desc: 'Perusahaan Manufaktur Osaka' },
];

export default function AdminDashboardPage() {
  const [search, setSearch] = useState('');
  const q = search.toLowerCase();

  const filteredTable = tableData.filter(row =>
    row.name.toLowerCase().includes(q) ||
    row.activity.toLowerCase().includes(q) ||
    row.status.toLowerCase().includes(q)
  );

  const filteredNotif = notifications.filter(n =>
    n.title.toLowerCase().includes(q) || n.desc.toLowerCase().includes(q)
  );

  return (
    <>
      <header className={styles.topNav}>
        <div className={styles.searchContainer}>
          <input
            type="text"
            placeholder="Cari aktivitas, peserta..."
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
          <h1>Selamat Datang, Admin! 👋</h1>
          <p>DASHBOARD ADMIN</p>
          <span>Monitoring peserta, pelatihan, dokumen, dan penempatan</span>
        </div>
        <button className={styles.actionButton}>Kelola Peserta</button>
      </div>

      <div className={styles.widgetRow}>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Total Peserta</span>
          <span className={styles.statValue}>1,248</span>
          <span className={styles.statTrend}>+12% bulan ini</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Peserta Aktif</span>
          <span className={styles.statValue}>892</span>
          <span className={styles.statTrend}>+5% bulan ini</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Kelas Berjalan</span>
          <span className={styles.statValue}>24</span>
          <span className={styles.statTrend}>Stabil</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Lulus Interview</span>
          <span className={styles.statValue}>156</span>
          <span className={styles.statTrend}>+18% bulan ini</span>
        </div>
      </div>

      <div className={styles.gridSection}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>Aktivitas Peserta Terkini</h2>
            <span className={styles.linkButton}>Lihat Semua</span>
          </div>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                <th>Nama Peserta</th>
                <th>Program/Aktivitas</th>
                <th>Status</th>
                <th>Waktu</th>
              </tr>
            </thead>
            <tbody>
              {filteredTable.map((row) => (
                <tr key={row.name + row.activity}>
                  <td>{row.name}</td>
                  <td>{row.activity}</td>
                  <td><span className={styles[row.statusClass]}>{row.status}</span></td>
                  <td>{row.time}</td>
                </tr>
              ))}
              {filteredTable.length === 0 && (
                <tr>
                  <td colSpan={4} className={styles.emptyState}>
                    Tidak ada aktivitas yang cocok dengan &ldquo;{search}&rdquo;
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>Notifikasi Sistem</h2>
          </div>
          <div className={styles.activityList}>
            {filteredNotif.map((notif) => (
              <div key={notif.title} className={styles.activityItem}>
                <div className={styles.activityIcon}>{notif.icon}</div>
                <div className={styles.activityDetail}>
                  <p>{notif.title}</p>
                  <span>{notif.desc}</span>
                </div>
              </div>
            ))}
            {filteredNotif.length === 0 && (
              <p className={styles.emptyState}>Tidak ditemukan</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
