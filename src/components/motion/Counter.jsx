import { useEffect, useRef } from 'react';
import { isHold } from './motionStore';

// "3,300+" -> prefix "", number 3300, commas, suffix "+". Text that does not start with a figure is left alone.
const parse = (text) => {
  const m = /^(\D*?)(\d[\d,]*)(\.\d+)?(.*)$/.exec(text);
  if (!m) return null;
  return {
    prefix: m[1],
    value: Number(m[2].replace(/,/g, '') + (m[3] || '')),
    decimals: m[3] ? m[3].length - 1 : 0,
    commas: m[2].includes(','),
    suffix: m[4],
  };
};

const format = (n, p) => {
  const s = n.toFixed(p.decimals);
  if (!p.commas) return s;
  const [i, d] = s.split('.');
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? `.${d}` : '');
};

/**
 * A figure that counts up once when it comes into view. The prerendered HTML holds the final figure, and an
 * invisible copy of it sets the width, so nothing beside it moves while it counts.
 */
const Counter = ({ value, className = '', duration = 1400 }) => {
  const live = useRef(null);

  useEffect(() => {
    const el = live.current;
    const p = parse(value);
    if (!el || !p || isHold() || typeof IntersectionObserver === 'undefined') return undefined;
    let raf = 0;
    const run = () => {
      const t0 = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - t0) / duration);
        const k = 1 - (1 - t) ** 3;
        el.textContent = t < 1 ? `${p.prefix}${format(p.value * k, p)}${p.suffix}` : value;
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      run();
    }, { threshold: 0.6 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value, duration]);

  return (
    <span className={`counter ${className}`}>
      <span className="counter-size" aria-hidden="true">{value}</span>
      <span className="counter-live" ref={live}>{value}</span>
    </span>
  );
};

export default Counter;
