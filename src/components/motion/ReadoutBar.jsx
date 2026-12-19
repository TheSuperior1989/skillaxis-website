import { useEffect, useRef } from 'react';
import MotionSwitch from './MotionSwitch';

const fmt = (v) => v.toFixed(2).padStart(7, '0');

/**
 * A small machine readout fixed at the bottom left, from 1024 px: the pointer as X and Y in millimetres
 * (0.1 mm a pixel), Z as how far down the page you are, a thin progress line and the motion switch.
 * It steps aside while the home film is on screen, because the film carries its own readout.
 */
const ReadoutBar = () => {
  const bar = useRef(null);
  const x = useRef(null);
  const y = useRef(null);
  const z = useRef(null);
  const line = useRef(null);

  useEffect(() => {
    const el = bar.current;
    if (!el || !window.matchMedia('(min-width: 1024px)').matches) return undefined;
    let raf = 0;
    let px = 0;
    let py = 0;
    const paint = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const depth = Math.min(1, Math.max(0, window.scrollY / max));
      x.current.textContent = fmt(px * 0.1);
      y.current.textContent = fmt(py * 0.1);
      z.current.textContent = `${(depth * 100).toFixed(1).padStart(5, '0')}%`;
      line.current.style.transform = `scaleX(${depth.toFixed(4)})`;
      const film = document.querySelector('.axis-film');
      const filmOn = film ? film.getBoundingClientRect().bottom > window.innerHeight * 0.5 : false;
      el.dataset.away = filmOn ? '1' : '0';
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };
    const move = (e) => { px = e.clientX; py = e.clientY; queue(); };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    queue();
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={bar} className="readout-bar" data-away="1">
      <div className="readout-bar-row readout">
        <span><b>X</b> <span ref={x}>0000.00</span></span>
        <span><b>Y</b> <span ref={y}>0000.00</span></span>
        <span><b>Z</b> <span ref={z}>000.0%</span></span>
        <MotionSwitch className="readout-bar-switch" />
      </div>
      <span className="readout-bar-line" aria-hidden="true"><span ref={line} /></span>
    </div>
  );
};

export default ReadoutBar;
