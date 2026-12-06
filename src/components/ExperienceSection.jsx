export function ExperienceSection({ experience }) {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <p className="mono-label">03 / Experience</p>
            <h2 className="section-title">Career &amp; Milestones</h2>
          </div>
          <p className="section-lead">
            Shipping software across product teams, developer tooling, and independent builds.
          </p>
        </div>

        <div className="timeline">
          {experience.map((entry) => (
            <article className="timeline-item reveal" key={`${entry.org}-${entry.period}`}>
              <div>
                <div className="timeline-period">{entry.period}</div>
                <div className="timeline-org">{entry.org}</div>
              </div>

              <div>
                <h3 className="timeline-role">{entry.role}</h3>
                <p className="timeline-summary">{entry.summary}</p>
                <ul className="timeline-bullets">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
