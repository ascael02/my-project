export function Hero({ profile }) {
  const githubLabel = `${profile.githubUrl.replace(/^https?:\/\//, '')} ↗`;

  return (
    <section className="hero section">
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <h1 className="hero-title">
            Designing &amp; engineering{' '}
            <span className="serif-accent">thoughtful software</span>{' '}
            for the modern web.
          </h1>

          <p className="hero-subtitle">{profile.bio}</p>

          <div className="hero-cta">
            <a href="#work" className="btn btn-primary">
              View Selected Work
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>
        </div>

        <aside className="hero-card reveal" aria-label="Quick profile summary">
          <div className="hero-card-header">
            <span className="mono-label">Profile.json</span>
            <span className="badge-subtle">{profile.location}</span>
          </div>

          <dl className="profile-facts">
            <div className="fact-row">
              <dt>Role</dt>
              <dd>{profile.role}</dd>
            </div>
            <div className="fact-row">
              <dt>Focus</dt>
              <dd>{profile.focus}</dd>
            </div>
            <div className="fact-row">
              <dt>Core Stack</dt>
              <dd>{profile.stack}</dd>
            </div>
            <div className="fact-row">
              <dt>GitHub</dt>
              <dd>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link"
                >
                  {githubLabel}
                </a>
              </dd>
            </div>
          </dl>

          <div className="hero-metrics">
            {profile.metrics.map((metric) => (
              <div className="metric" key={metric.label}>
                <span className="metric-value">{metric.value}</span>
                <span className="metric-label">{metric.label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
