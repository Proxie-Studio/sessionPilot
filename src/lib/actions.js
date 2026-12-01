// Svelte actions that replace the imperative main.js from the HTML version.

let io;
function observer() {
  if (typeof IntersectionObserver === 'undefined') return null;
  io ??= new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  return io;
}

/** Adds the `in` class once the element scrolls into view (drives all .reveal animations). */
export function reveal(node) {
  const o = observer();
  if (!o) return;
  o.observe(node);
  return { destroy: () => o.unobserve(node) };
}

/** Adds `in` on the next frames after mount (used for above-the-fold headlines). */
export function onLoadIn(node) {
  requestAnimationFrame(() => requestAnimationFrame(() => node.classList.add('in')));
}

/** Counts a number up when it first becomes visible. Keeps any non-digit suffix (e.g. "%"). */
export function countUp(node, to) {
  const suffix = node.textContent.replace(/[\d.]/g, '');
  const io2 = new IntersectionObserver(
    ([en], o) => {
      if (!en.isIntersecting) return;
      o.disconnect();
      const t0 = performance.now();
      (function step(t) {
        const p = Math.min(1, (t - t0) / 1400);
        node.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    },
    { threshold: 0.6 }
  );
  io2.observe(node);
  return { destroy: () => io2.disconnect() };
}

/**
 * Infinite horizontal marquee. `node` is the track; its children are cloned until
 * the track covers 2x the container, then it scrolls one "set" per `secs` seconds.
 * With `pauseOnHover` the scroll eases to a stop while hovered.
 */
export function marquee(node, { secs = 40, gap = 0, pauseOnHover = false } = {}) {
  const parent = node.parentElement;
  const orig = [...node.children];
  const fill = () => {
    while (node.scrollWidth < parent.clientWidth * 2 + 400)
      orig.forEach((n) => {
        const c = n.cloneNode(true);
        c.setAttribute('aria-hidden', 'true');
        node.appendChild(c);
      });
  };
  const loopW = () => {
    const g = gap || parseFloat(getComputedStyle(node).columnGap) || 0;
    return orig.reduce((w, n) => w + n.getBoundingClientRect().width + g, 0);
  };
  fill();
  let L = loopW();
  let x = 0,
    last = performance.now(),
    paused = false,
    speed = 1,
    raf;
  const onResize = () => {
    fill();
    L = loopW();
  };
  const enter = () => (paused = pauseOnHover);
  const leave = () => (paused = false);
  addEventListener('resize', onResize);
  parent.addEventListener('mouseenter', enter);
  parent.addEventListener('mouseleave', leave);
  (function tick(t) {
    const dt = (t - last) / 1000;
    last = t;
    speed += ((paused ? 0 : 1) - speed) * Math.min(1, dt * 6);
    x -= (L / secs) * dt * speed;
    if (-x >= L) x += L;
    node.style.transform = `translate3d(${x}px,0,0)`;
    raf = requestAnimationFrame(tick);
  })(last);
  return {
    destroy() {
      cancelAnimationFrame(raf);
      removeEventListener('resize', onResize);
      parent.removeEventListener('mouseenter', enter);
      parent.removeEventListener('mouseleave', leave);
    }
  };
}

/**
 * Segmented-control highlight: a white pill (the node's ::before) that glides to whichever
 * child has the `.on` class. Pass any value that changes with the selection (e.g. the index)
 * so the pill re-measures. Until measured, the static `.on` background is used as a fallback.
 */
export function pill(node, _key) {
  node.classList.add('pill-track');
  let raf;
  const set = () => {
    const el = node.querySelector('.on');
    if (!el) return;
    node.style.setProperty('--px', el.offsetLeft + 'px');
    node.style.setProperty('--pw', el.offsetWidth + 'px');
  };
  const arm = () => {
    set();
    // enable the transition only after the first measurement so it doesn't slide in from 0
    raf = requestAnimationFrame(() => (raf = requestAnimationFrame(() => node.classList.add('pill-ready'))));
  };
  arm();
  document.fonts?.ready.then(set);
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(set) : null;
  ro?.observe(node);
  return {
    update: () => requestAnimationFrame(set),
    destroy() {
      cancelAnimationFrame(raf);
      ro?.disconnect();
    }
  };
}

/**
 * Cursor spotlight: one delegated listener that feeds the pointer position (--mx/--my)
 * to whichever card matching `selector` is under the pointer. Returns a cleanup function.
 */
export function installSpotlight(selector) {
  if (typeof matchMedia === 'undefined' || !matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};
  let raf = 0, last;
  const apply = () => {
    raf = 0;
    const el = last.target.closest?.(selector);
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = last.clientX - r.left,
      y = last.clientY - r.top;
    el.style.setProperty('--mx', x + 'px');
    el.style.setProperty('--my', y + 'px');
    // gentle 3D tilt (only used by the cards that opt in via CSS)
    el.style.setProperty('--rx', ((0.5 - y / r.height) * 5).toFixed(2) + 'deg');
    el.style.setProperty('--ry', ((x / r.width - 0.5) * 5).toFixed(2) + 'deg');
  };
  const onMove = (e) => {
    last = e;
    raf ||= requestAnimationFrame(apply);
  };
  addEventListener('pointermove', onMove, { passive: true });
  return () => {
    removeEventListener('pointermove', onMove);
    cancelAnimationFrame(raf);
  };
}

/** Observe every not-yet-revealed element on the page (called after each navigation). */
export function observeAll(root = document) {
  const o = observer();
  if (!o) return;
  root
    .querySelectorAll('.reveal:not(.in), .ba .col:not(.in), .hero-panel:not(.in)')
    .forEach((el) => o.observe(el));
}

const fine = () => typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches;
const calm = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/**
 * Magnetic hover: elements matching `selector` lean a few pixels toward the pointer.
 * Uses the individual `translate` property so it composes with hover `transform`s.
 */
export function installMagnetic(selector, strength = 0.22) {
  if (!fine() || calm()) return () => {};
  let cur = null;
  const release = (el) => el && (el.style.translate = '');
  const onMove = (e) => {
    const el = e.target.closest?.(selector);
    if (el !== cur) release(cur), (cur = el);
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * strength;
    const dy = (e.clientY - (r.top + r.height / 2)) * strength * 1.4;
    el.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
  };
  addEventListener('pointermove', onMove, { passive: true });
  return () => {
    removeEventListener('pointermove', onMove);
    release(cur);
  };
}

/** A soft pill (the node's ::before) that glides under whichever direct nav link is hovered. */
export function hoverPill(node) {
  if (!fine()) return;
  const over = (e) => {
    const a = e.target.closest('a');
    if (!a || a.closest('.dd-menu')) return;
    const n = node.getBoundingClientRect(),
      r = a.getBoundingClientRect();
    node.style.setProperty('--hx', r.left - n.left + 'px');
    node.style.setProperty('--hw', r.width + 'px');
    node.classList.add('hp-on');
  };
  const out = () => node.classList.remove('hp-on');
  node.addEventListener('pointerover', over);
  node.addEventListener('pointerleave', out);
  return {
    destroy() {
      node.removeEventListener('pointerover', over);
      node.removeEventListener('pointerleave', out);
    }
  };
}

/**
 * Hero depth: feeds --px/--py (pointer, -1..1, eased) and --sy (0..1 scroll through the hero)
 * so CSS can drive parallax on the floating widgets, the video and the headline.
 */
export function heroFx(node) {
  if (calm()) return;
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0, live = true;
  const setScroll = () => {
    const r = node.getBoundingClientRect();
    node.style.setProperty('--sy', clamp(-r.top / r.height).toFixed(3));
  };
  const loop = () => {
    x += (tx - x) * 0.08;
    y += (ty - y) * 0.08;
    node.style.setProperty('--px', x.toFixed(3));
    node.style.setProperty('--py', y.toFixed(3));
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 && live ? requestAnimationFrame(loop) : 0;
  };
  const onMove = (e) => {
    const r = node.getBoundingClientRect();
    tx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
    ty = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
    node.style.setProperty('--gx', e.clientX - r.left + 'px');
    node.style.setProperty('--gy', e.clientY - r.top + 'px');
    raf ||= requestAnimationFrame(loop);
  };
  const onLeave = () => {
    tx = ty = 0;
    raf ||= requestAnimationFrame(loop);
  };
  setScroll();
  addEventListener('scroll', setScroll, { passive: true });
  if (fine()) {
    node.addEventListener('pointermove', onMove);
    node.addEventListener('pointerleave', onLeave);
  }
  return {
    destroy() {
      live = false;
      cancelAnimationFrame(raf);
      removeEventListener('scroll', setScroll);
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', onLeave);
    }
  };
}

/**
 * Scroll-lit text: children with class `.mw` gain `.lit` one by one as the block
 * travels up through the viewport (reading-pace reveal).
 */
export function litWords(node) {
  const words = [...node.querySelectorAll('.mw')];
  if (calm()) return words.forEach((w) => w.classList.add('lit'));
  let raf = 0, shown = -1;
  const update = () => {
    raf = 0;
    const r = node.getBoundingClientRect(),
      vh = innerHeight;
    const p = clamp((vh * 0.82 - r.top) / (r.height + vh * 0.3));
    const n = Math.round(p * words.length);
    if (n === shown) return;
    shown = n;
    words.forEach((w, i) => w.classList.toggle('lit', i < n));
  };
  const req = () => (raf ||= requestAnimationFrame(update));
  update();
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  return {
    destroy() {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', req);
      removeEventListener('resize', req);
    }
  };
}

/** Sets --p (0..1) as the node's top rises from the viewport bottom to ~25% from the top. */
export function scrollProgress(node) {
  if (calm()) return node.style.setProperty('--p', 1);
  let raf = 0;
  const update = () => {
    raf = 0;
    const r = node.getBoundingClientRect(),
      vh = innerHeight;
    node.style.setProperty('--p', clamp((vh - r.top) / (vh * 0.75)).toFixed(3));
  };
  const req = () => (raf ||= requestAnimationFrame(update));
  update();
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  return {
    destroy() {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', req);
      removeEventListener('resize', req);
    }
  };
}
