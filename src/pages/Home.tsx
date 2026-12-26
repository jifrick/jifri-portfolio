import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { WorkReel } from '../components/WorkReel';
import { PROJECTS } from '../data/projects';
import './Portfolio.css';
import './Deck.css';

const cards = [
  {
    name: 'About', path: '/about', art: 'bloom',
    icon: (
      <>
        <circle cx="24" cy="15" r="8.5" />
        <path d="M8 41v-2c0-7 6.5-11 16-11s16 4 16 11v2Z" />
      </>
    ),
  },
  {
    name: 'Yawmatic', path: '/work?type=yawmatic', art: 'orbit',
    icon: null,
  },
  {
    name: 'Work', path: '/work', art: 'burst',
    icon: (
      <>
        <rect x="5" y="13" width="38" height="28" rx="5" />
        <path d="M16 13V9a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v4M5 22q19 10 38 0M24 25v5" />
      </>
    ),
  },
  {
    name: 'Creative', path: '/creative', art: 'wave',
    icon: (
      <>
        <rect x="5" y="18" width="38" height="24" rx="4" />
        <path d="M5 21 3.5 14a2 2 0 0 1 1.6-2.4L38 5a2 2 0 0 1 2.3 1.6l1.2 5.5L6 19M13 10l6 6m6-8 6 6" />
        <path d="M21 25v10l9-5Z" fill="currentColor" strokeWidth="2" />
      </>
    ),
  },
  {
    name: 'Contact', path: '/contact', art: 'globe',
    icon: (
      <>
        <rect x="4" y="9" width="40" height="30" rx="5" />
        <path d="m6 12 15 13a4.5 4.5 0 0 0 6 0l15-13M6 36l12-11m24 11L30 25" />
      </>
    ),
  },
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

const featured = PROJECTS.filter((project) => project.imageSrc);

export function Home() {

  return (
    <main>
      <SEO />
      <header className="portrait-hero">
        <div className="sunrise" aria-hidden="true" />
        <div className="hero-name">
          <h1 aria-label="Jifri C.K.">
            <svg viewBox="0 0 1200 170" aria-hidden="true">
              <text x="0" y="147" textLength="1150" lengthAdjust="spacingAndGlyphs">JIFRI C.K</text>
              <circle cx="1180" cy="133" r="15" />
            </svg>
          </h1>
          <p><span>Full-stack</span> <span>Developer</span></p>
        </div>
        <svg className="hero-photo" viewBox="0 0 1086 1448" role="img" aria-label="Portrait of Jifri C.K.">
          <defs>
            {/* Key the light backdrop out at render time, retaining the original photograph. */}
            <filter id="portrait-key" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
              <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -4.5 0 0 0 3.35" />
              <feComposite in2="SourceGraphic" operator="in" />
            </filter>
          </defs>
          <image href="/assets/jifri-portrait.webp" width="1086" height="1448" filter="url(#portrait-key)" />
        </svg>
        <div className="hero-info">
          <div className="hero-bio">
            <p>I’m Jifri, founder of <a href="https://yawmatic.online/">Yawmatic</a>. I design and build websites and web apps for businesses.</p>
            <Link to="/work">View my work <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-social">
            <a href="https://github.com/jifrick">GitHub</a>
            <a href="https://www.instagram.com/jifriflix/">Instagram</a>
            <a href="https://yawmatic.online/">Yawmatic</a>
          </div>
        </div>
      </header>
      <div className="intro-stage">
        <nav className="card-fan" aria-label="Explore my portfolio">
          {cards.map((card) => (
            <Link to={card.path} key={card.path} className={`deck-card ${card.art}`}>
              <span className="deck-label">{card.name}<span aria-hidden="true">↗</span></span>
              <span className="deck-art" aria-hidden="true">
                {card.icon ? (
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3"
                    strokeLinecap="round" strokeLinejoin="round">
                    {card.icon}
                  </svg>
                ) : (
                  <span className="yawmatic-symbol" />
                )}
              </span>
            </Link>
          ))}
        </nav>
        <ContactBar />
      </div>

      <WorkReel projects={featured} home />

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
