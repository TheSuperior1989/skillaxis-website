import { useEffect, useRef } from 'react';
import { isHold } from './motionStore';

const MAX = 4; // degrees

/**
 * Tilts its child up to 4 degrees toward the pointer, like a plate on a test indicator. Pointer devices only
 * (a fine pointer that can hover), never in hold. The transform is written straight to the element.
 */
const TiltCard = ({ children, className = '' }) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    let raf = 0;
    let rx = 0;
    let ry = 0;
    const paint = () => {
      raf = 0;
      el.style.setProperty('--tilt-x', `${rx.toFixed(2)}deg`);
      el.style.setProperty('--tilt-y', `${ry.toFixed(2)}deg`);
    };
    const move = (e) => {
      if (isHold()) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      ry = px * 2 * MAX;
      rx = -py * 2 * MAX;
      el.style.setProperty('--glow-x', `${((px + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty('--glow-y', `${((py + 0.5) * 100).toFixed(1)}%`);
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const leave = () => {
      rx = 0;
      ry = 0;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className={`tilt ${className}`}>
      {children}
    </div>
  );
};

export default TiltCard;
