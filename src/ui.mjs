/* 已转译至 ES2017 兼容旧平板浏览器；改代码时勿用 ?. ?? ??= ||= .at() 等新语法/API，或改后重新转译 */
const paths = {
  book: 'M12 6C9 3 4 4 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15M6 9l2 .2M16 9l2-.2',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14m0 3v.1',
  sound: 'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14',
  mute: 'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6',
  gear: 'M4 7h7m5 0h4M4 17h3m5 0h8M16 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M12 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  full: 'M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5',
  pin: 'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m-14 0 1.5-1.5m11-11L19 5',
  moon: 'M20.8 15A9 9 0 0 1 9 3a9.2 9.2 0 1 0 11.8 12Z',
  go: 'M3 12h17m-7-7 7 7-7 7',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  check: 'M5 12l5 5L20 7',
  play: 'M6 4v16l14-8Z',
  pause: 'M6 5h3v14H6zM15 5h3v14h-3z',
  close: 'M6 6l12 12m0-12L6 18',
  camera: 'M4 6h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2M17 10l5-3v10l-5-3',
  key: 'M2 5h20v14H2zM6 9h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M8 15.5h8',
  rotate: 'M4 7V4h3m11 16h3v-3M8 4l12 8-5 8-12-8Z',
  download: 'M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5',
  retry: 'M4 10a8 8 0 1 1 1 7M4 4v6h6',
  home: 'M2 11l10-9 10 9m-17-2v12h5v-7h4v7h5V9'
};
export const icon = k => '<svg viewBox="0 0 24 24" fill="' + (['pause', 'play'].includes(k) ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="' + (k === 'check' ? 3 : 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + paths[k] + '"/></svg>';
export const I = k => '<i>' + icon(k) + '</i>';
export const $ = id => document.getElementById(id);
export const button = (action, label, kind = 'secondary', ic = '') => '<button class="' + kind + '" data-act="' + action + '">' + (ic ? I(ic) : '') + label + '</button>';
export function setText(id, t) {
  const a = $(id);
  if (a.textContent !== String(t)) a.textContent = t;
}
export function setHTML(id, t) {
  const a = $(id);
  if (a.dataset.html !== t) {
    a.innerHTML = t;
    a.dataset.html = t;
  }
}
export function read(key, fallback) {
  try {
    var _JSON$parse;
    return (_JSON$parse = JSON.parse(localStorage.getItem('rt.' + key))) !== null && _JSON$parse !== void 0 ? _JSON$parse : fallback;
  } catch (_unused) {
    return fallback;
  }
}
export function save(key, v) {
  try {
    localStorage.setItem('rt.' + key, JSON.stringify(v));
  } catch (_unused2) {}
}
let timer;
export function toast(t) {
  $('toast').hidden = false;
  setText('toast', t);
  clearTimeout(timer);
  timer = setTimeout(() => $('toast').hidden = true, 2600);
}
export function drawBones(lm, hand, id = 'calview', cue = {}) {
  const el = $(id);
  if (!el) return;
  const width = el.clientWidth,
    height = el.clientHeight;
  if (el.width !== width * 2 || el.height !== height * 2) {
    el.width = width * 2;
    el.height = height * 2;
  }
  const c = el.getContext('2d'),
    w = el.width,
    h = el.height;
  c.clearRect(0, 0, w, h);
  c.strokeStyle = '#ffffff24';
  c.lineWidth = 2;
  for (let i = -6; id === 'calview' && i <= 6; i++) {
    c.beginPath();
    c.moveTo(w / 2 + h * i * .18, 0);
    c.lineTo(w / 2 + h * i * .18, h);
    c.stroke();
    c.beginPath();
    c.moveTo(0, h / 2 + i * .18 * h);
    c.lineTo(w, h / 2 + i * .18 * h);
    c.stroke();
  }
  const ref = [[.5, .24], [.4, .44], [.6, .44], [.27, .53], [.72, .53], [.25, .28], [.76, .28], [.425, .89], [.575, .89]];
  const points = [0, 11, 12, 13, 14, 15, 16, 23, 24].map((i, j) => {
    var _p$visibility;
    const p = lm === null || lm === void 0 ? void 0 : lm[i];
    if (!p && lm) return null;
    const x = p ? 1 - p.x : ref[j][0],
      y = p ? p.y : ref[j][1];
    return [w / 2 + (x - .5) * Math.min(w, h * 1.45), h * y, (_p$visibility = p === null || p === void 0 ? void 0 : p.visibility) !== null && _p$visibility !== void 0 ? _p$visibility : 1];
  });
  // Give players a moving direction cue without ever displaying a camera frame.
  const step = cue.step,
    now = cue.now || performance.now();
  if (id === 'calview' && (step === 1 || step === 2)) {
    const dir = step === 1 ? -1 : 1;
    c.save();
    c.translate(w / 2, h * .5);
    c.scale(dir, 1);
    const x0 = -w * .30,
      x1 = w * .315;
    c.strokeStyle = '#dfff6277';
    c.lineWidth = h * .014;
    c.lineCap = 'round';
    c.setLineDash([h * .026, h * .033]);
    c.beginPath();
    c.moveTo(x0, 0);
    c.quadraticCurveTo(0, -h * .23, x1, 0);
    c.stroke();
    c.setLineDash([]);
    c.strokeStyle = '#e2ff54';
    c.lineWidth = h * .019;
    c.beginPath();
    c.moveTo(x1 - h * .059, -h * .071);
    c.lineTo(x1, 0);
    c.lineTo(x1 - h * .092, h * .037);
    c.stroke();
    if (!cue.still) {
      const f = Math.min(1, now % 1570 / 1170);
      c.fillStyle = '#deff40';
      c.shadowBlur = 13;
      c.shadowColor = '#e5ff65';
      c.beginPath();
      c.arc((1 - f) * x0 + f * x1, -.46 * h * f * (1 - f), .025 * h, 0, 2 * Math.PI);
      c.fill();
    }
    c.restore();
  }
  const wrist = points[hand === 1 ? 6 : 5];
  if (lm && wrist && wrist[2] >= .44) {
    const [x, y] = wrist;
    if (!cue.still) {
      // At most 240 ms of screen-space dots, erased on loss or on camera shutdown.
      const trace = el.trail = (el.trail || []).filter(p => now - p.t < 240);
      trace.push({
        x,
        y,
        t: now
      });
      c.save();
      c.strokeStyle = '#deff54';
      c.lineCap = 'round';
      for (let j = 1; j < trace.length; j++) {
        const a = trace[j - 1],
          b = trace[j],
          f = 1 - (now - a.t) / 240;
        c.globalAlpha = f * .82;
        c.lineWidth = h * (.015 + .05 * f);
        c.beginPath();
        c.moveTo(a.x, a.y);
        c.lineTo(b.x, b.y);
        c.stroke();
      }
      c.restore();
    }
    if (step === 0 && cue.hold > 0) {
      c.lineWidth = h * .017;
      c.strokeStyle = '#e6ff39';
      c.beginPath();
      c.arc(x, y, h * .076, -Math.PI / 2, 2 * Math.PI * cue.hold - Math.PI / 2);
      c.stroke();
    }
  } else el.trail = [];
  c.lineWidth = .026 * h;
  c.lineCap = 'round';
  for (const [a, b] of [[1, 2], [1, 3], [3, 5], [2, 4], [4, 6], [1, 7], [2, 8], [7, 8]]) {
    if (!points[a] || !points[b]) continue;
    c.strokeStyle = !lm ? '#aaccef77' : Math.min(points[a][2], points[b][2]) < .44 ? '#ff955ca8' : '#d7f9ff';
    c.beginPath();
    c.moveTo(...points[a].slice(0, 2));
    c.lineTo(...points[b].slice(0, 2));
    c.stroke();
  }
  for (let i = 0; i < points.length; i++) {
    if (!points[i]) continue;
    const [x, y, v] = points[i];
    c.fillStyle = lm ? v < .44 ? '#ff9267' : i === (hand === 1 ? 6 : 5) ? '#dcff40' : '#52dfed' : '#bdd4faba';
    c.beginPath();
    c.arc(x, y, h * (i === 0 ? .076 : i === 5 || i === 6 ? .047 : .025), 0, Math.PI * 2);
    c.fill();
  }
}
