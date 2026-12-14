import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { PortfolioGrid } from '../components/PortfolioGrid';
import { PROJECTS } from '../data/projects';
import './Portfolio.css';

const featuredIds = ['yawmatic', 'rental-book', 'badrulhuda', 'webinvite'];

export function Home() {
  const featured = featuredIds.flatMap((id) => PROJECTS.filter((project) => project.id === id));

  return (
    <main>
      <SEO />
      <header className="portfolio-hero">
        <div className="container portfolio-hero-inner">
          <div>
            <p className="portfolio-kicker">Full-stack developer &amp; founder of Yawmatic</p>
            <h1>Jifri C.K<span>.</span></h1>
          </div>
          <div className="portfolio-intro">
            <p>I design and build websites, web apps, and software for businesses and communities.</p>
            <div className="portfolio-actions">
              <Link className="btn primary" to="/work">View my work <span aria-hidden="true">↗</span></Link>
              <Link className="portfolio-inline" to="/contact">Get in touch</Link>
            </div>
          </div>
        </div>
      </header>

      <section className="portfolio-section" aria-labelledby="selected-work">
        <div className="container">
          <div className="portfolio-section-head">
            <h2 id="selected-work">Selected work</h2>
            <Link className="portfolio-inline" to="/work">All projects <span aria-hidden="true">↗</span></Link>
          </div>
          <PortfolioGrid projects={featured} />
        </div>
      </section>

      <section className="portfolio-section portfolio-founder" aria-labelledby="founder-heading">
        <div className="container portfolio-founder-inner">
          <div>
            <p className="portfolio-kicker">Founder &amp; developer</p>
            <h2 id="founder-heading">Yawmatic</h2>
          </div>
          <div>
            <p>I founded Yawmatic to build software and digital experiences. I lead product direction, design the interfaces, and build the systems behind them. The work includes client sites, business tools such as Yawmi and Keep, and Yawmatic Collective for creative collaboration.</p>
            <div className="portfolio-actions">
              <a className="portfolio-inline" href="https://yawmatic.online/">Visit Yawmatic <span aria-hidden="true">↗</span></a>
              <Link className="portfolio-inline" to="/work?type=yawmatic">Explore Yawmatic projects</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="portfolio-section portfolio-contact">
        <div className="container portfolio-section-head">
          <h2>Have a project in mind?</h2>
          <Link className="btn primary" to="/contact">Tell me about it <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}
