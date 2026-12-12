// Use the whole plate for pointing, and a real range for keyboard and VoiceOver.
// A transparent native range alone has an inconsistent drag hit area on iOS.
export function wireCompare(root, { cue = false } = {}) {
  const range = root.querySelector('input');
  const knob = root.querySelector('.knob');
  const left = root.querySelector('.compare-label.l');
  const right = root.querySelector('.compare-label.r');
  const small = !!root.closest('#player');
  let width = root.clientWidth;
  let percent = Number(range.value);
  let drag = null;

  function labels() {
    left.hidden = percent * width / 100 < (small ? 65 : 85);
    right.hidden = (100 - percent) * width / 100 < (small ? 118 : 145);
  }
  function setPosition(value) {
    percent = Math.max(0, Math.min(100, value));
    root.style.setProperty('--seam', percent + '%');
    const rounded = Math.round(percent);
    range.value = String(rounded);
    range.setAttribute('aria-valuetext', rounded + '% final, ' + (100 - rounded) + '% green screen');
    labels();
  }
  if (cue) desktopCue(root, () => percent, setPosition);

  range.addEventListener('input', () => setPosition(Number(range.value)));
  setPosition(percent);
  if (!small && 'ResizeObserver' in window) {
    new ResizeObserver(() => { width = root.clientWidth; labels(); }).observe(root);
  }

  function moveTo(x) {
    const position = x - drag.left - drag.offset;
    setPosition(100 * position / width);
  }
  root.addEventListener('pointerdown', event => {
    if (drag || !event.isPrimary || event.button !== 0) return;
    const box = root.getBoundingClientRect();
    if (!box.width) return;
    width = box.width;
    const handle = knob.contains(event.target);
    const mouse = event.pointerType === 'mouse';
    const center = knob.getBoundingClientRect();
    drag = {
      id: event.pointerId, x: event.clientX, y: event.clientY, left: box.left,
      offset: handle ? event.clientX - center.left - center.width / 2 : 0,
      handle, horizontal: mouse
    };
    root.setPointerCapture(event.pointerId);
    if (mouse) {
      range.focus({preventScroll: true});
      if (!handle) moveTo(event.clientX);
    }
  });
  root.addEventListener('pointermove', event => {
    if (event.pointerId !== drag?.id) return;
    if (!drag.horizontal) {
      // Wait for intent on the image. A vertical swipe must scroll the page
      // without first moving the divider to the finger's starting position.
      const dx = Math.abs(event.clientX - drag.x);
      const dy = Math.abs(event.clientY - drag.y);
      if (Math.max(dx,dy) < 4) return;
      if (!drag.handle && dy > dx) { drag = null; return; }
      drag.horizontal = true;
    }
    moveTo(event.clientX);
  });
  root.addEventListener('pointerup', event => {
    if (event.pointerId !== drag?.id) return;
    const dx = Math.abs(event.clientX - drag.x);
    const dy = Math.abs(event.clientY - drag.y);
    if ((drag.horizontal || dx >= dy || dy < 4) && (!drag.handle || dx > 0)) {
      moveTo(event.clientX);
    }
    drag = null;
  });
  for (const name of ['pointercancel', 'lostpointercapture']) {
    root.addEventListener(name, event => {
      if (event.pointerId === drag?.id) drag = null;
    });
  }
}

// The one-time hint is desktop-only. Touchscreens, narrow windows and
// reduced-motion users always get a stationary divider.
function desktopCue(root, position, setPosition) {
  const desktop = matchMedia('(min-width: 821px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  if (!desktop.matches || navigator.maxTouchPoints > 0 || !('IntersectionObserver' in window)) return;
  let stopped = false, frame;
  const stop = () => {
    stopped = true;
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
  const observer = new IntersectionObserver(entries => {
    if (stopped || !entries.some(e => e.isIntersecting && e.intersectionRatio >= .5)) return;
    observer.disconnect();
    root.querySelector('.master').decode().then(() => {
      if (stopped || !desktop.matches) return;
      const from = position();
      let start;
      function sweep(time) {
        if (stopped || !desktop.matches) return;
        start ??= time;
        const progress = Math.min((time - start) / 1350, 1);
        const mix = progress < .4 ? progress / .4 : (1 - progress) / .6;
        setPosition(from + 18 * (.5 - .5 * Math.cos(Math.PI * mix)));
        if (progress < 1) frame = requestAnimationFrame(sweep);
      }
      frame = requestAnimationFrame(sweep);
    }).catch(() => {});
  }, {threshold: .5});
  for (const name of ['pointerdown', 'keydown', 'input', 'focusin']) {
    root.addEventListener(name, stop, {capture:true, once:true});
  }
  observer.observe(root);
}
