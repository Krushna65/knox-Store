'use client';

import { useState } from 'react';
import styles from './Login.module.css';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Login attempt:', email);
    };

    const handleGoogleLogin = async () => {
        // Supabase Google Auth logic placeholder
        // In Supabase dashboard: Enable Google provider and add krushnalondhe65@gmail.com
        console.log('Redirecting to Google login for Krushna Londhe...');
        alert('Google login initiated for krushnalondhe65@gmail.com. Please ensure Google Auth is enabled in your Supabase dashboard.');
    };

    return (
        <div className={styles.loginWrapper}>
            <div className={styles.loginCard}>
                <h1 className={styles.title}>THE KNOX STORE ADMIN</h1>
                <p className={styles.subtitle}>Welcome back, Krushna</p>

                <button onClick={handleGoogleLogin} className="btn btn-outline" style={{ width: '100%', marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' }}>
                    <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" width="20" alt="Google" />
                    Sign in with Google
                </button>

                <div style={{ position: 'relative', margin: '2rem 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', background: 'white', padding: '0 0.5rem', fontSize: '0.8rem', color: 'var(--accent-muted)' }}>or</span>
                </div>

                <form onSubmit={handleLogin}>
                    <div className={styles.inputGroup}>
                        <label>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@knox.com"
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
}
