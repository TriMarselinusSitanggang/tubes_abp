'use client';

import { useState } from 'react';
import styles from '../AdminPages.module.css';
import formStyles from './KelolaMateri.module.css';
import UserNameDisplay from '@/components/UserNameDisplay';

type Materi = {
  id: number;
  title: string;
  category: string;
  description: string;
  level: string;
  status: 'Aktif' | 'Draft';
  createdAt: string;
};

const initialMateri: Materi[] = [
  { id: 1, title: 'Bahasa Jepang Dasar - Hiragana', category: 'Bahasa Jepang', description: 'Pengenalan huruf Hiragana dan cara penulisan dasar.', level: 'N5', status: 'Aktif', createdAt: '01 Apr 2026' },
  { id: 2, title: 'Percakapan Sehari-hari Vol.1', category: 'Percakapan', description: 'Latihan dialog salam, perkenalan diri, dan bertanya arah.', level: 'N5', status: 'Aktif', createdAt: '05 Apr 2026' },
  { id: 3, title: 'Katakana untuk Pemula', category: 'Bahasa Jepang', description: 'Pengenalan huruf Katakana beserta contoh kata serapan.', level: 'N5', status: 'Draft', createdAt: '10 Apr 2026' },
  { id: 4, title: 'Budaya Kerja Jepang', category: 'Skill Kerja', description: 'Memahami etika, keigo, dan tatanan kerja di perusahaan Jepang.', level: 'N4', status: 'Aktif', createdAt: '12 Apr 2026' },
  { id: 5, title: 'Kanji Dasar - 50 Huruf Pertama', category: 'Bahasa Jepang', description: 'Mempelajari 50 kanji paling umum digunakan dalam kehidupan sehari-hari.', level: 'N4', status: 'Draft', createdAt: '15 Apr 2026' },
];

const categories = ['Bahasa Jepang', 'Percakapan', 'Skill Kerja', 'Kebudayaan'];
const levels = ['N5', 'N4', 'N3', 'N2', 'N1'];

const emptyForm: Omit<Materi, 'id' | 'createdAt'> = {
  title: '',
  category: 'Bahasa Jepang',
  description: '',
  level: 'N5',
  status: 'Draft',
};

export default function KelolaMateriPage() {
  const [materiList, setMateriList] = useState<Materi[]>(initialMateri);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('Semua');
  const [filterStatus, setFilterStatus] = useState('Semua');

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  // Delete confirm
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

  const q = search.toLowerCase();

  const filteredMateri = materiList.filter(m => {
    const matchSearch =
      m.title.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q) ||
      m.level.toLowerCase().includes(q);
    const matchCategory = filterCategory === 'Semua' || m.category === filterCategory;
    const matchStatus = filterStatus === 'Semua' || m.status === filterStatus;
    return matchSearch && matchCategory && matchStatus;
  });

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (materi: Materi) => {
    setEditingId(materi.id);
    setForm({
      title: materi.title,
      category: materi.category,
      description: materi.description,
      level: materi.level,
      status: materi.status,
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.title.trim()) return alert('Judul materi wajib diisi!');
    if (!form.description.trim()) return alert('Deskripsi wajib diisi!');

    if (editingId !== null) {
      setMateriList(prev =>
        prev.map(m =>
          m.id === editingId
            ? { ...m, ...form }
            : m
        )
      );
    } else {
      const newId = Math.max(...materiList.map(m => m.id), 0) + 1;
      const today = new Date();
      const dateStr = `${String(today.getDate()).padStart(2, '0')} ${['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'][today.getMonth()]} ${today.getFullYear()}`;
      setMateriList(prev => [
        ...prev,
        { id: newId, ...form, createdAt: dateStr } as Materi,
      ]);
    }
    setShowModal(false);
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleDelete = (id: number) => {
    setMateriList(prev => prev.filter(m => m.id !== id));
    setDeleteConfirmId(null);
  };

  const toggleStatus = (id: number) => {
    setMateriList(prev =>
      prev.map(m =>
        m.id === id
          ? { ...m, status: m.status === 'Aktif' ? 'Draft' : 'Aktif' }
          : m
      )
    );
  };

  return (
    <>
      <header className={styles.topNav}>
        <div className={styles.searchContainer}>
          <input
            type="text"
            placeholder="Cari materi..."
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
          <h1>Kelola Materi 📚</h1>
          <p>MANAJEMEN MATERI</p>
        </div>
        <button className={styles.actionButton} onClick={openCreate}>
          + Tambah Materi
        </button>
      </div>

      <div className={styles.widgetRow}>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Total Materi</span>
          <span className={styles.statValue}>{materiList.length}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Materi Aktif</span>
          <span className={styles.statValue}>{materiList.filter(m => m.status === 'Aktif').length}</span>
          <span className={styles.statTrend}>Published</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Draft</span>
          <span className={styles.statValue}>{materiList.filter(m => m.status === 'Draft').length}</span>
          <span className={styles.statTrend}>Menunggu</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Kategori</span>
          <span className={styles.statValue}>{new Set(materiList.map(m => m.category)).size}</span>
        </div>
      </div>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2 className={styles.panelTitle}>Daftar Materi</h2>
          <div className={styles.filterRow}>
            <select
              className={styles.filterSelect}
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option>Semua</option>
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
            <select
              className={styles.filterSelect}
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option>Semua</option>
              <option>Aktif</option>
              <option>Draft</option>
            </select>
          </div>
        </div>

        <table className={styles.dataTable}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Judul Materi</th>
              <th>Kategori</th>
              <th>Level</th>
              <th>Status</th>
              <th>Dibuat</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredMateri.map((m) => (
              <tr key={m.id}>
                <td>#{m.id}</td>
                <td>
                  <strong>{m.title}</strong>
                  <br />
                  <span className={styles.subText}>{m.description.slice(0, 50)}...</span>
                </td>
                <td>
                  <span className={formStyles.categoryBadge}>{m.category}</span>
                </td>
                <td>
                  <span className={formStyles.levelBadge}>{m.level}</span>
                </td>
                <td>
                  <span
                    className={m.status === 'Aktif' ? styles.badgeSuccess : styles.badgeWarning}
                    style={{ cursor: 'pointer' }}
                    onClick={() => toggleStatus(m.id)}
                    title="Klik untuk toggle status"
                  >
                    {m.status}
                  </span>
                </td>
                <td>{m.createdAt}</td>
                <td>
                  <div className={styles.actionRow}>
                    <button className={styles.detailBtn} onClick={() => openEdit(m)}>Edit</button>
                    {deleteConfirmId === m.id ? (
                      <>
                        <button className={styles.approveBtn} onClick={() => handleDelete(m.id)}>Ya</button>
                        <button className={styles.rejectBtn} onClick={() => setDeleteConfirmId(null)}>Batal</button>
                      </>
                    ) : (
                      <button className={styles.rejectBtn} onClick={() => setDeleteConfirmId(m.id)}>Hapus</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {filteredMateri.length === 0 && (
              <tr>
                <td colSpan={7} className={styles.emptyState}>
                  Tidak ada materi yang cocok dengan pencarian.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className={styles.tableFooter}>
          <span className={styles.footerText}>Menampilkan {filteredMateri.length} dari {materiList.length} materi</span>
        </div>
      </div>

      {showModal && (
        <div className={formStyles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={formStyles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={formStyles.modalHeader}>
              <h2>{editingId !== null ? 'Edit Materi' : 'Tambah Materi Baru'}</h2>
              <button className={formStyles.closeBtn} onClick={() => setShowModal(false)}>✕</button>
            </div>

            <div className={formStyles.formBody}>
              <div className={formStyles.fieldGroup}>
                <label>Judul Materi *</label>
                <input
                  type="text"
                  placeholder="Contoh: Bahasa Jepang Dasar - Hiragana"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>

              <div className={formStyles.fieldRow2}>
                <div className={formStyles.fieldGroup}>
                  <label>Kategori</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className={formStyles.fieldGroup}>
                  <label>Level</label>
                  <select
                    value={form.level}
                    onChange={(e) => setForm({ ...form, level: e.target.value })}
                  >
                    {levels.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
              </div>

              <div className={formStyles.fieldGroup}>
                <label>Deskripsi *</label>
                <textarea
                  placeholder="Deskripsi singkat tentang isi materi..."
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <div className={formStyles.fieldGroup}>
                <label>Status</label>
                <div className={formStyles.statusToggle}>
                  <button
                    type="button"
                    className={`${formStyles.toggleBtn} ${form.status === 'Draft' ? formStyles.activeToggle : ''}`}
                    onClick={() => setForm({ ...form, status: 'Draft' })}
                  >
                    Draft
                  </button>
                  <button
                    type="button"
                    className={`${formStyles.toggleBtn} ${form.status === 'Aktif' ? formStyles.activeToggleGreen : ''}`}
                    onClick={() => setForm({ ...form, status: 'Aktif' })}
                  >
                    Aktif (Publish)
                  </button>
                </div>
              </div>
            </div>

            <div className={formStyles.modalFooter}>
              <button className={formStyles.cancelBtn} onClick={() => setShowModal(false)}>Batal</button>
              <button className={formStyles.saveBtn} onClick={handleSave}>
                {editingId !== null ? 'Simpan Perubahan' : 'Tambah Materi'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
