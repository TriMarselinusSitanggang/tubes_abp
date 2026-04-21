'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Dashboard.module.css';
import Sidebar from '@/components/Sidebar';
import UserNameDisplay from '@/components/UserNameDisplay';

const activeClasses = [
  { title: 'Bahasa Jepang Dasar', desc: 'Teruskan latihan huruf dan percakapan sehari-hari.' },
  { title: 'Percakapan Sehari-hari', desc: 'Fokus pada praktik dialog dan listening.' },
  { title: 'Skill/Karier Jepang', desc: 'Persiapan kerja dan budaya perusahaan Jepang.' },
];

const progressList = [
  { label: 'Bahasa Jepang', barClass: 'progressBarFill' },
  { label: 'Skill Kerja', barClass: 'progressBarFillBlue' },
  { label: 'Persiapan Ujian JLPT', barClass: 'progressBarFillGreen' },
];

const events = [
  { tag: 'Pelatihan', tagClass: 'timelineTag', date: 'Senin, 18 Apr', desc: 'Diskusi materi JLPT dan latihan tanya jawab.' },
  { tag: 'Webinar', tagClass: 'timelineTagSecondary', date: 'Rabu, 20 Apr', desc: 'Sesi persiapan interview kerja di Jepang.' },
];

export default function DashboardPage() {
  const [search, setSearch] = useState('');
  const q = search.toLowerCase();

  const filteredClasses = activeClasses.filter(c =>
    c.title.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q)
  );

  const filteredProgress = progressList.filter(p =>
    p.label.toLowerCase().includes(q)
  );

  const filteredEvents = events.filter(e =>
    e.tag.toLowerCase().includes(q) || e.date.toLowerCase().includes(q) || e.desc.toLowerCase().includes(q)
  );

  return (
    <div className={styles.dashboardContainer}>
      <Sidebar />

      <main className={styles.mainContent}>
        <header className={styles.topNav}>
          <div className={styles.searchContainer}>
            <input
              type="text"
              placeholder="Cari kursus atau materi..."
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
              <UserNameDisplay className={styles.userName} />
              <span className={styles.icon}>⌄</span>
            </div>
          </div>
        </header>

        <div className={styles.greetingWrapper}>
          <div className={styles.greetingText}>
            <h1 className={styles.greeting}>
              Selamat Datang, <UserNameDisplay fallback="Peserta" />! 👋
            </h1>
          </div>
          
          <section className={styles.cardsSection}>
            <div className={`${styles.cardStat} ${styles.cardOrange}`}> 
              <span className={styles.statBadge}>Level</span>
              <h3>Level Bahasa Jepang</h3>
              <p>N5</p>
              <span>2 level lagi menuju N3</span>
            </div>
            <div className={styles.cardStat}>
              <span className={styles.statBadgeSuccess}>Progress</span>
              <h3>Progress Belajar</h3>
              <p>78%</p>
              <div className={styles.progressBarBackgroundSmall}><div className={styles.progressBarFillSmall} style={{width: '78%'}}></div></div>
            </div>
            <div className={styles.cardStat}>
              <span className={styles.statBadgeInfo}>Aktif</span>
              <h3>Kursus Aktif</h3>
              <p>3 <span>Kursus</span></p>
              <span>12 jam total belajar minggu ini</span>
            </div>
            <div className={styles.cardStat}>
              <span className={styles.statBadgeWarning}>Mendatang</span>
              <h3>Jadwal Ujian</h3>
              <p>12 Apr 2026</p>
              <span>153 hari lagi</span>
            </div>
          </section>
        </div>

        <section className={styles.activeClassesSection}>
          <div className={styles.sectionHeader}>
            <h2>Kelas Aktif</h2>
            <span>{filteredClasses.length} kursus {search ? 'ditemukan' : 'sedang berlangsung'}</span>
          </div>
          <div className={styles.classesGrid}>
            {filteredClasses.map((cls) => (
              <article key={cls.title} className={styles.classCard}>
                <div className={styles.classTitle}>{cls.title}</div>
                <div className={styles.classMeta}>{cls.desc}</div>
                <span className={styles.classStatus}>Sedang Berlangsung</span>
              </article>
            ))}
            {filteredClasses.length === 0 && (
              <p style={{ color: '#6d6d7a', gridColumn: '1/-1', textAlign: 'center', padding: '2rem' }}>
                Tidak ada kelas yang cocok dengan &ldquo;{search}&rdquo;
              </p>
            )}
          </div>
        </section>

        <section className={styles.progressSection}>
          <div className={styles.progressCard}>
            <div className={styles.cardHeader}>
              <h3>Progress Belajar</h3>
              <span>Perkembangan minggu ini</span>
            </div>
            <div className={styles.progressList}>
              {filteredProgress.map((item) => (
                <div key={item.label} className={styles.progressItem}>
                  <span>{item.label}</span>
                  <div className={styles.progressBarBackground}>
                    <div className={styles[item.barClass]} />
                  </div>
                </div>
              ))}
              {filteredProgress.length === 0 && (
                <p style={{ color: '#6d6d7a', textAlign: 'center', padding: '1rem' }}>Tidak ditemukan</p>
              )}
            </div>
          </div>

          <div className={styles.eventCard}>
            <div className={styles.cardHeader}>
              <h3>Jadwal Kegiatan</h3>
              <span>April 2026</span>
            </div>
            <div className={styles.timeline}>
              {filteredEvents.map((evt) => (
                <div key={evt.date} className={styles.timelineRow}>
                  <span className={styles[evt.tagClass]}>{evt.tag}</span>
                  <div>
                    <strong>{evt.date}</strong>
                    <p>{evt.desc}</p>
                  </div>
                </div>
              ))}
              {filteredEvents.length === 0 && (
                <p style={{ color: '#6d6d7a', textAlign: 'center', padding: '1rem' }}>Tidak ditemukan</p>
              )}
            </div>
          </div>
        </section>

        <section className={styles.announcementSection}>
          <div className={styles.announcementCard}>
            <div>
              <p className={styles.announcementTitle}>Pengumuman Terbaru</p>
              <p>Pendaftaran Program Kerja Jepang Batch Baru Telah Dibuka! Segera daftar sebelum kuota penuh.</p>
            </div>
            <Link href="#" className={styles.detailButton}>Lihat Detail</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
