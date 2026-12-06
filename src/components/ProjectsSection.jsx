import { useState } from 'react';
import { ProjectArt } from './ProjectArt';

export function ProjectsSection({ projects, filters, onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <p className="mono-label">01 / Selected Work</p>
            <h2 className="section-title">Featured Projects</h2>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab${isActive ? ' is-active' : ''}`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="projects-grid" aria-live="polite">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-art">
                <ProjectArt project={project} />
              </div>

              <div className="project-body">
                <div className="project-top">
                  <span className="project-category">{project.categoryLabel}</span>
                  <span className="project-year">{project.year}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.summary}</p>

                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <button
                    type="button"
                    className="card-action-btn"
                    onClick={(event) => onSelectProject(project, event.currentTarget)}
                  >
                    View case study →
                  </button>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-ext-link"
                  >
                    Source ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
