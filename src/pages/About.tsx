import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import './Portfolio.css';

export function About() {
  return (
    <main className="page-container portfolio-about">
      <SEO title="About" description="Meet Jifri C.K., a full-stack web developer based in India and founder of Yawmatic." />
      <header className="container portfolio-page-head">
        <p className="portfolio-kicker">Based in India</p>
        <h1 className="page-title">About Jifri C.K.</h1>
        <p className="body-large">I’m a full-stack web developer and the founder of Yawmatic.</p>
      </header>
      <section className="portfolio-section">
        <div className="container portfolio-founder-inner">
          <h2>How I work</h2>
          <div>
            <p>I work from the first sketch through deployment. I plan how people will use a website, design the interface, and build the APIs, data, and authentication it needs.</p>
            <p>Through Yawmatic, I’ve worked on an academy’s public website, a tool for equipment rental businesses, and a creator platform. I also edit short-form video under JIFRIFLIX.</p>
            <div className="portfolio-actions">
              <Link className="portfolio-inline" to="/work">Explore my work</Link>
              <Link className="portfolio-inline" to="/creative">See my video work</Link>
              <a className="portfolio-inline" href="https://yawmatic.online/">Visit Yawmatic</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
