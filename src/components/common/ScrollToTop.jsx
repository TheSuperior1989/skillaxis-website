import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToY } from '../motion/motionStore';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollToY(0, { immediate: true });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
