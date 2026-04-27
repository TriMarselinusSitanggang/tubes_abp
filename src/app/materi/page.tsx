'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Materi.module.css';
import Sidebar from '@/components/Sidebar';

const materiCategories = [
  {
    id: 1,
    icon: '📄',
    title: 'Materi PDF',
    description: 'Pelajari bahasa Jepang melalui modul teks dan dokumen PDF yang terstruktur. Cocok untuk belajar mandiri dengan materi yang bisa diunduh.',
    topics: ['Hiragana & Katakana', 'Tata Bahasa N5', 'Kanji Dasar', 'Kosakata Harian'],
    totalMateri: 24,
    color: 'orange',
    gradient: 'gradientOrange',
    href: '/materi/pdf',
  },
  {
    id: 2,
    icon: '🎙️',
    title: 'Materi Percakapan Lisan',
    description: 'Latih kemampuan berbicara dan mendengar bahasa Jepang melalui dialog percakapan sehari-hari dan situasi nyata.',
    topics: ['Salam & Perkenalan', 'Percakapan di Toko', 'Dialog Kantor', 'Ungkapan Sopan'],
    totalMateri: 18,
    color: 'blue',
    gradient: 'gradientBlue',
    href: '/materi/percakapan',
  },
  {
    id: 3,
    icon: '💼',
    title: 'Materi Wawancara',
    description: 'Persiapkan diri untuk wawancara kerja di Jepang. Pelajari etika, pertanyaan umum, dan cara menjawab dengan percaya diri.',
    topics: ['Perkenalan Diri (自己紹介)', 'Pertanyaan Umum Interview', 'Etika & Budaya Kerja', 'Simulasi Wawancara'],
    totalMateri: 12,
    color: 'green',
    gradient: 'gradientGreen',
    href: '/materi/wawancara',
  },
];

export default function MateriPage() {
  const [search, setSearch] = useState('');
  const q = search.toLowerCase();

  const filtered = materiCategories.filter(m =>
    m.title.toLowerCase().includes(q) ||
    m.description.toLowerCase().includes(q) ||
    m.topics.some(t => t.toLowerCase().includes(q))
  );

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
          <div className={styles['hero-content']}>
            <h3>Pilih Jenis Materi</h3>
            <p>Akses berbagai jenis materi belajar bahasa Jepang &amp; persiapan kerja sesuai kebutuhanmu</p>
          </div>
          <div className={styles['hero-stats']}>
            <div className={styles['hero-stat']}>
              <span className={styles['hero-stat-value']}>54</span>
              <span className={styles['hero-stat-label']}>Total Materi</span>
            </div>
            <div className={styles['hero-stat']}>
              <span className={styles['hero-stat-value']}>3</span>
              <span className={styles['hero-stat-label']}>Kategori</span>
            </div>
          </div>
        </div>

        <div className={styles['category-grid']}>
          {filtered.map((m) => (
            <Link key={m.id} href={m.href} style={{ textDecoration: 'none' }}>
              <div className={styles['category-card']}>
                {/* Card header with gradient */}
                <div className={`${styles['card-top']} ${styles[m.gradient]}`}>
                  <span className={styles['card-icon']}>{m.icon}</span>
                  <h3 className={styles['card-title']}>{m.title}</h3>
                  <span className={styles['card-count']}>{m.totalMateri} Materi</span>
                </div>

                {/* Card body */}
                <div className={styles['card-body']}>
                  <p className={styles['card-desc']}>{m.description}</p>

                  <div className={styles['topics-section']}>
                    <span className={styles['topics-label']}>Topik Materi:</span>
                    <ul className={styles['topics-list']}>
                      {m.topics.map((topic) => (
                        <li key={topic} className={`${styles['topic-item']} ${styles[m.color]}`}>
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`${styles['btn-explore']} ${styles[`btn-${m.color}`]}`}>
                    Mulai Belajar →
                  </div>
                </div>
              </div>
            </Link>
          ))}

          {filtered.length === 0 && (
            <p style={{ color: '#6b7280', textAlign: 'center', padding: '3rem', gridColumn: '1 / -1' }}>
              Tidak ada materi yang cocok dengan pencarian Anda.
            </p>
          )}
        </div>
      </main>
    </div>
  );
}