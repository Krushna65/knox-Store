'use client';

import React from 'react';
import { useBag } from '@/context/BagContext';
import styles from './BagDrawer.module.css';

export default function BagDrawer() {
    const { bag, isBagOpen, setIsBagOpen, subtotal, removeFromBag } = useBag();

    if (!isBagOpen) return null;

    return (
        <div className={styles.overlay} onClick={() => setIsBagOpen(false)}>
            <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
                <header className={styles.header}>
                    <h2>Your Bag</h2>
                    <button className={styles.closeBtn} onClick={() => setIsBagOpen(false)}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
                    </button>
                </header>

                <div className={styles.content}>
                    {bag.length === 0 ? (
                        <p className={styles.emptyMsg}>Your bag is empty.</p>
                    ) : (
                        <div className={styles.items}>
                            {bag.map((item) => (
                                <div key={item.id} className={styles.item}>
                                    <img src={item.image_url} alt={item.name} className={styles.itemImg} />
                                    <div className={styles.itemInfo}>
                                        <h4>{item.name}</h4>
                                        <p>Quantity: {item.quantity}</p>
                                        <p className={styles.itemPrice}>₹{item.price.toLocaleString('en-IN')}</p>
                                    </div>
                                    <button className={styles.removeBtn} onClick={() => removeFromBag(item.id)}>
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {bag.length > 0 && (
                    <footer className={styles.footer}>
                        <div className={styles.subtotalRow}>
                            <span>Subtotal</span>
                            <span>₹{subtotal.toLocaleString('en-IN')}</span>
                        </div>
                        <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                            Checkout
                        </button>
                    </footer>
                )}
            </div>
        </div>
    );
}
