'use client';

import Link from 'next/link';
import styles from '../MateriDetail.module.css';
import Sidebar from '@/components/Sidebar';

const materiList = [
  { id: 1, title: 'Pengenalan Hiragana', sub: 'Pelajari 46 karakter Hiragana dasar dan cara penulisannya.', duration: '30 menit' },
  { id: 2, title: 'Pengenalan Katakana', sub: 'Kuasai 46 karakter Katakana untuk kata serapan asing.', duration: '30 menit' },
  { id: 3, title: 'Tata Bahasa Dasar N5', sub: 'Struktur kalimat, partikel は・が・を・に・で, dan pola kalimat dasar.', duration: '45 menit' },
  { id: 4, title: 'Kanji Dasar Level 1', sub: '50 Kanji pertama yang wajib dikuasai untuk JLPT N5.', duration: '40 menit' },
  { id: 5, title: 'Kosakata Sehari-hari', sub: 'Kumpulan kata yang sering digunakan dalam kehidupan sehari-hari.', duration: '25 menit' },
  { id: 6, title: 'Angka dan Hitungan', sub: 'Sistem angka Jepang, tanggal, waktu, dan satuan.', duration: '35 menit' },
  { id: 7, title: 'Kata Kerja Dasar', sub: 'Konjugasi kata kerja bentuk ます, て, dan ない.', duration: '50 menit' },
  { id: 8, title: 'Latihan Soal JLPT N5', sub: 'Kumpulan soal latihan untuk persiapan ujian JLPT N5.', duration: '60 menit' },
];

export default function MateriPdfPage() {
  return (
    <div className={styles.container}>
      <Sidebar />

      <main className={styles['main-content']}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/materi">Materi Belajar</Link>
          <span>/</span>
          <span className={styles.breadcrumbCurrent}>Materi PDF</span>
        </div>

        {/* Hero Header */}
        <div className={`${styles.heroHeader} ${styles.heroOrange}`}>
          <div className={styles.heroTop}>
            <div className={styles.heroInfo}>
              <span className={styles.heroIcon}>📄</span>
              <h1 className={styles.heroTitle}>Materi PDF</h1>
              <p className={styles.heroDesc}>
                Pelajari bahasa Jepang melalui modul teks dan dokumen PDF yang terstruktur. 
                Baca, pelajari, dan unduh materi kapan saja.
              </p>
            </div>
            <div className={styles.heroStatsRow}>
              <div className={styles.heroStatBox}>
                <span className={styles.heroStatNum}>24</span>
                <span className={styles.heroStatLabel}>Materi</span>
              </div>
              <div className={styles.heroStatBox}>
                <span className={styles.heroStatNum}>6</span>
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
                <div className={`${styles.materiNumber} ${styles.numOrange}`}>{item.id}</div>
                <div className={styles.materiContent}>
                  <h3 className={styles.materiTitle}>{item.title}</h3>
                  <p className={styles.materiSub}>{item.sub}</p>
                </div>
                <div className={styles.materiMeta}>
                  <span className={styles.materiDuration}>⏱ {item.duration}</span>
                  <button className={`${styles.materiBtn} ${styles.btnOrange}`}>Buka PDF</button>
                </div>
              </div>
            ))}
          </div>

          {/* Side Panel */}
          <div className={styles.sidePanel}>
            <div className={styles.infoCard}>
              <h4 className={styles.infoCardTitle}>Progress Belajar</h4>
              <div className={styles.progressItem}>
                <span className={styles.progressLabel}>Hiragana & Katakana</span>
                <span className={`${styles.progressValue} ${styles.progressValueOrange}`}>75%</span>
              </div>
              <div className={styles.progressBar}>
                <div className={`${styles.progressFill} ${styles.fillOrange}`} style={{ width: '75%' }}></div>
              </div>
              <div className={styles.progressItem}>
                <span className={styles.progressLabel}>Tata Bahasa</span>
                <span className={`${styles.progressValue} ${styles.progressValueOrange}`}>45%</span>
              </div>
              <div className={styles.progressBar}>
                <div className={`${styles.progressFill} ${styles.fillOrange}`} style={{ width: '45%' }}></div>
              </div>
              <div className={styles.progressItem}>
                <span className={styles.progressLabel}>Kanji</span>
                <span className={`${styles.progressValue} ${styles.progressValueOrange}`}>30%</span>
              </div>
              <div className={styles.progressBar}>
                <div className={`${styles.progressFill} ${styles.fillOrange}`} style={{ width: '30%' }}></div>
              </div>
            </div>

            <div className={styles.infoCard}>
              <h4 className={styles.infoCardTitle}>💡 Tips Belajar</h4>
              <ul className={styles.tipsList}>
                <li>📖 Baca setiap materi minimal 2x untuk pemahaman yang lebih baik</li>
                <li>✍️ Latih menulis karakter Hiragana & Katakana setiap hari</li>
                <li>📝 Buat catatan ringkas dari setiap modul PDF</li>
                <li>🔄 Review materi sebelumnya secara berkala</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
