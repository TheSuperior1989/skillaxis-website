import { useSyncExternalStore } from 'react';
import { getMode, subscribeMode } from './motionStore';

/** 'full' or 'hold'. Prerendered pages and the first client render read 'full'; hold follows right after. */
export const useMotionMode = () => useSyncExternalStore(subscribeMode, getMode, () => 'full');
