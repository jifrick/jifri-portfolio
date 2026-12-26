import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import './WorkReel.css';

const wrap = (value: number, size: number) => ((value % size) + size) % size;
const number = (value: number) => String(value).padStart(2, '0');

function OpenIcon() {
  return <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M4 16 16 4M5 4h11v11" />
  </svg>;
}

export function WorkReel({ projects, home = false }: { projects: Project[]; home?: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const step = useRef((_: number) => {});
  const touch = useRef<[number, number]>();
  const [index, setIndex] = useState(0);
  const count = projects.length;
  const Title = home ? 'h2' : 'h1';

  useLayoutEffect(() => {
    const row = stage.current!;
    const cards = Array.from(row.querySelectorAll('a'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, offset = 0, position = 0, lastTime = 0;
    let previous = -1;
    const scrollStep = () => {
      if (reduced.matches) return 0;
      const rect = row.getBoundingClientRect();
      // Let normal page scrolling drive a few stops without trapping the wheel.
      const distance = home ? innerHeight / 2 - rect.top - rect.height / 2 : window.scrollY;
      return Math.max(home ? -2 : 0, Math.min(3, Math.round(distance / Math.max(150, innerHeight * .245))));
    };
    function paint() {
      const active = wrap(Math.round(position), count);
      if (active !== previous) {
        if (row.contains(document.activeElement)) cards[active].focus({ preventScroll: true });
        setIndex(active);
        previous = active;
      }
      cards.forEach((card, i) => {
        const d = wrap(i - position + count / 2, count) - count / 2;
        const far = Math.abs(d);
        card.style.visibility = far > 2.6 ? 'hidden' : 'visible';
        if (far > 2.6) return;
        card.style.transform = 'translate(-50%, -50%) translateX(' + (d * 108) + '%) perspective(max(900px, 72vw)) rotateY(' + (-d * 14) + 'deg) scale(' + (1 - far * .026) + ')';
      });
    }
    function tick(time: number) {
      frame = 0;
      const target = offset + scrollStep();
      const elapsed = Math.min(40, time - lastTime);
      lastTime = time;
      position += (target - position) * (1 - Math.exp(-elapsed / 94));
      if (reduced.matches || Math.abs(target - position) < .001) position = target;
      else schedule();
      paint();
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(tick);
    }
    step.current = direction => {
      offset += direction;
      schedule();
    };
    position = scrollStep();
    paint();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reduced.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduced.removeEventListener('change', schedule);
    };
  }, [count, home]);

  return (
    <section className="reel" aria-roledescription="carousel" aria-labelledby="reel-title"
      onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        step.current(event.key === 'ArrowRight' ? 1 : -1);
      }}>
      <header className="container reel-head">
        <Title id="reel-title">{home ? 'Selected work' : 'Work'}<span>.</span></Title>
        {home ? <Link to="/work">All projects <OpenIcon /></Link> :
          <a href="#project-index">Project index <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M10 2v15m-6-6 6 6 6-6" /></svg></a>}
      </header>
      <div className="reel-stage" data-count={count} ref={stage}
        onTouchStart={e => { touch.current = [e.touches[0].clientX, e.touches[0].clientY]; }}
        onTouchEnd={e => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current[0];
          const dy = e.changedTouches[0].clientY - touch.current[1];
          if (Math.abs(dx) > Math.max(32, Math.abs(dy))) step.current(dx < 0 ? 1 : -1);
          touch.current = undefined;
        }}>
        {projects.map((project, i) => (
          <Link key={project.id} to={'/work/' + project.id} aria-label={'Open ' + project.name}
            className="reel-card" tabIndex={i === index ? 0 : -1}>
            <span className="reel-photo"><img src={project.imageSrc} alt="" draggable={false} loading="lazy" /></span>
            <span className="reel-label">{project.name}<span><OpenIcon /></span></span>
          </Link>
        ))}
      </div>
      <div className="container reel-foot">
        <div className="reel-position"><b>{number(index + 1)}</b> / {number(count)}</div>
        <p aria-live="polite" aria-atomic="true"><span className="reel-sr">{projects[index].name}, </span>{projects[index].category}</p>
        <div className="reel-controls">
          {[-1, 1].map(dir => <button type="button" key={dir} onClick={() => step.current(dir)}
            aria-label={dir < 0 ? 'Previous project' : 'Next project'}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M3 12h17m-7-7 7 7-7 7" />
            </svg>
          </button>)}
        </div>
      </div>
    </section>
  );
}
