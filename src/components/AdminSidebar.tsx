'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import styles from './AdminSidebar.module.css';
import LogoutButton from './LogoutButton';
import UserNameDisplay from './UserNameDisplay';

export default function AdminSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: '📊' },
    { name: 'Data Peserta', href: '/admin/data-peserta', icon: '👥' },
    { name: 'Kelola Materi', href: '/admin/kelola-materi', icon: '📚' },
    { name: 'Pengaturan', href: '/admin/pengaturan', icon: '⚙️' },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoWrapper}>
        <Link href="/" className={styles.logo} style={{ textDecoration: 'none' }}>
          <div className={styles.logoImageBox}>
            <Image 
              src="/Gambar_logo.png"
              alt="Logo LPK Mugiwara"
              width={36}
              height={36}
              priority
              style={{ objectFit: 'contain' }}
            />
          </div>
          <span className={styles.logoText}>
            <span className={styles.logoTextBlue}>LPK</span> <span className={styles.logoHighlight}>MUGIWARA</span>
          </span>
        </Link>
        <span className={styles.adminBadge}>ADMIN</span>
      </div>

      <nav className={styles.menuList}>
        {menuItems.map((item) => {
          const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/');
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`${styles.menuItem} ${isActive ? styles.active : ''}`}
            >
              <span className={styles.menuIcon}>{item.icon}</span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className={styles.footerProfile}>
        <div className={styles.avatar}></div>
        <div>
          <UserNameDisplay className={styles.userName} fallback="Admin" />
          <span className={styles.userRole}>Administrator</span>
        </div>
      </div>

      <div className={styles.logoutWrapper}>
        <LogoutButton />
      </div>
    </aside>
  );
}
