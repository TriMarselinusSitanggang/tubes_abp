'use client';

import { useState } from 'react';
import styles from './KelasSaya.module.css';
import Sidebar from '@/components/Sidebar';

const allClasses = [
  { id: 1, name: 'Bahasa Jepang N5', guru: 'Sensei Tanaka', progress: 71, imgClass: 'cardImage1', barColor: '', barClass: 'bar71' },
  { id: 2, name: 'Percakapan Jepang', guru: 'Sensei Kenjiro', progress: 48, imgClass: 'cardImage2', barColor: 'barBlue', barClass: 'bar48' },
  { id: 3, name: 'Skill Kerja Jepang', guru: 'Sensei Sato', progress: 59, imgClass: 'cardImage3', barColor: 'barGreen', barClass: 'bar59' },
];

const progressData = [
  { label: 'Bahasa Jepang', barClass: 'bar71', barColor: '' },
  { label: 'Skill Kerja', barClass: 'bar59', barColor: 'barBlue' },
  { label: 'Percakapan', barClass: 'bar48', barColor: 'barGreen' },
];

export default function KelasSayaPage() {
  const [search, setSearch] = useState('');
  const q = search.toLowerCase();

  const filteredClasses = allClasses.filter(c =>
    c.name.toLowerCase().includes(q) || c.guru.toLowerCase().includes(q)
  );

  const filteredProgress = progressData.filter(p =>
    p.label.toLowerCase().includes(q)
  );

  return (
    <div className={styles.container}>
      <Sidebar />

      <main className={styles.content}>
        <div className={styles.headerRow}>
          <div>
            <p className={styles.sectionLabel}>Kelas Saya</p>
            <h1 className={styles.title}>Semua kursus aktif kamu</h1>
          </div>
          <div className={styles.searchWrapper}>
            <input
              type="search"
              placeholder="Cari kelas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.cardGrid}>
          {filteredClasses.map((cls) => (
            <article key={cls.id} className={styles.classCard}>
              <div className={`${styles.cardImage} ${styles[cls.imgClass]}`} />
              <div className={styles.cardBody}>
                <h2>{cls.name}</h2>
                <p>Guru: {cls.guru}</p>
                <div className={styles.progressLabel}>Progress {cls.progress}%</div>
                <div className={styles.progressTrack}>
                  <div className={`${styles.progressBar} ${cls.barColor ? styles[cls.barColor] : ''}`} style={{ width: `${cls.progress}%` }} />
                </div>
                <button className={styles.cardButton}>Lanjutkan</button>
              </div>
            </article>
          ))}
          {filteredClasses.length === 0 && (
            <p style={{ color: '#6b7280', gridColumn: '1/-1', textAlign: 'center', padding: '3rem' }}>
              Tidak ada kelas yang cocok dengan &ldquo;{search}&rdquo;
            </p>
          )}
        </div>

        <section className={styles.progressSection}>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h2>Progress Belajar</h2>
              <span>Update hari ini</span>
            </div>
            <div className={styles.panelBody}>
              {filteredProgress.map((item) => (
                <div key={item.label} className={styles.progressItem}>
                  <span>{item.label}</span>
                  <div className={styles.progressTrack}>
                    <div className={`${styles.progressBar} ${item.barColor ? styles[item.barColor] : ''} ${styles[item.barClass]}`} />
                  </div>
                </div>
              ))}
              {filteredProgress.length === 0 && (
                <p style={{ color: '#6b7280', textAlign: 'center', padding: '1.5rem' }}>Tidak ditemukan</p>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
