'use client';

import Link from 'next/link';
import styles from '../MateriDetail.module.css';
import Sidebar from '@/components/Sidebar';

const materiList = [
  { id: 1, title: 'Salam dan Perkenalan (挨拶)', sub: 'Latihan mengucapkan salam dan memperkenalkan diri dalam bahasa Jepang.', duration: '20 menit' },
  { id: 2, title: 'Percakapan di Restoran', sub: 'Memesan makanan, bertanya menu, dan membayar di restoran Jepang.', duration: '25 menit' },
  { id: 3, title: 'Percakapan di Toko', sub: 'Bertanya harga, ukuran, warna, dan berbelanja dalam bahasa Jepang.', duration: '25 menit' },
  { id: 4, title: 'Bertanya Arah & Transportasi', sub: 'Bertanya jalan, naik kereta, dan menggunakan transportasi umum.', duration: '30 menit' },
  { id: 5, title: 'Dialog di Kantor', sub: 'Percakapan formal di lingkungan kerja, rapat, dan kolega.', duration: '35 menit' },
  { id: 6, title: 'Ungkapan Sopan (敬語)', sub: 'Penggunaan bahasa sopan dalam situasi formal dan bisnis.', duration: '40 menit' },
  { id: 7, title: 'Percakapan Telepon', sub: 'Etika berbicara di telepon dan ungkapan umum percakapan telepon.', duration: '25 menit' },
  { id: 8, title: 'Situasi Darurat', sub: 'Ungkapan penting saat membutuhkan bantuan atau dalam keadaan darurat.', duration: '20 menit' },
];

export default function MateriPercakapanPage() {
  return (
    <div className={styles.container}>
      <Sidebar />

      <main className={styles['main-content']}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/materi">Materi Belajar</Link>
          <span>/</span>
          <span className={styles.breadcrumbCurrent}>Materi Percakapan Lisan</span>
        </div>

        {/* Hero Header */}
        <div className={`${styles.heroHeader} ${styles.heroBlue}`}>
          <div className={styles.heroTop}>
            <div className={styles.heroInfo}>
              <span className={styles.heroIcon}>🎙️</span>
              <h1 className={styles.heroTitle}>Materi Percakapan Lisan</h1>
              <p className={styles.heroDesc}>
                Latih kemampuan berbicara dan mendengar bahasa Jepang melalui 
                dialog percakapan sehari-hari dan situasi nyata.
              </p>
            </div>
            <div className={styles.heroStatsRow}>
              <div className={styles.heroStatBox}>
                <span className={styles.heroStatNum}>18</span>
                <span className={styles.heroStatLabel}>Dialog</span>
              </div>
              <div className={styles.heroStatBox}>
                <span className={styles.heroStatNum}>8</span>
                <span className={styles.heroStatLabel}>Jam</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className={styles.contentGrid}>
          <div className={styles.materiList}>
            {materiList.map((item) => (
              <div key={item.id} className={styles.materiCard}>
                <div className={`${styles.materiNumber} ${styles.numBlue}`}>{item.id}</div>
                <div className={styles.materiContent}>
                  <h3 className={styles.materiTitle}>{item.title}</h3>
                  <p className={styles.materiSub}>{item.sub}</p>
                </div>
                <div className={styles.materiMeta}>
                  <span className={styles.materiDuration}>🎧 {item.duration}</span>
                  <button className={`${styles.materiBtn} ${styles.btnBlue}`}>Mulai</button>
                </div>
              </div>
            ))}
          </div>

          {/* Side Panel */}
          <div className={styles.sidePanel}>
            <div className={styles.infoCard}>
              <h4 className={styles.infoCardTitle}>Progress Percakapan</h4>
              <div className={styles.progressItem}>
                <span className={styles.progressLabel}>Salam & Perkenalan</span>
                <span className={`${styles.progressValue} ${styles.progressValueBlue}`}>80%</span>
              </div>
              <div className={styles.progressBar}>
                <div className={`${styles.progressFill} ${styles.fillBlue}`} style={{ width: '80%' }}></div>
              </div>
              <div className={styles.progressItem}>
                <span className={styles.progressLabel}>Percakapan Sehari-hari</span>
                <span className={`${styles.progressValue} ${styles.progressValueBlue}`}>55%</span>
              </div>
              <div className={styles.progressBar}>
                <div className={`${styles.progressFill} ${styles.fillBlue}`} style={{ width: '55%' }}></div>
              </div>
              <div className={styles.progressItem}>
                <span className={styles.progressLabel}>Bahasa Formal</span>
                <span className={`${styles.progressValue} ${styles.progressValueBlue}`}>25%</span>
              </div>
              <div className={styles.progressBar}>
                <div className={`${styles.progressFill} ${styles.fillBlue}`} style={{ width: '25%' }}></div>
              </div>
            </div>

            <div className={styles.infoCard}>
              <h4 className={styles.infoCardTitle}>💡 Tips Percakapan</h4>
              <ul className={styles.tipsList}>
                <li>🗣️ Ulangi dialog sebanyak mungkin dengan suara keras</li>
                <li>🎧 Dengarkan audio percakapan sebelum tidur</li>
                <li>👥 Praktikkan dengan teman belajar atau conversation partner</li>
                <li>📱 Rekam suaramu dan bandingkan dengan native speaker</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
