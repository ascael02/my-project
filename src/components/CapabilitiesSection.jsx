export function CapabilitiesSection({ capabilities }) {
  return (
    <section className="section section-alt" id="capabilities">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <p className="mono-label">02 / Capabilities</p>
            <h2 className="section-title">What I Build With</h2>
          </div>
          <p className="section-lead">
            A pragmatic toolkit focused on maintainability, performance, and clear user experience.
          </p>
        </div>

        <div className="capabilities-grid">
          {capabilities.map((cap) => (
            <article className="capability-card reveal" key={cap.title}>
              <h3>{cap.title}</h3>
              <p>{cap.description}</p>
              <div className="tag-list">
                {cap.items.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
