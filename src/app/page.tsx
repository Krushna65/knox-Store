import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main>
      <Hero />
      <section className="section container">
        <h2 style={{ marginBottom: '2rem' }}>Featured Collections</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
          <div style={{ background: 'var(--card)', padding: '2rem', height: '400px', borderRadius: 'var(--radius)', display: 'flex', alignItems: 'flex-end' }}>
            <h3 style={{ textTransform: 'uppercase' }}>Tops</h3>
          </div>
          <div style={{ background: 'var(--card)', padding: '2rem', height: '400px', borderRadius: 'var(--radius)', display: 'flex', alignItems: 'flex-end' }}>
            <h3 style={{ textTransform: 'uppercase' }}>Bottoms</h3>
          </div>
          <div style={{ background: 'var(--card)', padding: '2rem', height: '400px', borderRadius: 'var(--radius)', display: 'flex', alignItems: 'flex-end' }}>
            <h3 style={{ textTransform: 'uppercase' }}>Outerwear</h3>
          </div>
        </div>
      </section>
    </main>
  );
}
