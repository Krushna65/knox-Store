'use client';

import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.heroContainer}`}>
                <span className={styles.subheading}>New Collection 2026</span>
                <h1 className={styles.title}>Define Your Style.<br />Elevate with THE KNOX STORE.</h1>
                <p className={styles.description}>
                    Experience premium quality fabrics and minimalist designs tailored for the modern individual.
                </p>
                <div className={styles.cta}>
                    <button className="btn btn-primary">Shop Now</button>
                    <button className="btn btn-outline">Explore More</button>
                </div>
            </div>
        </section>
    );
}
