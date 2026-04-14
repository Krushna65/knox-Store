'use client';

import styles from './ProductCard.module.css';
import { useBag } from '@/context/BagContext';

interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    image_url: string;
}

export default function ProductCard({ id, name, price, image_url }: ProductCardProps) {
    const { addToBag } = useBag();

    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                <img src={image_url || 'https://via.placeholder.com/400x500'} alt={name} className={styles.image} />
            </div>
            <div className={styles.info}>
                <h3 className={styles.name}>{name}</h3>
                <p className={styles.price}>₹{price.toLocaleString('en-IN')}</p>
                <button
                    className={styles.btn}
                    onClick={() => addToBag({ id, name, price, image_url })}
                >
                    Add to Bag
                </button>
            </div>
        </div>
    );
}
