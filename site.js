'use strict';
const $ = q => document.querySelector(q), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- The opening: a file as a wall of tiles. A drawing of the idea, not the app's own code. ---- */
const cv = $('#tiles'), g = cv.getContext('2d'), PIECE = 8;
const F = {cols: 0, rows: 0, size: 28, have: [], jobs: [], on: true, wait: 0, tries: 0, end: false, note: ''};
const noise = i => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
const sent = p => { $('#say').textContent !== p && ($('#say').textContent = p); };
const server = () => $('[name=server]:checked').value;
const asked = () => +$('#n').value;
const allowed = () => server() === 'one' ? 1 : server() === 'busy' ? Math.min(3, asked()) : asked();

// The finished picture: rippled water, a white arrow and the tray it lands in.
function colour(c, r) {
  const mid = F.cols / 2 - .5, x = Math.abs(c - mid), y = (r + .5) / F.rows, u = F.rows / 13, n = noise(r * 997 + c);
  const shaft = x <= 1.6 * u && y > .05 && y < .5, head = y >= .46 && y < .76 && x <= (.78 - y) * 21 * u;
  if (shaft || head) return n > .6 ? '#ffffff' : '#f1fbfd';
  if ((y > .84 && x <= 7.4 * u) || (y > .66 && Math.abs(x - 7 * u) <= .75 * u)) return n > .5 ? '#14207a' : '#1b2a8c';
  const wave = Math.sin(c * .33 + Math.sin(r * .8) * 1.4) + Math.sin(r * 1.15 + c * .09) + (n - .5) * 1.1;
  return wave > .95 ? '#4fb3ec' : wave > 0 ? '#2388e2' : wave > -1 ? '#1668cf' : '#1254b4';
}
function fit() {
  const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1), size = w < 640 ? 20 : 28;
  cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
  const cols = Math.ceil(w / size), rows = Math.round(h / size), part = F.have.length ? done() : 0;
  if (cols !== F.cols || rows !== F.rows) {
    Object.assign(F, {cols, rows, size, have: Array(cols * rows).fill(0), jobs: []}); // 0 missing, 1 being fetched, 2 here
    if (part) for (let i = 0; i < part * F.have.length; i++) F.have[i] = 2; // a resized window keeps its progress
  }
  draw();
}
const done = () => F.have.reduce((s, x) => s + (x === 2), 0) / F.have.length;
function draw() {
  const s = F.size, heads = new Set(F.jobs.map(j => j.at));
  g.fillStyle = '#8fd3e0'; g.fillRect(0, 0, cv.clientWidth, cv.clientHeight);
  F.have.forEach((x, i) => {
    const c = i % F.cols, r = (i / F.cols) | 0;
    g.fillStyle = x === 2 ? colour(c, r) : heads.has(i) && F.on ? '#ff7059' : '#c9eff5';
    g.fillRect(c * s + 1, r * s + 1, s - 2, s - 2);
  });
}
// Take the first untouched run of tiles after a starting point, so connections begin far apart.
function next(k, n) {
  const N = F.have.length, from = Math.floor(N * (k + (k ? noise(k + 3) * .7 : 0)) / n);
  for (let o = 0; o < N; o++) {
    const i = (from + o) % N;
    if (F.have[i] === 0) { let e = i; while (e < N && e < i + PIECE && F.have[e] === 0) F.have[e++] = 1; return {at: i, end: e, t: 0, k}; }
  }
}
const drop = j => { for (let i = j.at; i < j.end; i++) if (F.have[i] === 1) F.have[i] = 0; };
function step(dt) {
  if (!F.on || F.end) return;
  if (F.wait > 0) { F.wait -= dt; return; }
  const n = allowed();
  F.jobs = F.jobs.filter(j => j.k < n || drop(j));
  for (let k = 0; k < n; k++) if (!F.jobs.some(j => j.k === k)) { const j = next(k, n); if (j) F.jobs.push(j); }
  // each connection is limited by the server, and all of them together by your own line
  const N = F.have.length, all = Math.min(n * .009, .085) * N, each = all / Math.max(1, F.jobs.length);
  for (const j of F.jobs) {
    j.t += dt * each * (j.k % 5 === 3 ? .55 : 1.1);
    while (j.t >= 1 && j.at < j.end) { F.have[j.at++] = 2; j.t--; }
  }
  F.jobs = F.jobs.filter(j => j.at < j.end);
  if (F.have.every(x => x === 2)) { F.end = true; F.note = ''; }
}
function tell() {
  const p = done(), pct = F.end ? 100 : Math.min(99, Math.floor(p * 100)), n = allowed(), a = asked();
  $('#pct').textContent = pct + '%';
  $('#cut').textContent = F.end ? 'Download it again' : F.on ? 'Cut the network' : 'Reconnect';
  $('#changed').hidden = F.on || F.end || !p;
  $('#nOut').textContent = a;
  if (F.end) sent('Done. The pieces are now one file, and the app sends you a notification.');
  else if (!F.on) sent(`No network. The ${pct}% you have stays on your disk, even if you quit the app.`);
  else if (F.wait > 0) sent('The server says it’s busy. The app waits as long as it was asked to, then opens fewer connections.');
  else if (F.note) sent(F.note);
  else if (server() === 'one') sent('This server sends a file in one go, so the app uses a single connection.');
  else if (server() === 'busy') sent(`The server is busy, so the app is down to ${n === 1 ? 'one connection' : n + ' connections'}.`);
  else if (a > 10) sent('Your own internet is full now. Past this point, more connections don’t help.');
  else if (a === 1) sent('One connection. The file arrives from start to end.');
  else sent('Each tile is a piece of the file. The coral ones are arriving now.');
}
let last = 0, seen = true, frame = 0, noteT = 0;
function loop(t) {
  frame = 0;
  const dt = Math.min(.1, (t - last) / 1000 || 0); last = t;
  step(dt); draw(); tell();
  run();
}
const run = () => { if (!frame && seen && F.on && !F.end) frame = requestAnimationFrame(loop); };
const go = note => { clearTimeout(noteT); F.note = note || ''; if (note) noteT = setTimeout(() => { F.note = ''; tell(); }, 4500); last = performance.now(); tell(); draw(); run(); };
const empty = () => { F.have.fill(0); F.jobs = []; F.end = false; F.wait = 0; };
$('#cut').onclick = () => {
  if (F.end) { empty(); F.on = true; return go(); }
  F.on = !F.on;
  if (!F.on) { F.jobs.forEach(drop); F.jobs = []; return go(); }
  go(done() ? 'The file on the server is the same, so only the missing pieces are fetched.' : '');
};
$('#changed').onclick = () => { empty(); F.on = true; go('The file on the server is different now, so the old pieces can’t be used. The app starts again.'); $('#cut').focus(); };
$('#n').oninput = () => go();
document.querySelectorAll('[name=server]').forEach(r => r.onchange = () => { F.wait = server() === 'busy' && !F.end ? 2.5 : 0; go(); });
new ResizeObserver(fit).observe(cv);
fit();
new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = performance.now(); run(); }).observe(cv);
if (calm) { for (let i = 0; i < 80; i++) step(.1); F.on = false; F.jobs.forEach(drop); F.jobs = []; } // starts paused, ready to resume
tell(); draw(); run();

/* ---- Light and dark window ---- */
$('.compare input').oninput = e => $('.compare').style.setProperty('--x', e.target.value + '%');

/* ---- Check the ZIP: everything happens in this page ---- */
const GOOD = '16b2a5f1f8141c07972cfbcf35b226837417dbc6bc59159a75d96a69925423d3', SIZE = 98191543;
const tiles = hex => { $('#hash').innerHTML = [...GOOD].map((c, i) => hex ? `<i class="${hex[i] === c ? 'yes' : 'no'}">${hex[i]}</i>` : `<i>${c}</i>`).join(''); };
tiles();
const verdict = t => { $('#verdict').textContent = t; };
$('#zip').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  e.target.value = ''; tiles(); $('#hash').setAttribute('aria-label', 'The published SHA-256 fingerprint');
  if (f.size > SIZE * 4) return verdict(`${f.name} is far bigger than the app’s ZIP, so it isn’t the right file.`);
  verdict(`Checking ${f.name}.`);
  try {
    const hex = [...new Uint8Array(await crypto.subtle.digest('SHA-256', await f.arrayBuffer()))].map(b => b.toString(16).padStart(2, '0')).join('');
    tiles(hex); $('#hash').setAttribute('aria-label', 'The SHA-256 fingerprint of your file: ' + hex);
    verdict(hex === GOOD ? 'It matches. This is the published XDM New 0.0.10.' : `It doesn’t match. ${f.name} isn’t the published 0.0.10 ZIP, so don’t open it. Download it again from GitHub.`);
  } catch { verdict('This browser couldn’t read the file. Use the Terminal command below instead.'); }
};
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]'); if (!b) return;
  const was = b.dataset.was ??= b.textContent;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; } catch { b.textContent = 'Couldn’t copy'; }
  setTimeout(() => { b.textContent = was; }, 1600);
});
