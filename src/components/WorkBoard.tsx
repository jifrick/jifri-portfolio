import { useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import './WorkBoard.css';

const layout = [
  { x: 5, y: 12, angle: -8 },
  { x: 92, y: 5, angle: 6 },
  { x: 20, y: 93, angle: 5 },
  { x: 85, y: 87, angle: -6 },
];

type Drag = {
  pointer: number;
  index: number;
  startX: number;
  startY: number;
  moved: boolean;
};

function constrain(value: number) {
  return Math.min(95, Math.max(5, value));
}

export function WorkBoard({ projects }: { projects: Project[] }) {
  const [offset, setOffset] = useState(0);
  const [positions, setPositions] = useState(layout);
  const [front, setFront] = useState(-1);
  const [moving, setMoving] = useState(-1);
  const drag = useRef<Drag | null>(null);
  const cards = layout.slice(0, projects.length).map((_, index) =>
    projects[(offset + index) % projects.length]
  );

  function reset() {
    setPositions(layout);
    setFront(-1);
    setMoving(-1);
    drag.current = null;
  }

  function grab(event: PointerEvent<HTMLAnchorElement>, index: number) {
    if (!event.isPrimary || event.button !== 0) return;
    const { x, y } = positions[index];
    const card = event.currentTarget;
    const board = card.parentElement!;
    const width = board.clientWidth - card.offsetWidth;
    const height = board.clientHeight - card.offsetHeight;
    drag.current = {
      pointer: event.pointerId,
      index,
      startX: event.clientX - width * x / 100,
      startY: event.clientY - height * y / 100,
      moved: false,
    };
    card.setPointerCapture(event.pointerId);
    setFront(index);
  }

  function move(event: PointerEvent<HTMLAnchorElement>) {
    const active = drag.current;
    if (!active || active.pointer !== event.pointerId || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const card = event.currentTarget;
    const board = card.parentElement!;
    const width = board.clientWidth - card.offsetWidth;
    const height = board.clientHeight - card.offsetHeight;
    const dx = event.clientX - active.startX;
    const dy = event.clientY - active.startY;
    const current = positions[active.index];
    if (!active.moved && Math.hypot(dx - width * current.x / 100, dy - height * current.y / 100) < 6) return;
    active.moved = true;
    setMoving(active.index);
    setPositions((previous) => previous.map((position, index) => index === active.index
      ? { ...position, x: constrain(dx / width * 100), y: constrain(dy / height * 100) }
      : position
    ));
  }

  return (
    <div className="work-board">
      <div className="work-table">
        <div aria-hidden="true" className="table-word">Work</div>
        {cards.map((project, index) => {
          const { x, y, angle } = positions[index];
          return (
            <Link
              key={project.id}
              to={`/work/${project.id}`}
              className={moving === index ? 'work-print dragging' : 'work-print'}
              draggable={false}
              onPointerDown={(event) => grab(event, index)}
              onPointerMove={move}
              onLostPointerCapture={() => setMoving(-1)}
              onFocus={(event) => {
                if (event.currentTarget.matches(':focus-visible')) setFront(index);
              }}
              onClick={(event) => {
                if (event.detail && drag.current?.moved && drag.current.index === index) event.preventDefault();
                drag.current = null;
              }}
              style={{
                left: x + '%', top: y + '%',
                transform: `translate(-${x}%, -${y}%) rotate(${moving === index ? 0 : angle}deg)`,
                zIndex: front === index ? 5 : undefined,
                animationDelay: index * 70 + 'ms',
              }}
            >
              {project.imageSrc
                ? <span className="board-image"><img src={project.imageSrc} alt="" draggable={false} /></span>
                : <span className="print-cover">{project.category}</span>}
              <span className="print-title">{project.name}<span aria-hidden="true">↗</span></span>
            </Link>
          );
        })}
      </div>
      <div className="board-tools">
        <p>Drag to move · Tap to open</p>
        <button onClick={reset}>Reset</button>
        {projects.length > layout.length && (
          <button className="next-prints" onClick={() => {
            reset();
            setOffset((previous) => (previous + layout.length) % projects.length);
          }}>More work ↓</button>
        )}
      </div>
    </div>
  );
}
