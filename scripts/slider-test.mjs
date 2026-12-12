import test from 'node:test';
import assert from 'node:assert/strict';
import { wireCompare } from '../src/premiere/compare.js';

function fixture(t, cue = false) {
  const events = new Map(), style = {}, left = {}, right = {};
  const range = Object.assign(new EventTarget(), {
    value: '51',
    focus() { this.focused = true; },
    setAttribute(key, value) { this[key] = value; }
  });
  const knob = {
    contains: target => target === knob,
    getBoundingClientRect: () => ({ left: 20 + 4 * Number(range.value) - 22, width: 44 })
  };
  const root = {
    clientWidth: 400,
    getBoundingClientRect: () => ({ left: 20, width: 400 }),
    closest: () => null,
    querySelector: key => ({ input: range, '.knob': knob, '.compare-label.l': left, '.compare-label.r': right })[key],
    style: { setProperty(key, value) { style[key] = value; } },
    addEventListener(type, fn) { events.set(type, [...(events.get(type) || []), fn]); },
    setPointerCapture(id) { this.captured = id; }
  };
  const globals = {
    window: globalThis,
    matchMedia: () => ({ matches: true }), // A hybrid device can report a fine pointer.
    navigator: { maxTouchPoints: 5 },
    IntersectionObserver: class { observe() { assert.fail('Touch screens must not auto-sweep'); } }
  };
  for (const [key, value] of Object.entries(globals)) {
    const prior = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => prior ? Object.defineProperty(globalThis, key, prior) : delete globalThis[key]);
  }
  wireCompare(root, { cue });
  function send(type, x, y = 0, overrides = {}) {
    const event = { pointerType: 'touch', isPrimary: true, button: 0, pointerId: 1,
      clientX: x + 20, clientY: y, target: root, ...overrides };
    for (const fn of events.get(type) || []) fn(event);
  }
  function check(value) {
    assert.equal(style['--seam'], value + '%');
    assert.equal(range.value, String(value));
    assert.equal(range['aria-valuetext'], value + '% final, ' + (100 - value) + '% green screen');
  }
  return { send, check, root, range, knob, left, right };
}

test('touch moves in both directions and preserves the handle grab offset', t => {
  const { send, check, knob, root } = fixture(t);
  send('pointerdown', 214, 0, { target: knob });
  assert.equal(root.captured, 1);
  send('pointermove', 216); check(51);
  send('pointermove', 310); check(75);
  send('pointermove', 90); check(20);
  send('pointerup', 170); check(40);
});

test('vertical scrolling never jumps the split, tapping the plate does', t => {
  const { send, check } = fixture(t);
  send('pointerdown', 80); check(51);
  send('pointermove', 82, 20);
  send('pointermove', 320, 25);
  send('pointerup', 320, 25); check(51);
  send('pointerdown', 80);
  send('pointerup', 80); check(20);
});

for (const cancel of ['pointercancel', 'lostpointercapture']) {
  test(cancel + ' ends the gesture and allows a new one', t => {
    const { send, check } = fixture(t);
    send('pointerdown', 100);
    send('pointermove', 160);
    send(cancel, 160);
    send('pointermove', 300); send('pointerup', 300); check(40);
    send('pointerdown', 200); send('pointerup', 200); check(50);
  });
}

test('ignore other fingers and clamp the divider to both edges', t => {
  const { send, check, left, right } = fixture(t);
  send('pointerdown', 200);
  send('pointermove', 280, 0, { pointerId: 2 }); check(51);
  send('pointermove', -25); check(0);
  assert.ok(left.hidden && !right.hidden);
  send('pointerup', 440); check(100);
  assert.ok(!left.hidden && right.hidden);
});

test('mouse focuses the keyboard control, native range input updates CSS and VoiceOver text', t => {
  const { send, check, range } = fixture(t);
  send('pointerdown', 120, 0, { pointerType: 'mouse' });
  assert.equal(range.focused, true);
  check(30);
  send('pointerup', 120, 0, { pointerType: 'mouse' });
  range.value = '31';
  range.dispatchEvent(new Event('input'));
  check(31);
});

test('no automatic movement on a touch device even with a fine pointer', t => {
  fixture(t, true).check(51);
});
