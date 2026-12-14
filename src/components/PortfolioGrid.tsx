import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';

export function PortfolioGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="portfolio-grid">
      {projects.map((project) => (
        <article className={project.imageSrc ? 'portfolio-card' : 'portfolio-card portfolio-card-text'} key={project.id}>
          <Link to={`/work/${project.id}`} className="portfolio-card-link" aria-label={`View ${project.name} project`}>
            {project.imageSrc && (
              <div className="portfolio-visual">
                <img src={project.imageSrc} alt="" loading="lazy" decoding="async" />
              </div>
            )}
            <div className="portfolio-card-info">
              <p className="portfolio-kicker">{project.category}</p>
              <h3>{project.name}<span aria-hidden="true">↗</span></h3>
              <p>{project.shortDescription}</p>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
