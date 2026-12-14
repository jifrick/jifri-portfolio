import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { PortfolioGrid } from '../components/PortfolioGrid';
import { PROJECTS } from '../data/projects';
import './Portfolio.css';
import './Deck.css';

const cards = [
  { name: 'About', path: '/about', art: 'bloom', lines: 12 },
  { name: 'Yawmatic', path: '/work?type=yawmatic', art: 'orbit', lines: 10 },
  { name: 'Work', path: '/work', art: 'burst', lines: 12 },
  { name: 'Creative', path: '/creative', art: 'wave', lines: 9 },
  { name: 'Contact', path: '/contact', art: 'globe', lines: 6 },
];

const email = 'jifri.chakkalan@gmail.com';

function ContactBar() {
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(''), 2600);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback('Email copied!');
    } catch {
      setFeedback('Select the email to copy');
    }
  }

  return (
    <div className="contact-bar">
      <a href={`mailto:${email}`}>{email}</a>
      <button type="button" onClick={copyEmail} aria-label="Copy email address">
        <span className="copy-icon" aria-hidden="true" />
      </button>
      <span className="copy-feedback" role="status">{feedback}</span>
    </div>
  );
}

const featuredIds = ['yawmatic', 'rental-book', 'badrulhuda', 'webinvite'];

export function Home() {
  const featured = featuredIds.flatMap((id) => PROJECTS.filter((project) => project.id === id));

  return (
    <main>
      <SEO />
      <header className="intro-stage">
        <div className="intro-copy">
          <h1>Jifri C.K<span>.</span></h1>
          <p>Full-stack web developer and founder of <a href="https://yawmatic.online/">Yawmatic</a>.</p>
          <div className="profile-links">
            <a href="https://github.com/jifrick">GitHub ↗</a>
            <a href="https://www.instagram.com/jifriflix/">Instagram ↗</a>
            <a href="https://yawmatic.online/">Yawmatic ↗</a>
          </div>
        </div>
        <nav className="card-fan" aria-label="Explore my portfolio">
          {cards.map((card) => (
            <Link to={card.path} key={card.path} className={`deck-card ${card.art}`}>
              <span className="deck-label">{card.name}<span aria-hidden="true">↗</span></span>
              <span className="deck-art" aria-hidden="true">
                {Array.from({ length: card.lines }, (_, i) => (
                  <i key={i} style={{ transform: `rotate(${i * 180 / card.lines}deg)` }} />
                ))}
              </span>
            </Link>
          ))}
        </nav>
        <ContactBar />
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
