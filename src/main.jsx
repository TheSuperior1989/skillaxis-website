import { ViteReactSSG } from 'vite-react-ssg';
// Font Awesome's icon sizing rules go into the built stylesheet. Left to itself the library adds them from
// JavaScript, so the prerendered pages first painted every icon at full size and the layout jumped (CLS).
// Imported before the routes so these rules stay first in the stylesheet, as they were when injected.
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { routes } from './routes';
import './index.css';
import './App.css';

config.autoAddCss = false;

export const createRoot = ViteReactSSG({ routes });
