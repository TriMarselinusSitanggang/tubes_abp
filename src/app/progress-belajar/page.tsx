'use client';

import { useState } from 'react';
import styles from './ProgressBelajar.module.css';
import Sidebar from '@/components/Sidebar';

const progressItems = [
  { label: 'Bahasa Jepang', value: 72, color: 'redBar' },
  { label: 'Skill Kerja', value: 58, color: 'blueBar' },
  { label: 'Percakapan', value: 48, color: 'greenBar' },
  { label: 'Persiapan Ujian JLPT', value: 35, color: 'purpleBar' },
];

export default function ProgressBelajarPage() {
  const [search, setSearch] = useState('');
  const q = search.toLowerCase();

  const filteredProgress = progressItems.filter(item =>
    item.label.toLowerCase().includes(q)
  );

  return (
    <div className={styles.pageWrapper}>
      <Sidebar />

      <main className={styles.mainContent}>
        <header className={styles.pageHeader}>
          <div>
            <p className={styles.sectionLabel}>Progress Belajar</p>
            <h1>Pantau perkembangan belajar kamu</h1>
          </div>
          <div className={styles.searchBox}>
            <input
              type="search"
              placeholder="Cari topik..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        <div className={styles.statsRow}>
          <article className={styles.statCard}>
            <p className={styles.statLabel}>Total Progress</p>
            <p className={styles.statValue}>70%</p>
            <p className={styles.statNote}>+5% minggu ini</p>
          </article>
          <article className={styles.statCard}>
            <p className={styles.statLabel}>Kursus Aktif</p>
            <p className={styles.statValue}>3</p>
            <p className={styles.statNote}>Sedang berjalan</p>
          </article>
          <article className={styles.statCard}>
            <p className={styles.statLabel}>Waktu Belajar</p>
            <p className={styles.statValue}>12 Jam</p>
            <p className={styles.statNote}>Minggu ini</p>
          </article>
        </div>

        <section className={styles.progressSection}>
          <div className={styles.progressCard}>
            <div className={styles.progressHeader}>
              <h2>Detail Progress</h2>
            </div>
            <div className={styles.progressList}>
              {filteredProgress.map((item) => (
                <div key={item.label} className={styles.progressRow}>
                  <div className={styles.progressInfo}>
                    <span className={styles.progressBullet}></span>
                    <span>{item.label}</span>
                  </div>
                  <span className={styles.progressValue}>{item.value}%</span>
                  <div className={styles.progressTrack}>
                    <div className={`${styles.progressFill} ${styles[item.color]}`} style={{ width: `${item.value}%` }} />
                  </div>
                </div>
              ))}
              {filteredProgress.length === 0 && (
                <p style={{ color: '#6b7280', textAlign: 'center', padding: '2rem' }}>
                  Tidak ada topik yang cocok dengan &ldquo;{search}&rdquo;
                </p>
              )}
            </div>
          </div>

          <div className={styles.goalCard}>
            <p className={styles.goalLabel}>Target Belajar</p>
            <h2>Capai level N3 dalam 6 bulan</h2>
            <div className={styles.goalTrack}>
              <div className={styles.goalFill} />
            </div>
            <p className={styles.goalNote}>60% menuju target</p>
          </div>
        </section>
      </main>
    </div>
  );
}
