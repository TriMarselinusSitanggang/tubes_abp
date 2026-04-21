'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Materi.module.css';
import Sidebar from '@/components/Sidebar';

const materiData = [
  { id: 1, title: 'Bahasa Jepang Dasar', sub: 'Hiragana & Katakana', badge: 'N5', badgeClass: 'n5', progress: 60, color: 'orange', link: '/kelas-saya/1' },
  { id: 2, title: 'Percakapan Sehari-hari', sub: 'Latihan komunikasi', badge: 'Speaking', badgeClass: 'speaking', progress: 45, color: 'blue', link: '/kelas-saya/2' },
  { id: 3, title: 'Skill Kerja Jepang', sub: 'Etika & budaya kerja', badge: 'Skill', badgeClass: 'skill', progress: 30, color: 'green', link: '/kelas-saya/3' },
];

const filters = ['Semua', 'N5', 'Speaking', 'Skill'];

export default function MateriPage() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('Semua');
  const q = search.toLowerCase();

  const filteredMateri = materiData.filter(m => {
    const matchSearch = m.title.toLowerCase().includes(q) || m.sub.toLowerCase().includes(q) || m.badge.toLowerCase().includes(q);
    const matchFilter = activeFilter === 'Semua' || m.badge === activeFilter;
    return matchSearch && matchFilter;
  });

  return (
    <div className={styles.container}>
      <Sidebar />

      <main className={styles['main-content']}>
        <header className={styles.header}>
          <h2 className={styles['page-title']}>Materi Belajar</h2>
          <div className={styles['search-bar']}>
            <input
              type="text"
              placeholder="Cari materi..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        <div className={styles['hero-banner']}>
          <h3>Materi Belajar</h3>
          <p>Akses semua materi bahasa &amp; kerja Jepang</p>
          <button className={styles['btn-start']}>Mulai</button>
        </div>

        <div className={styles['filter-group']}>
          {filters.map((filter) => (
            <button
              key={filter}
              className={`${styles['filter-btn']} ${filter === activeFilter ? styles.active : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className={styles['cards-grid']}>
          <div className={styles['cards-left']}>
            {filteredMateri.map((m) => (
              <div key={m.id} className={styles.card}>
                <div className={styles['card-header']}>
                  <div>
                    <h4>{m.title}</h4>
                    <p className={styles['sub-text']}>{m.sub}</p>
                  </div>
                  <span className={`${styles.badge} ${styles[m.badgeClass]}`}>{m.badge}</span>
                </div>
                <div className={styles['progress-section']}>
                  <div className={styles['progress-labels']}>
                    <span>Progress</span>
                    <span>{m.progress}%</span>
                  </div>
                  <div className={styles['progress-bar-bg']}>
                    <div className={`${styles['progress-fill']} ${styles[m.color]}`} style={{ width: `${m.progress}%` }}></div>
                  </div>
                </div>
                <Link href={m.link} style={{textDecoration: 'none'}}>
                  <button className={styles['btn-continue']}>Lanjutkan</button>
                </Link>
              </div>
            ))}
            {filteredMateri.length === 0 && (
              <p style={{ color: '#6b7280', textAlign: 'center', padding: '2rem' }}>
                Tidak ada materi yang cocok dengan pencarian Anda.
              </p>
            )}
          </div>

          <div className={styles['cards-right']}>
            <div className={`${styles['card-highlight']} ${styles['orange-bg']}`}>
              <h4>Program JLPT</h4>
              <p>Target N3 🚀</p>
            </div>
            
            <div className={`${styles['card-highlight']} ${styles['white-bg']}`}>
              <h4 className={styles['text-black']}>Total Progress</h4>
              <p className={styles['text-gray']}>70%</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}