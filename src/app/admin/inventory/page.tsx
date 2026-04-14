'use client';

import { useState } from 'react';
import styles from './Inventory.module.css';

const MOCK_INVENTORY = [
    { id: '1', name: 'Premium White T-Shirt', price: 45, stock: 120, category: 'Tops' },
    { id: '2', name: 'Oversized Black Hoodie', price: 95, stock: 45, category: 'Outerwear' },
    { id: '3', name: 'Slim Fit Beige Chinos', price: 75, stock: 68, category: 'Bottoms' },
];

export default function InventoryPage() {
    return (
        <div>
            <header className={styles.header}>
                <div>
                    <h1 className={styles.title}>Inventory Management</h1>
                    <p className={styles.subtitle}>Control your product catalog and stock levels</p>
                </div>
                <button className="btn btn-primary">+ Add Product</button>
            </header>

            <div className={styles.tableCard}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_INVENTORY.map((item) => (
                            <tr key={item.id}>
                                <td className={styles.productName}>{item.name}</td>
                                <td>{item.category}</td>
                                <td>${item.price.toFixed(2)}</td>
                                <td className={item.stock < 50 ? styles.lowStock : ''}>{item.stock}</td>
                                <td>
                                    <div className={styles.actions}>
                                        <button className={styles.editBtn}>Edit</button>
                                        <button className={styles.deleteBtn}>Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
