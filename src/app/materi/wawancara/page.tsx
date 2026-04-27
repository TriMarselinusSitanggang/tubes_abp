'use client';

import Link from 'next/link';
import styles from '../MateriDetail.module.css';
import Sidebar from '@/components/Sidebar';

const materiList = [
  { id: 1, title: 'Perkenalan Diri (自己紹介)', sub: 'Cara memperkenalkan diri secara profesional dalam wawancara kerja Jepang.', duration: '30 menit' },
  { id: 2, title: 'Motivasi Bekerja di Jepang', sub: 'Menyusun jawaban tentang alasan ingin bekerja di Jepang dengan meyakinkan.', duration: '25 menit' },
  { id: 3, title: 'Kelebihan dan Kekurangan Diri', sub: 'Cara menjawab pertanyaan tentang strengths & weaknesses secara jujur namun strategis.', duration: '30 menit' },
  { id: 4, title: 'Pengalaman Kerja & Pendidikan', sub: 'Menjelaskan riwayat kerja dan pendidikan dengan struktur yang rapi.', duration: '35 menit' },
  { id: 5, title: 'Etika & Budaya Kerja Jepang', sub: 'Memahami konsep 報連相 (Hourensou), tepat waktu, dan budaya kerja tim.', duration: '40 menit' },
  { id: 6, title: 'Pertanyaan Umum Interview', sub: 'Kumpulan pertanyaan yang sering ditanyakan oleh perusahaan Jepang.', duration: '35 menit' },
  { id: 7, title: 'Bahasa Sopan untuk Interview', sub: 'Penggunaan 敬語 (keigo) yang tepat saat wawancara dengan atasan.', duration: '30 menit' },
  { id: 8, title: 'Simulasi Wawancara Lengkap', sub: 'Praktik wawancara dari awal hingga akhir dengan skenario realistis.', duration: '60 menit' },
];

export default function MateriWawancaraPage() {
  return (
    <div className={styles.container}>
      <Sidebar />

      <main className={styles['main-content']}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/materi">Materi Belajar</Link>
          <span>/</span>
          <span className={styles.breadcrumbCurrent}>Materi Wawancara</span>
        </div>

        {/* Hero Header */}
        <div className={`${styles.heroHeader} ${styles.heroGreen}`}>
          <div className={styles.heroTop}>
            <div className={styles.heroInfo}>
              <span className={styles.heroIcon}>💼</span>
              <h1 className={styles.heroTitle}>Materi Wawancara</h1>
              <p className={styles.heroDesc}>
                Persiapkan diri untuk wawancara kerja di Jepang. Pelajari etika, 
                pertanyaan umum, dan cara menjawab dengan percaya diri.
              </p>
            </div>
            <div className={styles.heroStatsRow}>
              <div className={styles.heroStatBox}>
                <span className={styles.heroStatNum}>12</span>
                <span className={styles.heroStatLabel}>Sesi</span>
              </div>
              <div className={styles.heroStatBox}>
                <span className={styles.heroStatNum}>5</span>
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
                <div className={`${styles.materiNumber} ${styles.numGreen}`}>{item.id}</div>
                <div className={styles.materiContent}>
                  <h3 className={styles.materiTitle}>{item.title}</h3>
                  <p className={styles.materiSub}>{item.sub}</p>
                </div>
                <div className={styles.materiMeta}>
                  <span className={styles.materiDuration}>⏱ {item.duration}</span>
                  <button className={`${styles.materiBtn} ${styles.btnGreen}`}>Mulai</button>
                </div>
              </div>
            ))}
          </div>

          {/* Side Panel */}
          <div className={styles.sidePanel}>
            <div className={styles.infoCard}>
              <h4 className={styles.infoCardTitle}>Progress Wawancara</h4>
              <div className={styles.progressItem}>
                <span className={styles.progressLabel}>Perkenalan Diri</span>
                <span className={`${styles.progressValue} ${styles.progressValueGreen}`}>90%</span>
              </div>
              <div className={styles.progressBar}>
                <div className={`${styles.progressFill} ${styles.fillGreen}`} style={{ width: '90%' }}></div>
              </div>
              <div className={styles.progressItem}>
                <span className={styles.progressLabel}>Etika Kerja</span>
                <span className={`${styles.progressValue} ${styles.progressValueGreen}`}>60%</span>
              </div>
              <div className={styles.progressBar}>
                <div className={`${styles.progressFill} ${styles.fillGreen}`} style={{ width: '60%' }}></div>
              </div>
              <div className={styles.progressItem}>
                <span className={styles.progressLabel}>Simulasi Interview</span>
                <span className={`${styles.progressValue} ${styles.progressValueGreen}`}>20%</span>
              </div>
              <div className={styles.progressBar}>
                <div className={`${styles.progressFill} ${styles.fillGreen}`} style={{ width: '20%' }}></div>
              </div>
            </div>

            <div className={styles.infoCard}>
              <h4 className={styles.infoCardTitle}>💡 Tips Wawancara</h4>
              <ul className={styles.tipsList}>
                <li>👔 Berpakaian rapi dan sopan (kemeja putih & jas)</li>
                <li>🎯 Latih jawaban untuk 自己紹介 hingga lancar</li>
                <li>⏰ Datang 10-15 menit lebih awal</li>
                <li>🙇 Tunjukkan sikap rendah hati dan antusiasme</li>
                <li>📋 Riset tentang perusahaan sebelum wawancara</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
