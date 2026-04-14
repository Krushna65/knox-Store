'use client';

import ProductCard from '@/components/ProductCard';
import styles from './Shop.module.css';

const MOCK_PRODUCTS = [
  { id: '1', name: 'Premium White T-Shirt', price: 1499, image_url: '/products/white-tshirt.png' },
  { id: '2', name: 'Oversized Black Hoodie', price: 3499, image_url: '/products/black-hoodie.png' },
  { id: '3', name: 'Slim Fit Beige Chinos', price: 2199, image_url: '/products/slim-chinos.png' },
  { id: '4', name: 'Premium Linen Shirt', price: 2899, image_url: '/products/linen-shirt.png' },
  { id: '5', name: 'Raw Indigo Denim', price: 3999, image_url: '/products/denim-jeans.png' },
  { id: '6', name: 'Premium Leather Biker', price: 8999, image_url: '/products/leather-jacket.png' },
];

export default function ShopPage() {
  return (
    <div className={`container section`}>
      <header className={styles.header}>
        <h1 className={styles.title}>Shop All</h1>
        <p className={styles.count}>{MOCK_PRODUCTS.length} products</p>
      </header>

      <div className={styles.grid}>
        {MOCK_PRODUCTS.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
}
