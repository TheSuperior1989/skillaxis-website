import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { axis } from '../../data/media';
import { waLink, trackLead } from '../../data/contact';
import { isHold, scrollToY } from '../motion/motionStore';
import { FrameStore } from './frameStore';
import './AxisFilm.css';

const N = axis.frames;
// Share of the scroll that holds the first frame while the headline hands over, and the last frame at the end.
const LEAD = 0.04;
const TAIL = 0.05;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// The film opens on black, so at the top of the page the picture rests on REST: the stylus over the lit origin
// mark. Scrolling picks the film up from there; the frames before it are never shown.
const REST = 14;
// The last shot: the logo lies across LOGO_WIDTH of the frame's width (wide frames d, tall frames m) and should
// fill no more than LOGO_FIT of the screen's width. The camera settles into that shot between these two frames.
const LOGO_WIDTH = { d: 0.45, m: 0.8 };
const LOGO_FIT = 0.9;
const LOGO_IN = 184;
const LOGO_FULL = 200;
const FILM_INK = '#03040a';
const frameOf = (p) => Math.max(REST, clamp((p - LEAD) / (1 - LEAD - TAIL)) * (N - 1));
const progressOfFrame = (f) => LEAD + (f / (N - 1)) * (1 - LEAD - TAIL);
const span = (p, a, b) => clamp((p - a) / (b - a));
const ease = (t) => 1 - (1 - t) ** 3;
const fmt = (v) => v.toFixed(2).padStart(6, '0');

// The beats of the film, by share of the scroll. Each panel is real HTML with real links.
const AXES = [
  {
    id: 'x', from: 0.085, to: 0.29, letter: 'X', verb: 'MAKE IT',
    links: [
      { label: 'Design packs', to: '/design-pack' },
      { label: 'Drawings and patent sets', to: '/cad-design-drafting' },
      { label: 'Custom machinery', to: '/custom-machinery-design' },
      { label: 'CNC conversions and programming', to: '/cnc-conversions' },
    ],
  },
  {
    id: 'y', from: 0.29, to: 0.5, letter: 'Y', verb: 'RUN IT',
    links: [
      { label: 'Workshop Management System', to: '/workshop-software' },
      { label: 'Business software', to: '/web-software-engineering' },
      { label: 'Machine controls and retrofits', to: '/automation-retrofits' },
      { label: 'MotorArmour', to: '/motorarmour' },
    ],
  },
  {
    id: 'z', from: 0.5, to: 0.71, letter: 'Z', verb: 'GROW IT',
    links: [
      { label: 'Websites', to: '/web-software-engineering' },
      { label: 'Google Ads', to: '/google-ads' },
      { label: 'Website audit reports', to: '/website-audit' },
      { label: 'Branding', to: '/services' },
    ],
  },
];
const TEAM = { from: 0.71, to: 0.83 };
const END = { from: 0.83, to: 1.01 };
const BEATS = [...AXES, { id: 'team', ...TEAM }, { id: 'end', ...END }];

// The position readout: X counts to 420 in the X beat, Y to 280 in Y, Z to 120 in Z, and all three trace a
// figure together in the last beat, ending where they started it.
const position = (p) => {
  let x = 420 * ease(span(p, 0.085, 0.29));
  let y = 280 * ease(span(p, 0.29, 0.5));
  let z = 120 * ease(span(p, 0.5, 0.71));
  const t = span(p, 0.83, 0.985);
  if (t > 0 && t < 1) {
    const a = ease(t) * Math.PI * 2;
    x = 210 + 210 * Math.cos(a);
    y = 140 + 140 * Math.cos(2 * a);
    z = 60 + 60 * Math.cos(3 * a);
  }
  return [x, y, z];
};

/**
 * The home page hero: the film "EVERY AXIS", scrubbed by the scroll. The section is several screens tall; inside
 * it a sticky box of one screen holds the poster, the canvas, the headline (children), the beat panels, the
 * position readout and the progress line. Without scripts (no html.js) it is a plain hero with the poster, and
 * the panels follow as stacked sections.
 */
const AxisFilm = ({ children }) => {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const copy = useRef(null);
  const shade = useRef(null);
  const chrome = useRef(null);
  const panels = useRef({});
  const fills = useRef([]);
  const segs = useRef([]);
  const dro = useRef([]);

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return undefined;
    const ctx = cv.getContext('2d', { alpha: false });
    if (!ctx) return undefined;

    const pickSet = () => (cv.clientWidth / Math.max(1, cv.clientHeight) >= 1 ? 'd' : 'm');
    let set = pickSet();
    let store = null;
    let target = 0;
    let cur = 0;
    let drawn = -1;
    let shownAt = -1;
    let active = true;
    let p = 0;
    let beatNow = '';
    let started = false;
    let alive = true;

    const startStore = () => {
      if (store) store.destroy();
      store = new FrameStore(set === 'd' ? axis.desktop.base : axis.mobile.base, N);
      store.start();
      drawn = -1;
      cv.removeAttribute('data-ready');
    };
    // Frames load after the page has painted and loaded, never in front of it.
    const begin = () => {
      if (!alive || started) return;
      started = true;
      startStore();
    };
    if (document.readyState === 'complete') setTimeout(begin, 60);
    else window.addEventListener('load', begin, { once: true });

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(cv.clientWidth * dpr);
      const h = Math.round(cv.clientHeight * dpr);
      if (w && h && (cv.width !== w || cv.height !== h)) {
        cv.width = w;
        cv.height = h;
        drawn = -1;
      }
    };

    // cover: fill the box, crop the overflow evenly. On a tall phone screen the crop would cut the ends off the
    // logo in the last shot, so from LOGO_IN to LOGO_FULL the picture eases back until the logo fits the width
    // (the frame's own top and bottom are near black there, so the ink fill above and below does not show).
    const draw = (img, i) => {
      const cw = cv.width;
      const ch = cv.height;
      const cover = Math.max(cw / img.width, ch / img.height);
      const fit = (LOGO_FIT * cw) / (LOGO_WIDTH[set] * img.width);
      const s = fit < cover ? cover + (fit - cover) * ease(span(i, LOGO_IN, LOGO_FULL)) : cover;
      const dw = img.width * s;
      const dh = img.height * s;
      ctx.imageSmoothingQuality = 'high';
      if (dw < cw || dh < ch) {
        ctx.fillStyle = FILM_INK;
        ctx.fillRect(0, 0, cw, ch);
      }
      ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    };

    const setBeat = (id) => {
      if (id === beatNow) return;
      beatNow = id;
      for (const b of BEATS) {
        const node = panels.current[b.id];
        if (node) node.setAttribute('data-active', b.id === id ? '1' : '0');
      }
      el.setAttribute('data-beat', id);
    };

    // Everything that follows the scroll directly: headline hand-over, panels, progress line.
    const paintScroll = () => {
      const k = clamp(p / LEAD);
      if (copy.current) {
        copy.current.style.opacity = String(1 - k);
        copy.current.style.transform = `translate3d(0, ${(-k * 48).toFixed(2)}px, 0)`;
        copy.current.style.visibility = k >= 1 ? 'hidden' : '';
        copy.current.style.pointerEvents = k > 0.6 ? 'none' : '';
      }
      if (shade.current) shade.current.style.opacity = String(1 - k * 0.7);
      if (chrome.current) chrome.current.setAttribute('data-on', p > LEAD * 0.6 ? '1' : '0');
      const b = BEATS.find((x) => p >= x.from && p < x.to);
      setBeat(b ? b.id : '');
      AXES.forEach((a, i) => {
        const f = fills.current[i];
        if (f) f.style.transform = `scaleX(${span(p, a.from, a.to).toFixed(4)})`;
        const s = segs.current[i];
        if (s) s.setAttribute('aria-current', b && b.id === a.id ? 'step' : 'false');
      });
    };

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onToggle: (self) => { active = self.isActive; },
      onUpdate: (self) => {
        p = self.progress;
        target = frameOf(p);
        paintScroll();
      },
    });
    p = st.progress;
    target = frameOf(p);
    cur = target;
    active = st.isActive || p === 0;
    paintScroll();

    // The playhead eases toward the scroll (a machine axis settling on its position); in hold it jumps.
    const tick = () => {
      if (!active && drawn !== -1) return;
      cur = isHold() ? target : cur + (target - cur) * 0.2;
      if (Math.abs(target - cur) < 0.02) cur = target;
      const i = Math.round(cur);
      if (store) {
        store.focus(i, set === 'd' ? 9 : 7);
        const best = store.nearest(i);
        if (best && best.index !== drawn) {
          draw(best.image, best.index);
          drawn = best.index;
        }
        if (drawn !== -1 && store.loaded >= store.firstTier) cv.setAttribute('data-ready', '1');
      }
      if (Math.abs(cur - shownAt) > 0.005) {
        shownAt = cur;
        const xyz = position(cur <= REST ? Math.min(p, progressOfFrame(cur)) : progressOfFrame(cur));
        xyz.forEach((v, j) => {
          if (dro.current[j]) dro.current[j].textContent = fmt(v);
        });
      }
    };

    size();
    gsap.ticker.add(tick);
    const ro = new ResizeObserver(() => {
      size();
      const s = pickSet();
      if (s !== set) {
        set = s;
        if (started) startStore();
      }
    });
    ro.observe(cv);

    // ?at=0.4 sets the film's progress on load (used for the screenshots of each beat). Applied after the page
    // has loaded and again a moment later, in case a late layout change moved the section.
    const at = Number(new URLSearchParams(window.location.search).get('at'));
    const atTimers = [];
    const applyAt = () => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      scrollToY(top + at * (el.offsetHeight - window.innerHeight), { immediate: true });
      ScrollTrigger.update();
      cur = target;
    };
    if (at > 0 && at <= 1) {
      const later = () => { atTimers.push(window.setTimeout(applyAt, 250), window.setTimeout(applyAt, 1200)); };
      if (document.readyState === 'complete') later();
      else window.addEventListener('load', later, { once: true });
    }

    return () => {
      alive = false;
      atTimers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('load', begin);
      gsap.ticker.remove(tick);
      st.kill();
      ro.disconnect();
      if (store) store.destroy();
    };
  }, []);

  const goTo = (p) => {
    const el = wrap.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + p * (el.offsetHeight - window.innerHeight) + 2, { duration: 1.4 });
  };

  const skip = (e) => {
    const after = document.getElementById('after-film');
    if (!after) return;
    e.preventDefault();
    scrollToY(after.getBoundingClientRect().top + window.scrollY - 72, { duration: 1.2 });
  };

  return (
    <section ref={wrap} className="axis-film" aria-label="SkillAxis Dynamics: make it, run it, grow it">
      <div className="axis-sticky">
        <div className="axis-stage" aria-hidden="true">
          <picture>
            <source media="(max-aspect-ratio: 1/1)" srcSet={axis.mobile.poster} />
            <img
              className="axis-poster"
              src={axis.desktop.poster}
              alt=""
              width={axis.desktop.width}
              height={axis.desktop.height}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <canvas ref={canvas} className="axis-canvas" />
          <div ref={shade} className="axis-shade" />
          <div className="axis-floor" />
        </div>

        <div className="axis-layer">
          <div ref={copy} className="axis-copy container">
            {children}
          </div>

          <div ref={chrome} className="axis-chrome" data-on="0">
            <div className="axis-dro container" aria-hidden="true">
              <div className="axis-dro-inner readout">
                <span className="axis-dro-pair"><span className="axis-dro-k">X</span><span ref={(n) => { dro.current[0] = n; }}>000.00</span></span>
                <span className="axis-dro-pair"><span className="axis-dro-k">Y</span><span ref={(n) => { dro.current[1] = n; }}>000.00</span></span>
                <span className="axis-dro-pair"><span className="axis-dro-k">Z</span><span ref={(n) => { dro.current[2] = n; }}>000.00</span></span>
              </div>
            </div>

            <div className="axis-progress container">
              <div className="axis-progress-track">
                {AXES.map((a, i) => (
                  <button
                    key={a.id}
                    type="button"
                    className="axis-seg"
                    ref={(n) => { segs.current[i] = n; }}
                    onClick={() => goTo(a.from + 0.015)}
                    aria-label={`Go to ${a.letter}: ${a.verb.toLowerCase()}`}
                  >
                    <span className="axis-seg-k readout" aria-hidden="true">{a.letter}</span>
                    <span className="axis-seg-line" aria-hidden="true">
                      <span className="axis-seg-fill" ref={(n) => { fills.current[i] = n; }} />
                    </span>
                  </button>
                ))}
              </div>
              <a href="#after-film" className="axis-skip axis-label" onClick={skip}>Skip the film</a>
            </div>
          </div>

          <div className="axis-panels">
            {AXES.map((a, i) => (
              <div
                key={a.id}
                className="axis-panel"
                data-beat={a.id}
                data-active="0"
                ref={(n) => { panels.current[a.id] = n; }}
              >
                <div className="container">
                  <div className="axis-panel-card ticks">
                    <p className="axis-panel-kicker axis-label">
                      <span className="readout">0{i + 1} / 03</span>
                      <span className="axis-panel-rule" aria-hidden="true" />
                      Axis {a.letter}
                    </p>
                    <h2 className="axis-panel-title">
                      <span className="axis-panel-letter">{a.letter}</span> {a.verb}
                    </h2>
                    <ul className="axis-panel-links">
                      {a.links.map((l) => (
                        <li key={l.label}><Link to={l.to}>{l.label}</Link></li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}

            <div className="axis-panel axis-panel--team" data-beat="team" data-active="0" ref={(n) => { panels.current.team = n; }}>
              <div className="container">
                <p className="axis-team-line">One team on every axis.</p>
              </div>
            </div>

            <div className="axis-panel axis-panel--end" data-beat="end" data-active="0" ref={(n) => { panels.current.end = n; }}>
              <div className="container">
                <div className="axis-end-buttons">
                  <Link to="/contact" className="btn btn-primary" onClick={() => trackLead('home_film_form')}>
                    Get a fixed-price quote
                  </Link>
                  <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost axis-end-wa" onClick={() => trackLead('home_film_whatsapp')}>
                    <FontAwesomeIcon icon={faWhatsapp} /> WhatsApp 078 296 4786
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AxisFilm;
