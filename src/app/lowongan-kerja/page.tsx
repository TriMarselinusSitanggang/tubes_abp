'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './LowonganKerja.module.css';
import Sidebar from '@/components/Sidebar';

const jobs = [
  {
    title: 'Teknisi Produksi Jepang',
    company: 'PT. Sakura Industrial',
    type: 'Full Time',
    location: 'Jepang',
    deadline: '31 Mei 2026',
    badge: 'Baru',
    category: 'Teknisi',
  },
  {
    title: 'Operator Mesin CNC',
    company: 'Nihon Tech',
    type: 'Contract',
    location: 'Jepang',
    deadline: '10 Juni 2026',
    badge: 'Urgent',
    category: 'Teknisi',
  },
  {
    title: 'Customer Service Jepang',
    company: 'Hanami Group',
    type: 'Part Time',
    location: 'Jepang',
    deadline: '15 Juni 2026',
    badge: 'Rekomendasi',
    category: 'Admin',
  },
];

const filterOptions = ['Semua', 'Teknisi', 'Admin', 'Full Time'];

export default function LowonganKerjaPage() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('Semua');
  const q = search.toLowerCase();

  const filteredJobs = jobs.filter(job => {
    const matchSearch =
      job.title.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q) ||
      job.type.toLowerCase().includes(q) ||
      job.location.toLowerCase().includes(q);
    const matchFilter =
      activeFilter === 'Semua' ||
      job.category === activeFilter ||
      job.type === activeFilter;
    return matchSearch && matchFilter;
  });

  return (
    <div className={styles.pageWrapper}>
      <Sidebar />

      <main className={styles.mainContent}>
        <header className={styles.pageHeader}>
          <div>
            <p className={styles.sectionLabel}>Lowongan Kerja</p>
            <h1>Temukan peluang kerja di Jepang</h1>
          </div>
          <div className={styles.searchBox}>
            <input
              type="search"
              placeholder="Cari lowongan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        <div className={styles.filterPanel}>
          {filterOptions.map((filter) => (
            <button
              key={filter}
              className={filter === activeFilter ? `${styles.filterBtn} ${styles.activeFilter}` : styles.filterBtn}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <section className={styles.cardsSection}>
          <div className={styles.statisticsCard}>
            <p className={styles.cardLabel}>Lowongan Premium</p>
            <h2>10+ peluang kerja terbaru</h2>
            <p>Segera ajukan CV dan persiapkan dokumenmu.</p>
            <Link href="#" className={styles.detailButton}>Lihat Detail</Link>
          </div>

          <div className={styles.infoCard}>
            <p className={styles.cardLabel}>Tips Lolos</p>
            <ul className={styles.tipList}>
              <li>Perbarui CV &amp; surat lamaran</li>
              <li>Persiapkan bahasa Jepang dasar</li>
              <li>Kenali budaya kerja Jepang</li>
            </ul>
          </div>
        </section>

        <section className={styles.jobListSection}>
          {filteredJobs.map((job) => (
            <article key={job.title} className={styles.jobCard}>
              <div className={styles.jobHeader}>
                <div>
                  <p className={styles.jobTitle}>{job.title}</p>
                  <p className={styles.company}>{job.company} · {job.type}</p>
                </div>
                <span className={styles.badge}>{job.badge}</span>
              </div>
              <div className={styles.jobBody}>
                <p>{job.location}</p>
                <p>Batas lamaran: {job.deadline}</p>
              </div>
              <div className={styles.jobActions}>
                <button className={styles.applyButton}>Lihat Detail</button>
                <button className={styles.saveButton}>Simpan</button>
              </div>
            </article>
          ))}
          {filteredJobs.length === 0 && (
            <p style={{ color: '#6b7280', textAlign: 'center', padding: '2rem', background: 'white', borderRadius: '20px' }}>
              Tidak ada lowongan yang cocok dengan pencarian Anda.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
