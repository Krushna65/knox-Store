'use client';

import Link from 'next/link';
import styles from './Navbar.module.css';
import { useBag } from '@/context/BagContext';

export default function Navbar() {
    const { totalItems, setIsBagOpen } = useBag();

    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    THE KNOX STORE
                </Link>
                <div className={styles.links}>
                    <Link href="/shop" className={styles.link}>Shop</Link>
                    <Link href="/collections" className={styles.link}>Collections</Link>
                    <Link href="/about" className={styles.link}>About</Link>
                </div>
                <div className={styles.actions}>
                    <button className={styles.iconBtn} onClick={() => setIsBagOpen(true)}>
                        <div className={styles.bagWrapper}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 19L6 7L18 7L18 19C18 20.1046 17.1046 21 16 21L8 21C6.89543 21 6 20.1046 6 19Z" /><path d="M9 7V5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5V7" /></svg>
                            {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
                        </div>
                    </button>
                    <Link href="/admin" className={styles.adminLink}>Admin</Link>
                </div>
            </div>
        </nav>
    );
}
