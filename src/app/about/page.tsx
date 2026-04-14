'use client';

import styles from './About.module.css';

export default function AboutPage() {
    return (
        <div className="container section">
            <div className={styles.aboutGrid}>
                <div className={styles.content}>
                    <h1 className={styles.title}>About THE KNOX STORE</h1>
                    <p className={styles.subtitle}>Founded by Krushna Londhe</p>

                    <div className={styles.story}>
                        <h3>Our Story</h3>
                        <p>
                            THE KNOX STORE was born out of a passion for minimalist aesthetics and premium quality.
                            We believe that clothing should be an extension of one's personality—simple,
                            sophisticated, and built to last.
                        </p>
                        <p>
                            Every piece in our collection is meticulously curated to meet the highest
                            standards of comfort and style. Based in India, we take pride in blending
                            modern global fashion trends with impeccable craftsmanship.
                        </p>
                    </div>

                    <div className={styles.contact}>
                        <h3>Get in Touch</h3>
                        <p>Email: <a href="mailto:krushnalondhe65@gmail.com">krushnalondhe65@gmail.com</a></p>
                    </div>
                </div>
                <div className={styles.imagePlaceholder}>
                    {/* Brand/Owner Image could go here */}
                </div>
            </div>
        </div>
    );
}
