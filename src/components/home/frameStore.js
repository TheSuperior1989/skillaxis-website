// Loads and serves the frames of the scroll film.
//
// Still frames on a canvas rather than a <video>: seeking a video frame by frame is the weak spot of phone
// browsers, pictures scrub the same everywhere.
//
// Memory stays flat: every frame is fetched once and kept compressed; only the frames around the playhead are
// held decoded, and frames far from it are dropped again.
//
// It feels fast: frames arrive coarse to fine (every 16th, 8th, 4th, 2nd, then all), with the last frame in the
// first tier, so the whole film can be scrubbed roughly at once and sharpens in place. The frames nearest the
// playhead always jump the queue. Six fetches run at a time.

const PARALLEL = 6;

export class FrameStore {
  constructor(base, count) {
    this.base = base;
    this.count = count;
    this.loaded = 0;
    this.firstTier = Math.ceil(count / 16) + 1;
    this.onProgress = null;
    this.blobs = new Array(count).fill(null);
    this.decoded = new Map();
    this.decoding = new Set();
    this.queue = [];
    this.fetching = 0;
    this.dead = false;
    this.focusAt = 0;
  }

  url(i) {
    return `${this.base}${String(i).padStart(3, '0')}.webp`;
  }

  start() {
    const seen = new Set();
    for (const step of [16, 8, 4, 2, 1]) {
      for (let i = 0; i < this.count; i += step) {
        if (!seen.has(i)) {
          seen.add(i);
          this.queue.push(i);
        }
      }
    }
    // the last frame is the payoff: it comes right after the first
    this.queue.splice(1, 0, ...this.queue.splice(this.queue.indexOf(this.count - 1), 1));
    this.pump();
  }

  pump() {
    while (!this.dead && this.fetching < PARALLEL && this.queue.length) {
      const i = this.queue.shift();
      this.fetching++;
      fetch(this.url(i))
        .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
        .then((b) => {
          if (this.dead) return;
          this.blobs[i] = b;
          this.loaded++;
          if (this.onProgress) this.onProgress(this.loaded, this.count);
          if (Math.abs(i - this.focusAt) <= 2) this.decode(i);
        })
        .catch(() => {
          /* a missing frame is skipped: the nearest one is shown instead */
        })
        .finally(() => {
          this.fetching--;
          this.pump();
        });
    }
  }

  decode(i) {
    const blob = this.blobs[i];
    if (!blob || this.decoded.has(i) || this.decoding.has(i)) return;
    this.decoding.add(i);
    const done = (d) => {
      this.decoding.delete(i);
      if (!d) return;
      if (this.dead) {
        if (d.close) d.close();
        return;
      }
      this.decoded.set(i, d);
    };
    if (typeof createImageBitmap === 'function') {
      createImageBitmap(blob).then(done, () => done(null));
    } else {
      const img = new Image();
      const u = URL.createObjectURL(blob);
      img.onload = () => {
        URL.revokeObjectURL(u);
        done(img);
      };
      img.onerror = () => done(null);
      img.src = u;
    }
  }

  /** The frame on screen: decode around it, drop what is far, move the nearest downloads to the front. */
  focus(i, radius) {
    if (Math.abs(i - this.focusAt) > 6 && this.queue.length) {
      const near = [];
      const far = [];
      for (const q of this.queue) (Math.abs(q - i) <= 10 ? near : far).push(q);
      near.sort((a, b) => Math.abs(a - i) - Math.abs(b - i));
      this.queue = [...near, ...far];
    }
    this.focusAt = i;
    for (let d = 0; d <= radius; d++) {
      if (i + d < this.count) this.decode(i + d);
      if (d && i - d >= 0) this.decode(i - d);
    }
    if (this.decoded.size > radius * 2 + 12) {
      for (const [k, v] of this.decoded) {
        if (Math.abs(k - i) > radius + 4) {
          if (v.close) v.close();
          this.decoded.delete(k);
        }
      }
    }
  }

  /** The decoded frame closest to i (the exact one once it has arrived). */
  nearest(i) {
    for (let d = 0; d < this.count; d++) {
      const a = this.decoded.get(i - d);
      if (a) return { index: i - d, image: a };
      const b = this.decoded.get(i + d);
      if (b) return { index: i + d, image: b };
      if (d === 12) this.decodeClosest(i);
    }
    return null;
  }

  decodeClosest(i) {
    for (let d = 0; d < this.count; d++) {
      for (const j of [i - d, i + d]) {
        if (j >= 0 && j < this.count && this.blobs[j]) {
          this.decode(j);
          return;
        }
      }
    }
  }

  destroy() {
    this.dead = true;
    this.queue = [];
    for (const v of this.decoded.values()) if (v.close) v.close();
    this.decoded.clear();
  }
}
