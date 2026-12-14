import { useState } from 'react';
import { WorkBoard } from '../components/WorkBoard';
import { Link, useSearchParams } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { PortfolioGrid } from '../components/PortfolioGrid';
import { PROJECTS } from '../data/projects';
import './Portfolio.css';

const filters = [
  { value: '', label: 'All work' },
  { value: 'yawmatic', label: 'Yawmatic' },
  { value: 'independent', label: 'Independent projects' },
];

export function Work() {
  const [showBoard, setShowBoard] = useState(false);
  const [searchParams] = useSearchParams();
  const selected = filters.find((filter) => filter.value === searchParams.get('type'))?.value ?? '';
  const projects = selected ? PROJECTS.filter((project) => project.collection === selected) : PROJECTS;

  return (
    <main className="page-container portfolio-work">
      <SEO title="Work" description="Explore Jifri C.K.’s work for Yawmatic and independent projects, from client websites to full-stack web applications." />
      <header className="container portfolio-page-head">
        <h1 className="page-title">Work</h1>
        <p className="body-large">Websites, products, and experiments I’ve built at Yawmatic and independently.</p>
      </header>
      <section className="container portfolio-catalog" aria-label="Project catalog">
        <nav className="portfolio-filters" aria-label="Filter projects">
          {filters.map((filter) => (
            <Link
              key={filter.value}
              to={filter.value ? `?type=${filter.value}` : '/work'}
              aria-current={selected === filter.value ? 'page' : undefined}
            >
              {filter.label}
            </Link>
          ))}
          <button className="board-switch" aria-pressed={showBoard} onClick={() => setShowBoard(!showBoard)}>
            {showBoard ? 'Show grid' : 'Play with projects'}
          </button>
        </nav>
        {showBoard ? <WorkBoard key={selected} projects={projects} /> : <PortfolioGrid projects={projects} />}
      </section>
    </main>
  );
}
