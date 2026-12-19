import { setMode } from './motionStore';
import { useMotionMode } from './useMotionMode';

/** "Motion: on / hold". Holds every animation on the site for this visitor, remembered on this device. */
const MotionSwitch = ({ className = '' }) => {
  const mode = useMotionMode();
  const hold = mode === 'hold';
  return (
    <button
      type="button"
      className={`motion-switch ${className}`}
      aria-pressed={hold}
      onClick={() => setMode(hold ? 'full' : 'hold')}
      title={hold ? 'Run the animations again' : 'Hold every animation on the page'}
    >
      <span className="motion-switch-lamp" data-hold={hold ? '1' : '0'} aria-hidden="true" />
      Motion: <span className={hold ? 'motion-switch-off' : 'motion-switch-on'}>{hold ? 'hold' : 'on'}</span>
    </button>
  );
};

export default MotionSwitch;
