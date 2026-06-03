export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-diagonal" aria-hidden="true" />
      <div className="hero-orb hero-orb-cyan" aria-hidden="true" />
      <div className="hero-orb hero-orb-magenta" aria-hidden="true" />
      <div className="hero-orb hero-orb-gold" aria-hidden="true" />
      <div className="hero-particles" aria-hidden="true">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              '--px': `${(i * 23 + 7) % 100}%`,
              '--py': `${(i * 17 + 3) % 100}%`,
              '--pd': `${i * 0.7}s`,
              '--ps': `${1.8 + (i % 3) * 0.8}px`,
              '--pc': i % 3 === 0 ? 'var(--accent-cyan)' : i % 3 === 1 ? 'var(--accent-magenta)' : 'var(--accent-gold)'
            }}
          />
        ))}
      </div>
      <div className="hero-content">
        <div className="hero-pulse-ring" aria-hidden="true" />
        <span className="hero-badge">&#9889; React 19</span>
        <h1 className="hero-title">
          <span className="hero-title-line">React</span><br />
          <span className="hero-title-gradient glitch-text" data-text="Visualized">Visualized</span>
        </h1>
        <p className="hero-subtitle">
          Hooks. Components. Patterns. Interactive demos that make React click.
        </p>
        <div className="hero-actions">
          <button className="hero-btn hero-btn-primary" onClick={() => document.getElementById('jsx')?.scrollIntoView({ behavior: 'smooth' })}>
            Start exploring
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <path d="M7 7l5 5 5-5" />
            </svg>
          </button>
          <button className="hero-btn hero-btn-ghost" onClick={() => document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' })}>
            Open Playground
          </button>
        </div>
      </div>
    </section>
  )
}
