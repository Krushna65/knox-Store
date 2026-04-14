'use client';

import Link from 'next/link';
import styles from './AdminLayout.module.css';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className={styles.adminWrapper}>
            <aside className={styles.sidebar}>
                <div className={styles.sidebarHeader}>
                    <Link href="/" className={styles.logo}>THE KNOX STORE ADMIN</Link>
                </div>
                <nav className={styles.nav}>
                    <Link href="/admin/dashboard" className={styles.navLink}>Dashboard</Link>
                    <Link href="/admin/inventory" className={styles.navLink}>Inventory</Link>
                    <Link href="/admin/settings" className={styles.navLink}>Settings</Link>
                </nav>
                <div className={styles.sidebarFooter}>
                    <button className={styles.signOutBtn}>Sign Out</button>
                </div>
            </aside>
            <main className={styles.mainContent}>
                {children}
            </main>
        </div>
    );
}
