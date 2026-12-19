import { useEffect, useRef } from 'react';

// One observer for every reveal on the page. It marks an element data-reveal="in" the first time it comes
// into view; CSS (motion.css) does the moving. The hidden start state exists only under html.js, so the
// prerendered page and a browser without scripts show everything.
let io = null;
const observe = (el) => {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute('data-reveal', 'in');
          io.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.06 },
    );
  }
  io.observe(el);
  return () => io && io.unobserve(el);
};

/** Fades its content up 18 px into place when it scrolls into view. `delay` (ms) staggers siblings. */
const Reveal = ({ as: Tag = 'div', delay = 0, className, style, children, ...rest }) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      el.setAttribute('data-reveal', 'in');
      return undefined;
    }
    return observe(el);
  }, []);
  const s = delay ? { ...style, '--reveal-delay': `${delay}ms` } : style;
  return (
    <Tag ref={ref} data-reveal="" className={className} style={s} {...rest}>
      {children}
    </Tag>
  );
};

export default Reveal;
