// Kelas Bu Aurel — Spot the Difference
// A complete, original spot-the-difference game. Static files only, plays offline
// in a desktop browser, mouse + keyboard, original WebAudio sounds (no assets).
import { LEVELS, PANEL_W, PANEL_H } from './scenes.js';

const W = 1280, H = 800;
const PANEL_Y = 196;
const LEFT_X = 36, RIGHT_X = W - 36 - PANEL_W;
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = W; canvas.height = H;

// ------------------------------------------------------------------ sound (original, synthesized)
let audio = null, muted = false;
function tone(freq, dur, type = 'sine', gain = 0.12, delay = 0) {
  if (muted) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    const t = audio.currentTime + delay;
    const osc = audio.createOscillator(), g = audio.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g).connect(audio.destination);
    osc.start(t); osc.stop(t + dur);
  } catch { /* sound is optional */ }
}
const sfx = {
  found() { tone(660, 0.14); tone(880, 0.2, 'sine', 0.12, 0.09); },
  wrong() { tone(170, 0.22, 'triangle', 0.14); },
  hint() { tone(1046, 0.16, 'sine', 0.08); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.32, 'sine', 0.13, i * 0.13)); },
  click() { tone(440, 0.07, 'sine', 0.06); },
};

// ------------------------------------------------------------------ state
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const state = {
  screen: 'title',            // title | play | complete | finished
  level: 0,
  found: new Set(),
  score: 0, mistakes: 0, hints: 3, seconds: 0,
  message: '', messageUntil: 0,
  cursor: { x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  wrongMarks: [],             // {x,y,panel,until}
  hintMark: null,             // {index, until}
  paused: false,
  unlocked: LEVELS.length,    // all levels open: pick any, finish all three
  done: new Set(),
  totalScore: 0,
};
let lastTick = performance.now();

function startLevel(i) {
  state.level = i;
  state.found = new Set();
  state.mistakes = 0; state.hints = 3; state.seconds = 0;
  state.wrongMarks = []; state.hintMark = null; state.paused = false;
  state.screen = 'play';
  say(`Find ${LEVELS[i].differences.length} differences. Click either picture!`);
}
function remaining() { return LEVELS[state.level].differences.length - state.found.size; }
function say(msg, secs = 3.2) { state.message = msg; state.messageUntil = performance.now() + secs * 1000; }

function pick(panel, px, py) {
  if (state.screen !== 'play' || state.paused) return;
  const diffs = LEVELS[state.level].differences;
  const idx = diffs.findIndex((d, i) => !state.found.has(i) && Math.hypot(px - d.x, py - d.y) <= d.r);
  if (idx >= 0) {
    state.found.add(idx);
    state.score += 100;
    sfx.found();
    say(`Found it! ${diffs[idx].label}. ${remaining()} to go.`);
    if (remaining() === 0) completeLevel();
  } else {
    state.mistakes++;
    state.score = Math.max(0, state.score - 25);
    state.wrongMarks.push({ x: px, y: py, panel, until: performance.now() + 900 });
    sfx.wrong();
    say('Not there — keep looking, you can do it!', 1.8);
  }
}
function completeLevel() {
  const bonus = Math.max(0, 600 - Math.floor(state.seconds) * 2) + state.hints * 25;
  state.score += bonus;
  state.totalScore += state.score;
  state.done.add(state.level);
  state.screen = state.done.size === LEVELS.length ? 'finished' : 'complete';
  sfx.win();
}
function useHint() {
  if (state.screen !== 'play' || state.paused || state.hints <= 0) return;
  const open = LEVELS[state.level].differences.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return;
  state.hints--;
  state.score = Math.max(0, state.score - 50);
  state.hintMark = { index: open[Math.floor(Math.random() * open.length)], until: performance.now() + 1600 };
  sfx.hint();
  say('Hint: look inside the pulsing ring…', 1.8);
}

// ------------------------------------------------------------------ drawing helpers
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function box(x, y, w, h, fill, r = 0) { ctx.fillStyle = fill; if (r) { rr(x, y, w, h, r); ctx.fill(); } else ctx.fillRect(x, y, w, h); }
function text(str, x, y, size, fill, align = 'center', weight = '700') {
  ctx.fillStyle = fill; ctx.font = `${weight} ${size}px "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(str, x, y);
}
function ring(x, y, r, stroke, w = 5) {
  ctx.strokeStyle = stroke; ctx.lineWidth = w;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y, r + w / 2 + 1, 0, Math.PI * 2); ctx.stroke();
}
const buttons = [];
function button(id, x, y, w, h, label, fill = '#8a5a2b', size = 20) {
  buttons.push({ id, x, y, w, h });
  box(x, y, w, h, fill, 12);
  box(x, y, w, h / 2, 'rgba(255,255,255,0.14)', 12);
  text(label, x + w / 2, y + h / 2 + 1, size, '#ffffff');
}
function fmtTime(s) { return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; }

function drawPanel(x, variant, label) {
  ctx.save();
  rr(x - 6, PANEL_Y - 6, PANEL_W + 12, PANEL_H + 12, 18);
  ctx.fillStyle = '#8a5a2b'; ctx.fill();
  rr(x, PANEL_Y, PANEL_W, PANEL_H, 12); ctx.clip();
  ctx.translate(x, PANEL_Y);
  LEVELS[state.level].draw(ctx, variant);
  // found markers on both pictures
  for (const i of state.found) {
    const d = LEVELS[state.level].differences[i];
    ring(d.x, d.y, Math.min(d.r, 44), '#22aa55', 5);
    text('✓', d.x + Math.min(d.r, 44) * 0.72, d.y - Math.min(d.r, 44) * 0.72, 22, '#22aa55');
  }
  if (state.hintMark && performance.now() < state.hintMark.until) {
    const d = LEVELS[state.level].differences[state.hintMark.index];
    const pulse = 34 + Math.sin(performance.now() / 130) * 7;
    ring(d.x, d.y, pulse, '#f39c12', 5);
  }
  for (const m of state.wrongMarks) {
    if (m.panel !== variant || performance.now() > m.until) continue;
    ctx.strokeStyle = '#e74c3c'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 14, m.y - 14); ctx.lineTo(m.x + 14, m.y + 14);
    ctx.moveTo(m.x + 14, m.y - 14); ctx.lineTo(m.x - 14, m.y + 14);
    ctx.stroke();
  }
  if (state.cursor.visible && variant === 1 && state.screen === 'play') {
    const { x: cx, y: cy } = state.cursor;
    ring(cx, cy, 20, '#2471a3', 3);
    ctx.strokeStyle = '#2471a3'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 28, cy); ctx.lineTo(cx - 10, cy); ctx.moveTo(cx + 10, cy); ctx.lineTo(cx + 28, cy);
    ctx.moveTo(cx, cy - 28); ctx.lineTo(cx, cy - 10); ctx.moveTo(cx, cy + 10); ctx.lineTo(cx, cy + 28);
    ctx.stroke();
  }
  ctx.restore();
  text(label, x + PANEL_W / 2, PANEL_Y - 26, 19, '#6b4423');
}

function drawHud() {
  const level = LEVELS[state.level];
  text('Kelas Bu Aurel — Spot the Difference', W / 2, 42, 38, '#5b3a17');
  text(level.name, W / 2, 84, 23, '#8a5a2b');
  // stat pills
  const pills = [
    [`Found ${state.found.size} / ${level.differences.length}`, '#2e8b57'],
    [`${remaining()} remaining`, '#c0392b'],
    [`Time ${fmtTime(state.seconds)}`, '#2471a3'],
    [`★ ${state.score}`, '#b7950b'],
    [`✗ ${state.mistakes}`, '#7f8c8d'],
  ];
  let x = W / 2 - 430;
  for (const [label, color] of pills) {
    box(x, 104, 164, 40, color, 20);
    text(label, x + 82, 125, 20, '#ffffff');
    x += 176;
  }
  // progress dots
  level.differences.forEach((_, i) => {
    const dx = W / 2 + (i - (level.differences.length - 1) / 2) * 30;
    ctx.fillStyle = state.found.has(i) ? '#22aa55' : '#d5c4a3';
    ctx.beginPath(); ctx.arc(dx, 164, 9, 0, Math.PI * 2); ctx.fill();
    if (state.found.has(i)) text('✓', dx, 165, 13, '#fff');
  });
}

function drawFooter() {
  const y = PANEL_Y + PANEL_H + 34;
  if (performance.now() < state.messageUntil && state.message) {
    text(state.message, W / 2, y, 24, '#5b3a17');
  } else {
    text('Click a difference in either picture · Arrow keys + Enter work too · H = hint · R = restart · M = sound',
      W / 2, y, 19, '#8a7a5f', 'center', '600');
  }
  button('hint', 36, H - 62, 210, 46, `Hint (${state.hints} left)`, state.hints > 0 ? '#b7950b' : '#b8ab90');
  button('restart', 262, H - 62, 170, 46, '↻ Restart', '#7f8c8d');
  LEVELS.forEach((l, i) => {
    const label = `${state.done.has(i) ? '✓ ' : ''}Level ${i + 1}`;
    button(`level${i}`, 448 + i * 150, H - 62, 138, 46, label, i === state.level ? '#2e8b57' : '#a9713d');
  });
  button('pause', W - 262, H - 62, 104, 46, state.paused ? '▶ Play' : '|| Pause', '#2471a3');
  button('mute', W - 142, H - 62, 106, 46, muted ? 'Muted' : 'Sound on', '#7d3c98');
}

function drawTitle() {
  text('📚', W / 2, 120, 84, '#5b3a17');
  text('Kelas Bu Aurel', W / 2, 212, 72, '#5b3a17');
  text('SPOT THE DIFFERENCE', W / 2, 272, 40, '#c0392b');
  text('Two pictures look almost the same… but not quite!', W / 2, 330, 26, '#6b4423', 'center', '600');
  text('Click every difference you can find in the classroom, the school garden', W / 2, 372, 23, '#6b4423', 'center', '600');
  text('and the library corner. Fewer mistakes and faster eyes earn more stars.', W / 2, 404, 23, '#6b4423', 'center', '600');
  LEVELS.forEach((l, i) => {
    button(`level${i}`, W / 2 - 330 + i * 230, 452, 210, 64, `▶ Level ${i + 1}`, ['#2e8b57', '#2471a3', '#7d3c98'][i], 24);
    text(l.name.split('· ')[1], W / 2 - 225 + i * 230, 540, 19, '#8a5a2b');
    text(`${l.differences.length} differences`, W / 2 - 225 + i * 230, 566, 17, '#a08b6d', 'center', '600');
  });
  text('Mouse: click either picture · Keyboard: arrow keys move the ring, Enter marks · H hint · R restart · M sound',
    W / 2, 640, 19, '#8a7a5f', 'center', '600');
  text('An original game drawn entirely in code — plays offline, no downloads.', W / 2, 716, 18, '#b3a284', 'center', '600');
}

function drawComplete(finished) {
  drawHud(); drawPanel(LEFT_X, 0, 'Original'); drawPanel(RIGHT_X, 1, 'Spot the changes'); drawFooter();
  box(0, 0, W, H, 'rgba(51,34,17,0.45)');
  box(W / 2 - 330, 218, 660, 330, '#fff8ea', 24);
  ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 5; rr(W / 2 - 330, 218, 660, 330, 24); ctx.stroke();
  text(finished ? '★ All three levels complete!' : '★ Level complete!', W / 2, 282, 42, '#5b3a17');
  text(finished ? 'Bu Aurel is proud of your sharp eyes.' : 'Every difference found — well done!', W / 2, 330, 23, '#6b4423', 'center', '600');
  text(`Time ${fmtTime(state.seconds)}   ·   Mistakes ${state.mistakes}   ·   Hints left ${state.hints}`, W / 2, 382, 23, '#6b4423');
  text(`★ Score ${finished ? state.totalScore : state.score}`, W / 2, 430, 34, '#b7950b');
  if (!finished && state.level < LEVELS.length - 1) {
    button('next', W / 2 - 230, 468, 210, 56, 'Next level ▶', '#2e8b57', 23);
    button('again', W / 2 + 20, 468, 210, 56, '↻ Play again', '#a9713d', 23);
  } else {
    button('again', W / 2 - 115, 468, 230, 56, '↻ Play again', '#2e8b57', 23);
  }
}

function draw() {
  buttons.length = 0;
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#fff7e8'); bg.addColorStop(1, '#ffe9c4');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  if (state.screen === 'title') { drawTitle(); return; }
  if (state.screen === 'complete') { drawComplete(false); return; }
  if (state.screen === 'finished') { drawComplete(true); return; }
  drawHud();
  drawPanel(LEFT_X, 0, 'Original');
  drawPanel(RIGHT_X, 1, 'Spot the changes');
  drawFooter();
  if (state.paused) {
    box(0, 0, W, H, 'rgba(51,34,17,0.45)');
    text('|| Paused', W / 2, H / 2 - 20, 54, '#ffffff');
    text('Press P or the Play button to continue', W / 2, H / 2 + 34, 23, '#ffe9c4', 'center', '600');
  }
}

function frame(now) {
  const dt = Math.min(0.1, (now - lastTick) / 1000);
  lastTick = now;
  if (state.screen === 'play' && !state.paused && !shot) state.seconds += dt;
  draw();
  requestAnimationFrame(frame);
}

// ------------------------------------------------------------------ input
function toGame(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
}
canvas.addEventListener('pointerdown', (e) => {
  const p = toGame(e);
  for (const b of buttons) {
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { press(b.id); return; }
  }
  if (state.screen !== 'play') return;
  if (p.y >= PANEL_Y && p.y <= PANEL_Y + PANEL_H) {
    if (p.x >= LEFT_X && p.x <= LEFT_X + PANEL_W) pick(0, p.x - LEFT_X, p.y - PANEL_Y);
    else if (p.x >= RIGHT_X && p.x <= RIGHT_X + PANEL_W) pick(1, p.x - RIGHT_X, p.y - PANEL_Y);
  }
});
function press(id) {
  sfx.click();
  if (id === 'hint') useHint();
  else if (id === 'restart' || id === 'again') { state.score = 0; startLevel(state.level); }
  else if (id === 'next') { state.score = 0; startLevel(Math.min(LEVELS.length - 1, state.level + 1)); }
  else if (id === 'pause') state.paused = !state.paused;
  else if (id === 'mute') muted = !muted;
  else if (id.startsWith('level')) { state.score = 0; startLevel(Number(id.slice(5))); }
}
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  const step = e.shiftKey ? 36 : 14;
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
  if (state.screen === 'title' && ['1', '2', '3'].includes(k)) { startLevel(Number(k) - 1); return; }
  if (k === 'm') { muted = !muted; return; }
  if (state.screen !== 'play') {
    if (k === 'enter' && state.screen !== 'title') press(state.screen === 'complete' && state.level < 2 ? 'next' : 'again');
    return;
  }
  state.cursor.visible = true;
  if (k === 'arrowleft' || k === 'a') state.cursor.x = Math.max(0, state.cursor.x - step);
  else if (k === 'arrowright' || k === 'd') state.cursor.x = Math.min(PANEL_W, state.cursor.x + step);
  else if (k === 'arrowup' || k === 'w') state.cursor.y = Math.max(0, state.cursor.y - step);
  else if (k === 'arrowdown' || k === 's') state.cursor.y = Math.min(PANEL_H, state.cursor.y + step);
  else if (k === 'enter' || k === ' ') pick(1, state.cursor.x, state.cursor.y);
  else if (k === 'h') useHint();
  else if (k === 'r') { state.score = 0; startLevel(state.level); }
  else if (k === 'p') state.paused = !state.paused;
  else if (['1', '2', '3'].includes(k)) { state.score = 0; startLevel(Number(k) - 1); }
});

// ------------------------------------------------------------------ screenshot staging (?shot=…)
// Deterministic scenes for the entry screenshots: real game state, staged the way
// a short real session would reach it (some found, several still remaining).
if (shot) {
  const lvl = Math.min(LEVELS.length - 1, Math.max(0, Number(params.get('level') || 1) - 1));
  if (shot === 'title') {
    state.screen = 'title';
  } else {
    startLevel(lvl);
    const foundCount = shot === 'complete' ? LEVELS[lvl].differences.length
      : Math.min(LEVELS[lvl].differences.length - 3, Math.max(0, Number(params.get('found') || 3)));
    for (let i = 0; i < foundCount; i++) state.found.add(i);
    state.score = foundCount * 100 - 25;
    state.mistakes = 1;
    state.seconds = 74;
    state.message = ''; state.messageUntil = 0;
    if (shot === 'complete') {
      state.done.add(lvl);
      state.screen = 'complete';
    }
  }
}

requestAnimationFrame(frame);
