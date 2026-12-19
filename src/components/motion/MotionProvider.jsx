import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { getMode, setLenis, subscribeMode } from './motionStore';
import './motion.css';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

// Lenis runs on GSAP's ticker, so the smooth scroll and everything ScrollTrigger drives share one clock
// and never drift apart. In hold the instance stays (anchors and programmatic scrolls still go through it)
// but wheel smoothing is off, so the wheel is the browser's own.
const build = () => {
  const hold = getMode() === 'hold';
  const lenis = new Lenis({
    autoRaf: false,
    lerp: 0.11,
    smoothWheel: !hold,
    respectReducedMotion: false,
    anchors: hold ? false : { offset: -80 },
  });
  lenis.on('scroll', ScrollTrigger.update);
  return lenis;
};

const MotionProvider = ({ children }) => {
  useEffect(() => {
    let lenis = build();
    setLenis(lenis);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const unsubscribe = subscribeMode(() => {
      const y = window.scrollY;
      lenis.destroy();
      lenis = build();
      setLenis(lenis);
      lenis.scrollTo(y, { immediate: true, force: true });
      ScrollTrigger.refresh();
    });

    return () => {
      unsubscribe();
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return children;
};

export default MotionProvider;
