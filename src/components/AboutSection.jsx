export function AboutSection({ principles }) {
  return (
    <section className="section section-alt" id="about">
      <div className="container about-grid">
        <div className="about-narrative reveal">
          <p className="mono-label">04 / About</p>
          <h2 className="section-title">Simplicity is earned through clarity.</h2>
          <p>
            I believe great software respects the user’s time. Whether architecting a distributed API or refining a micro-interaction, I care deeply about eliminating friction, writing clear code, and leaving systems easier to understand than I found them.
          </p>
          <p>
            Outside of day-to-day engineering, I explore design systems, command-line ergonomics, and open-source tooling.
          </p>
        </div>

        <div className="principles-list reveal">
          {principles.map((item) => (
            <article className="principle-item" key={item.num}>
              <span className="principle-num">{item.num}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
