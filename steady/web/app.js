// Entry point for every Steady web page: brings its tool to life, and shows the
// visitor's own store in the header on a phone.

import { initMetronome } from './metronome.js';
import { initTap } from './tap.js';
import { initTuner } from './tuner.js';
import { initPoly } from './poly.js';
import { loadPrefs } from './prefs.js';

const body = document.body;
const controllers = {};
const INIT = { metronome: initMetronome, tap: initTap, tuner: initTuner, poly: initPoly };
const active = body.dataset.tool;

const api = { prefs: loadPrefs() };

for (const panel of document.querySelectorAll('.panel')) {
  const id = panel.dataset.panel;
  controllers[id] = INIT[id](panel, api);
}

controllers[active]?.activate();

// Space starts and stops whatever is on screen, unless focus is on something
// space already means something to.
document.addEventListener('keydown', (e) => {
  if (e.key !== ' ' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.target.closest('button, a, input, select, textarea, [role="slider"], [contenteditable]')) return;
  const c = controllers[active];
  if (c && c.toggle) { e.preventDefault(); c.toggle(); }
});

// On a phone the header has the visitor's own store. Both are in the card.
const ua = navigator.userAgent;
const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
const mine = ios ? 'ios' : /Android/.test(ua) ? 'android' : null;
const top = document.querySelector('.topstore');
if (top && mine) {
  for (const b of top.querySelectorAll('.badge')) b.hidden = b.dataset.store !== mine;
  top.hidden = false;
}

window.steady = { controllers };
