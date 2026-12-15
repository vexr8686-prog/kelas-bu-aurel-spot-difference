// Original vector scenes for "Kelas Bu Aurel — Spot the Difference".
// Every picture is drawn with canvas shapes in code: no image files, no network.
// Each level paints the same scene twice; `variant` 0 is the original picture and
// variant 1 flips exactly the elements listed in the level's `differences`, whose
// hit-circles (panel coordinates, 560x470) are where a player may click.

export const PANEL_W = 560;
export const PANEL_H = 470;

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
function box(ctx, x, y, w, h, fill, r = 0) {
  ctx.fillStyle = fill;
  if (r > 0) { rr(ctx, x, y, w, h, r); ctx.fill(); } else ctx.fillRect(x, y, w, h);
}
function circ(ctx, x, y, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function ell(ctx, x, y, rx, ry, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
}
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); ctx.fill();
}
function line(ctx, x1, y1, x2, y2, stroke, w = 3) {
  ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function text(ctx, str, x, y, size, fill, align = 'center', weight = '700') {
  ctx.fillStyle = fill;
  ctx.font = `${weight} ${size}px "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
function book(ctx, x, y, w, h, cover, tilt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  box(ctx, -w / 2, -h / 2, w, h, cover, 3);
  box(ctx, -w / 2 + 4, -h / 2 + 4, w - 8, h - 8, '#fff8ea', 2);
  box(ctx, -w / 2, -h / 2, 6, h, 'rgba(0,0,0,0.18)', 3);
  line(ctx, -w / 2 + 12, -h / 4, w / 2 - 8, -h / 4, '#c9b48a', 2);
  line(ctx, -w / 2 + 12, 0, w / 2 - 8, 0, '#c9b48a', 2);
  line(ctx, -w / 2 + 12, h / 4, w / 2 - 14, h / 4, '#c9b48a', 2);
  ctx.restore();
}
function plant(ctx, x, y, s, pot, leaf) {
  tri(ctx, x - 16 * s, y, x + 16 * s, y, x + 11 * s, y + 26 * s, pot);
  box(ctx, x - 18 * s, y - 6 * s, 36 * s, 8 * s, pot, 3);
  for (const [dx, dy, r] of [[-14, -22, 13], [0, -34, 16], [14, -22, 13], [-6, -14, 11], [8, -14, 11]]) {
    ell(ctx, x + dx * s, y + dy * s, r * s, r * 0.72 * s, leaf);
  }
}
function clockFace(ctx, x, y, r, hourAngle, minAngle) {
  circ(ctx, x, y, r + 4, '#8a5a2b');
  circ(ctx, x, y, r, '#fffdf4');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(ctx, x + Math.sin(a) * (r - 6), y - Math.cos(a) * (r - 6), 2, '#8a5a2b');
  }
  line(ctx, x, y, x + Math.sin(hourAngle) * r * 0.5, y - Math.cos(hourAngle) * r * 0.5, '#332211', 4);
  line(ctx, x, y, x + Math.sin(minAngle) * r * 0.78, y - Math.cos(minAngle) * r * 0.78, '#332211', 3);
  circ(ctx, x, y, 3.5, '#c0392b');
}
function sun(ctx, x, y, r) {
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    line(ctx, x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4), x + Math.cos(a) * (r + 14), y + Math.sin(a) * (r + 14), '#f5a623', 4);
  }
  circ(ctx, x, y, r, '#ffd94d');
  circ(ctx, x - r * 0.35, y - r * 0.15, 2.6, '#8a5a00');
  circ(ctx, x + r * 0.35, y - r * 0.15, 2.6, '#8a5a00');
  ctx.strokeStyle = '#8a5a00'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(x, y + r * 0.1, r * 0.45, 0.25, Math.PI - 0.25); ctx.stroke();
}
function cloud(ctx, x, y, s, fill = '#ffffff') {
  ell(ctx, x, y, 34 * s, 16 * s, fill);
  ell(ctx, x - 22 * s, y + 5 * s, 22 * s, 12 * s, fill);
  ell(ctx, x + 24 * s, y + 5 * s, 24 * s, 13 * s, fill);
}
function flower(ctx, x, y, petal, center = '#ffd94d') {
  line(ctx, x, y + 8, x, y + 30, '#2e8b57', 3);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circ(ctx, x + Math.cos(a) * 8, y + Math.sin(a) * 8, 6.5, petal);
  }
  circ(ctx, x, y, 5, center);
}
function cat(ctx, x, y, fur, collar) {
  ell(ctx, x, y + 12, 26, 17, fur);                       // body
  circ(ctx, x - 20, y - 8, 16, fur);                      // head
  tri(ctx, x - 33, y - 18, x - 27, y - 34, x - 18, y - 20, fur);
  tri(ctx, x - 14, y - 21, x - 7, y - 35, x - 3, y - 17, fur);
  circ(ctx, x - 25, y - 10, 2.4, '#222'); circ(ctx, x - 14, y - 10, 2.4, '#222');
  tri(ctx, x - 22, y - 4, x - 17, y - 4, x - 19.5, y - 1, '#e77');
  ctx.strokeStyle = fur; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + 24, y + 16); ctx.quadraticCurveTo(x + 44, y + 8, x + 40, y - 14); ctx.stroke();
  if (collar) { ctx.strokeStyle = collar; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(x - 20, y - 4, 14, 0.5, Math.PI - 0.4); ctx.stroke();
    circ(ctx, x - 20, y + 10, 4, '#ffd94d'); }
}
function backpack(ctx, x, y, body, flap) {
  box(ctx, x - 24, y - 30, 48, 62, body, 14);
  box(ctx, x - 24, y - 30, 48, 24, flap, 12);
  box(ctx, x - 13, y + 2, 26, 22, flap, 6);
  ctx.strokeStyle = flap; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x, y - 30, 12, Math.PI, 0); ctx.stroke();
  circ(ctx, x, y - 12, 5, '#ffd94d');
}
function globe(ctx, x, y, r) {
  line(ctx, x, y + r, x, y + r + 16, '#8a5a2b', 5);
  box(ctx, x - 20, y + r + 14, 40, 7, '#8a5a2b', 3);
  circ(ctx, x, y, r, '#7ec8e3');
  ell(ctx, x - r * 0.4, y - r * 0.3, r * 0.34, r * 0.24, '#5cb85c');
  ell(ctx, x + r * 0.35, y + r * 0.25, r * 0.3, r * 0.36, '#5cb85c');
  ell(ctx, x + r * 0.45, y - r * 0.45, r * 0.2, r * 0.15, '#5cb85c');
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y, r * 0.55, r, 0, 0, Math.PI * 2); ctx.stroke();
  line(ctx, x - r, y, x + r, y, 'rgba(255,255,255,0.55)', 2);
}

// ---------------------------------------------------------------- Level 1: classroom
function drawClassroom(ctx, v) {
  box(ctx, 0, 0, PANEL_W, 330, '#fdf3d8');                 // wall
  box(ctx, 0, 330, PANEL_W, 140, '#e8b877');               // floor
  for (let i = 0; i < 6; i++) line(ctx, 0, 352 + i * 22, PANEL_W, 352 + i * 22, 'rgba(138,90,43,0.25)', 2);
  // window with sky
  box(ctx, 36, 36, 150, 150, '#8a5a2b', 8);
  box(ctx, 46, 46, 130, 130, '#bfe3ff', 4);
  if (v === 0) sun(ctx, 88, 92, 22); else { circ(ctx, 88, 92, 20, '#f4f1de'); circ(ctx, 98, 84, 16, '#bfe3ff'); }
  cloud(ctx, 140, 78, 0.7);
  if (v === 0) cloud(ctx, 92, 140, 0.55);                  // diff: extra cloud
  line(ctx, 111, 46, 111, 176, '#8a5a2b', 6); line(ctx, 46, 111, 176, 111, '#8a5a2b', 6);
  // blackboard
  box(ctx, 220, 40, 300, 150, '#8a5a2b', 8);
  box(ctx, 230, 50, 280, 130, '#2f5d50', 4);
  text(ctx, v === 0 ? '2 + 3 = 5' : '2 + 3 = 6', 302, 92, 30, '#ffffff');
  text(ctx, 'ABC abc', 452, 92, 25, '#ffe9a8');
  text(ctx, 'Read every day!', 370, 142, 24, '#cfe8dd');
  box(ctx, 240, 196, 260, 8, '#a9713d', 3);
  box(ctx, 470, 188, 26, 8, '#ffffff', 3);                 // chalk
  if (v === 0) box(ctx, 262, 186, 30, 10, '#e77', 3);      // diff: eraser missing
  // clock
  clockFace(ctx, 370, 266, 28, v === 0 ? (9 / 12) * Math.PI * 2 : (3 / 12) * Math.PI * 2, 0);
  // bunting
  for (let i = 0; i < 7; i++) {
    const x = 52 + i * 72, y = 214 + Math.sin(i * 1.1) * 6;
    const colors = ['#e74c3c', '#f5a623', '#2ecc71', '#3498db', '#9b59b6', '#e77', '#1abc9c'];
    const c = (v === 1 && i === 3) ? '#f5a623' : colors[i];   // diff: flag colour
    tri(ctx, x, y, x + 34, y, x + 17, y + 30, c);
  }
  line(ctx, 40, 210, 530, 210, 'rgba(138,90,43,0.5)', 2);
  // teacher desk
  box(ctx, 60, 356, 240, 18, '#a9713d', 4);
  box(ctx, 72, 374, 18, 74, '#8a5a2b'); box(ctx, 270, 374, 18, 74, '#8a5a2b');
  book(ctx, 120, 338, 44, 34, v === 0 ? '#c0392b' : '#2471a3', -0.06);  // diff: book colour
  // apple on desk
  if (v === 0) { circ(ctx, 196, 340, 13, '#e74c3c'); line(ctx, 196, 328, 200, 318, '#6b4423', 3);
    ell(ctx, 208, 322, 8, 4.5, '#2ecc71'); }
  else { ell(ctx, 196, 342, 15, 12, '#f5a623'); line(ctx, 196, 330, 196, 320, '#6b4423', 3); } // diff: orange
  plant(ctx, 262, 330, 0.85, '#c96f4a', '#2e8b57');
  // student desk + backpack
  box(ctx, 360, 376, 150, 16, '#a9713d', 4);
  box(ctx, 372, 392, 16, 56, '#8a5a2b'); box(ctx, 482, 392, 16, 56, '#8a5a2b');
  book(ctx, 412, 360, 40, 30, '#2e8b57', 0.05);
  line(ctx, 468, 348, 484, 368, '#f5a623', 6);             // pencil
  backpack(ctx, 530, 420, v === 0 ? '#9b59b6' : '#16a085', '#5b2c6f'); // diff: backpack colour
  // cat under window
  cat(ctx, 120, 428, '#f39c5a', v === 0 ? '#c0392b' : null);  // diff: collar missing
  // rug
  ell(ctx, 300, 452, 130, 16, 'rgba(192,57,43,0.35)');
  ell(ctx, 300, 452, 92, 11, 'rgba(245,166,35,0.4)');
}

// ---------------------------------------------------------------- Level 2: school garden
function drawGarden(ctx, v) {
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#8fd0f5'); sky.addColorStop(1, '#dff4ff');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, PANEL_W, 300);
  box(ctx, 0, 300, PANEL_W, 170, '#7ec850');
  ell(ctx, 90, 330, 180, 34, '#8fd45e'); ell(ctx, 470, 345, 190, 38, '#8fd45e');
  sun(ctx, 70, 66, 30);
  cloud(ctx, 210, 60, 1); cloud(ctx, 420, 44, 0.8);
  if (v === 0) cloud(ctx, 330, 104, 0.6);                  // diff: cloud missing
  // rainbow
  const bands = ['#e74c3c', '#f5a623', '#ffd94d', '#2ecc71', '#3498db'];
  bands.forEach((c, i) => {
    ctx.strokeStyle = c; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(470, 300, 118 - i * 10, Math.PI, Math.PI * 1.62); ctx.stroke();
  });
  // school house
  box(ctx, 150, 190, 180, 120, '#fdf3d8');
  tri(ctx, 136, 192, 344, 192, 240, 118, '#c0392b');
  box(ctx, 222, 252, 38, 58, '#8a5a2b', 4);
  circ(ctx, 252, 282, 3.5, '#ffd94d');
  box(ctx, 168, 216, 40, 40, '#bfe3ff', 4); box(ctx, 274, 216, 40, 40, '#bfe3ff', 4);
  line(ctx, 188, 216, 188, 256, '#8a5a2b', 4); line(ctx, 294, 216, 294, 256, '#8a5a2b', 4);
  // flag on roof
  line(ctx, 240, 118, 240, 76, '#8a5a2b', 4);
  tri(ctx, 240, 76, 240, 96, 272, 86, v === 0 ? '#e74c3c' : '#2471a3'); // diff: flag colour
  // tree with apples
  box(ctx, 66, 268, 22, 92, '#8a5a2b', 6);
  circ(ctx, 77, 216, 58, '#2e8b57'); circ(ctx, 40, 248, 38, '#35a065'); circ(ctx, 116, 248, 38, '#35a065');
  const apples = [[58, 200], [96, 190], [80, 236], [44, 252], [112, 254]];
  apples.forEach(([x, y], i) => { if (!(v === 1 && i === 2)) circ(ctx, x, y, 8, '#e74c3c'); }); // diff: apple missing
  // fence
  for (let i = 0; i < 9; i++) {
    const x = 356 + i * 24;
    box(ctx, x, 316, 13, 52, '#ffffff', 3); tri(ctx, x, 316, x + 13, 316, x + 6.5, 304, '#ffffff');
  }
  box(ctx, 350, 330, 212, 8, '#f0e6d2'); box(ctx, 350, 350, 212, 8, '#f0e6d2');
  // path
  tri(ctx, 228, 310, 256, 310, 292, 470, '#e8d8ae'); tri(ctx, 228, 310, 196, 470, 292, 470, '#e8d8ae');
  ell(ctx, 240, 356, 22, 7, '#d9c48f'); ell(ctx, 238, 404, 28, 8, '#d9c48f'); ell(ctx, 240, 448, 34, 9, '#d9c48f');
  // flowers row
  const petals = ['#e77', '#9b59b6', '#f5a623', '#e74c3c', '#ffffff', '#e77', '#9b59b6'];
  petals.forEach((c, i) => {
    const x = 40 + i * 34, y = 402 + (i % 2) * 22;
    flower(ctx, x, y, (v === 1 && i === 4) ? '#3498db' : c);   // diff: flower colour
  });
  flower(ctx, 452, 420, '#e77'); flower(ctx, 492, 438, '#f5a623'); flower(ctx, 414, 442, '#9b59b6');
  // watering can
  if (v === 0) {
    box(ctx, 316, 404, 44, 34, '#3498db', 6);
    tri(ctx, 316, 412, 292, 396, 316, 428, '#2e86c1');
    ctx.strokeStyle = '#2e86c1'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(360, 420, 14, -1.2, 1.2); ctx.stroke();
    box(ctx, 326, 394, 24, 10, '#2e86c1', 4);
  } else {
    box(ctx, 316, 404, 44, 34, '#e67e22', 6);              // diff: can colour
    tri(ctx, 316, 412, 292, 396, 316, 428, '#ca6f1e');
    ctx.strokeStyle = '#ca6f1e'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(360, 420, 14, -1.2, 1.2); ctx.stroke();
    box(ctx, 326, 394, 24, 10, '#ca6f1e', 4);
  }
  // butterfly / bee
  if (v === 0) {
    ell(ctx, 138, 142, 13, 9, '#9b59b6'); ell(ctx, 162, 142, 13, 9, '#bb8fce');
    ell(ctx, 150, 148, 4, 11, '#5b2c6f');
  } else {
    ell(ctx, 150, 144, 15, 11, '#ffd94d');                 // diff: bee instead
    box(ctx, 142, 134, 5, 20, '#332211'); box(ctx, 153, 134, 5, 20, '#332211');
    ell(ctx, 150, 130, 10, 6, 'rgba(255,255,255,0.8)');
  }
  // birds
  const bird = (x, y) => { ctx.strokeStyle = '#336'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x - 9, y, 9, Math.PI * 1.15, Math.PI * 1.95); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 9, y, 9, Math.PI * 1.05, Math.PI * 1.85); ctx.stroke(); };
  bird(300, 70); bird(356, 96);
  if (v === 0) bird(516, 58);                             // diff: bird missing
  // bench + cat
  box(ctx, 430, 380, 104, 10, '#a9713d', 3); box(ctx, 430, 356, 104, 9, '#a9713d', 3);
  box(ctx, 440, 390, 10, 26, '#8a5a2b'); box(ctx, 514, 390, 10, 26, '#8a5a2b');
  cat(ctx, 486, 344, '#95a5a6', '#2471a3');
  // sun hat on bench post? -> kite in sky right
  if (v === 1) {                                           // diff: kite appears
    tri(ctx, 500, 120, 528, 152, 500, 184, '#e74c3c');
    tri(ctx, 500, 120, 472, 152, 500, 184, '#f5a623');
    line(ctx, 500, 184, 486, 224, '#666', 2);
  }
}

// ---------------------------------------------------------------- Level 3: library corner
function drawLibrary(ctx, v) {
  box(ctx, 0, 0, PANEL_W, 350, '#f3e2c7');
  box(ctx, 0, 350, PANEL_W, 120, '#c98f5a');
  for (let i = 0; i < 5; i++) line(ctx, 0, 372 + i * 22, PANEL_W, 372 + i * 22, 'rgba(107,68,35,0.3)', 2);
  // bookshelf
  box(ctx, 34, 40, 300, 300, '#8a5a2b', 6);
  const shelfCols = [
    ['#c0392b', '#2471a3', '#2e8b57', '#f5a623', '#9b59b6', '#16a085', '#e77', '#c0392b'],
    ['#2471a3', '#e77', '#f5a623', '#c0392b', '#16a085', '#2e8b57', '#9b59b6', '#2471a3'],
    ['#2e8b57', '#9b59b6', '#c0392b', '#16a085', '#e77', '#f5a623', '#2471a3', '#2e8b57'],
  ];
  shelfCols.forEach((cols, row) => {
    const yBase = 128 + row * 88;
    box(ctx, 44, yBase, 280, 10, '#6b4423');
    cols.forEach((c, i) => {
      const x = 56 + i * 34, h = 62 + ((i * 7 + row * 3) % 3) * 6;
      let col = c;
      if (v === 1 && row === 0 && i === 2) col = '#ffd94d';        // diff: book colour
      if (v === 1 && row === 2 && i === 5) return;                  // diff: book missing
      const tilt = (row === 1 && i === 6) ? 0.16 : 0;
      ctx.save(); ctx.translate(x + 13, yBase); ctx.rotate(tilt);
      box(ctx, -13, -h, 26, h, col, 3);
      box(ctx, -13, -h + 10, 26, 5, 'rgba(255,255,255,0.5)');
      box(ctx, -13, -16, 26, 5, 'rgba(255,255,255,0.5)');
      ctx.restore();
    });
  });
  // ladder
  line(ctx, 352, 70, 392, 352, '#a9713d', 8); line(ctx, 392, 70, 432, 352, '#a9713d', 8);
  for (let i = 0; i < 6; i++) line(ctx, 358 + i * 6.4, 112 + i * 44, 398 + i * 6.4, 112 + i * 44, '#c98f5a', 6);
  // round window
  circ(ctx, 486, 104, 56, '#8a5a2b'); circ(ctx, 486, 104, 47, '#bfe3ff');
  if (v === 0) sun(ctx, 462, 84, 16); else { circ(ctx, 462, 84, 15, '#f4f1de'); circ(ctx, 471, 77, 12, '#bfe3ff'); } // diff
  cloud(ctx, 508, 126, 0.55);
  line(ctx, 486, 57, 486, 151, '#8a5a2b', 5); line(ctx, 439, 104, 533, 104, '#8a5a2b', 5);
  // reading lamp
  line(ctx, 486, 352, 486, 238, '#555', 6);
  ell(ctx, 486, 356, 30, 8, '#555');
  tri(ctx, 452, 238, 520, 238, 500, 196, v === 0 ? '#f5a623' : '#16a085'); // diff: shade colour
  tri(ctx, 452, 238, 520, 238, 486, 262, 'rgba(255,217,77,0.35)');
  circ(ctx, 486, 240, 7, '#fff3b0');
  // armchair
  box(ctx, 368, 292, 110, 66, '#7d3c98', 16);
  box(ctx, 356, 316, 30, 52, '#6c3483', 12); box(ctx, 460, 316, 30, 52, '#6c3483', 12);
  box(ctx, 382, 330, 82, 30, '#8e44ad', 10);
  if (v === 0) box(ctx, 398, 306, 34, 34, '#f5a623', 8);   // diff: cushion missing
  book(ctx, 446, 340, 38, 28, '#c0392b', -0.1);
  // globe on stand
  globe(ctx, 96, 398, 34);
  // stack of books on floor
  book(ctx, 196, 448, 62, 18, '#2471a3'); book(ctx, 196, 430, 54, 18, '#c0392b');
  if (v === 0) book(ctx, 196, 413, 46, 17, '#2e8b57');     // diff: top book missing
  // sleeping cat on rug
  ell(ctx, 330, 448, 96, 15, 'rgba(36,113,163,0.35)');
  ell(ctx, 330, 438, 40, 16, '#f39c5a');
  circ(ctx, 298, 432, 15, '#f39c5a');
  tri(ctx, 286, 422, 290, 408, 298, 420, '#f39c5a');
  tri(ctx, 300, 420, 308, 407, 312, 421, '#f39c5a');
  line(ctx, 290, 434, 298, 434, '#8a5a2b', 2.5); line(ctx, 302, 434, 310, 434, '#8a5a2b', 2.5);
  text(ctx, 'z', 276, 404, 20, '#7f8c8d'); text(ctx, 'z', 262, 388, 15, '#95a5a6');
  if (v === 1) text(ctx, 'Z', 292, 382, 24, '#7f8c8d');    // diff: extra Z
  // wall clock small
  clockFace(ctx, 372, 84, 26, (4 / 12) * Math.PI * 2, v === 0 ? 0 : Math.PI); // diff: minute hand
  // plant on shelf top
  plant(ctx, 300, 34, 0.7, '#2471a3', '#2e8b57');
}

export const LEVELS = [
  {
    id: 'classroom', name: 'Level 1 · Bu Aurel’s Classroom', draw: drawClassroom,
    differences: [
      { x: 88, y: 92, r: 40, label: 'The sun became the moon' },
      { x: 92, y: 140, r: 34, label: 'A small cloud vanished' },
      { x: 302, y: 92, r: 54, label: '2 + 3 now equals 6' },
      { x: 277, y: 191, r: 30, label: 'The board eraser is gone' },
      { x: 370, y: 266, r: 38, label: 'The clock shows a new hour' },
      { x: 270, y: 226, r: 32, label: 'One bunting flag changed colour' },
      { x: 120, y: 338, r: 36, label: 'The desk book changed colour' },
      { x: 196, y: 336, r: 30, label: 'The apple became an orange' },
      { x: 530, y: 420, r: 42, label: 'The backpack changed colour' },
      { x: 100, y: 428, r: 38, label: 'The cat lost its collar' },
    ],
  },
  {
    id: 'garden', name: 'Level 2 · The School Garden', draw: drawGarden,
    differences: [
      { x: 330, y: 104, r: 40, label: 'A cloud drifted away' },
      { x: 256, y: 86, r: 32, label: 'The school flag changed colour' },
      { x: 80, y: 236, r: 28, label: 'An apple fell from the tree' },
      { x: 176, y: 356, r: 34, label: 'The white flower turned blue' },
      { x: 330, y: 416, r: 44, label: 'The watering can changed colour' },
      { x: 150, y: 144, r: 36, label: 'The butterfly became a bee' },
      { x: 516, y: 58, r: 30, label: 'One bird flew away' },
      { x: 500, y: 152, r: 44, label: 'A kite appeared in the sky' },
    ],
  },
  {
    id: 'library', name: 'Level 3 · The Library Corner', draw: drawLibrary,
    differences: [
      { x: 124, y: 92, r: 34, label: 'A green book turned yellow' },
      { x: 243, y: 268, r: 34, label: 'A book is missing from the shelf' },
      { x: 462, y: 84, r: 34, label: 'The sun became the moon' },
      { x: 486, y: 218, r: 44, label: 'The lamp shade changed colour' },
      { x: 415, y: 323, r: 36, label: 'The cushion vanished' },
      { x: 196, y: 413, r: 38, label: 'The top book of the stack is gone' },
      { x: 292, y: 382, r: 30, label: 'The cat dreams louder — extra Z' },
      { x: 372, y: 84, r: 36, label: 'The clock’s minute hand moved' },
    ],
  },
];
