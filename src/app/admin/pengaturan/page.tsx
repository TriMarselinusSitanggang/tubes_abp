'use client';

import { useState } from 'react';
import styles from '../AdminPages.module.css';
import UserNameDisplay from '@/components/UserNameDisplay';

const adminList = [
  { name: 'Super Admin', email: 'testemailgw1@gmail.com', role: 'Super Admin', roleColor: '#3b82f6', since: '01 Jan 2024', status: 'Aktif', statusClass: 'badgeSuccess' },
];

const requestList = [
  { name: 'Budi Santoso', email: 'budi@example.com', requestedRole: 'Moderator', date: '15 Apr 2026' },
];

export default function AdminManagementPage() {
  const [search, setSearch] = useState('');
  const q = search.toLowerCase();

  const filteredAdmins = adminList.filter(a =>
    a.name.toLowerCase().includes(q) ||
    a.email.toLowerCase().includes(q) ||
    a.role.toLowerCase().includes(q)
  );

  const filteredRequests = requestList.filter(r =>
    r.name.toLowerCase().includes(q) ||
    r.email.toLowerCase().includes(q)
  );

  return (
    <>
      <header className={styles.topNav}>
        <div className={styles.searchContainer}>
          <input
            type="text"
            placeholder="Cari admin..."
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
          <h1>Manajemen Admin</h1>
          <p>ADMIN MANAGEMENT</p>
          <span>Kelola akun administrator dan hak akses</span>
        </div>
      </div>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2 className={styles.panelTitle}>Daftar Administrator</h2>
        </div>

        <table className={styles.dataTable}>
          <thead>
            <tr>
              <th>Nama Admin</th>
              <th>Email</th>
              <th>Role</th>
              <th>Bergabung Sejak</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredAdmins.map((admin) => (
              <tr key={admin.email}>
                <td><strong>{admin.name}</strong></td>
                <td>{admin.email}</td>
                <td>
                  <span className={styles.roleBadge} style={{ background: admin.roleColor }}>
                    {admin.role}
                  </span>
                </td>
                <td>{admin.since}</td>
                <td><span className={styles[admin.statusClass]}>{admin.status}</span></td>
                <td><button className={styles.detailBtn}>Edit</button></td>
              </tr>
            ))}
            {filteredAdmins.length === 0 && (
              <tr>
                <td colSpan={6} className={styles.emptyState}>Tidak ditemukan</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className={styles.panel} style={{ marginTop: '1.5rem' }}>
        <div className={styles.panelHeader}>
          <h2 className={styles.panelTitle}>Permintaan Promosi Admin</h2>
        </div>

        {filteredRequests.length > 0 ? (
          <table className={styles.dataTable}>
            <thead>
              <tr>
                <th>Nama</th>
                <th>Email</th>
                <th>Role Diminta</th>
                <th>Tanggal</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((req) => (
                <tr key={req.email}>
                  <td><strong>{req.name}</strong></td>
                  <td>{req.email}</td>
                  <td><span className={styles.badgeWarning}>{req.requestedRole}</span></td>
                  <td>{req.date}</td>
                  <td>
                    <div className={styles.actionRow}>
                      <button className={styles.approveBtn}>Setujui</button>
                      <button className={styles.rejectBtn}>Tolak</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className={styles.emptyState}>
            {search ? 'Tidak ditemukan' : 'Tidak ada permintaan promosi saat ini'}
          </p>
        )}
      </div>
    </>
  );
}
