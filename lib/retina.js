// A small model of centre-surround cells.
// Response = light at the centre (narrow blur) - light around it (wide blur).
// Yellow dots: centre brighter than surround. Blue dots: centre darker.

const CENTER = 0.7; // blur widths, in cells
const SURROUND = 2.4;
const GAIN = 2.1;

function kernel(sigma) {
  const r = Math.ceil(sigma * 3);
  const k = [];
  for (let i = -r; i <= r; i++) k.push(Math.exp((-i * i) / (2 * sigma * sigma)));
  const sum = k.reduce((a, b) => a + b, 0);
  return k.map((v) => v / sum);
}

function blur(src, w, h, k) {
  const r = (k.length - 1) / 2;
  const tmp = new Float32Array(w * h);
  const out = new Float32Array(w * h);
  const clamp = (v, max) => (v < 0 ? 0 : v > max ? max : v);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let s = 0;
      for (let i = -r; i <= r; i++) s += k[i + r] * src[y * w + clamp(x + i, w - 1)];
      tmp[y * w + x] = s;
    }
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let s = 0;
      for (let i = -r; i <= r; i++) s += k[i + r] * tmp[clamp(y + i, h - 1) * w + x];
      out[y * w + x] = s;
    }
  return out;
}

export function mountRetina(canvas, word) {
  const ctx = canvas.getContext("2d");
  const kc = kernel(CENTER);
  const ks = kernel(SURROUND);
  let cell, cols, rows, base;
  let mode = "retina";
  let spot = null;
  let queued = 0;
  let pulses = []; // rings of light from clicks
  let sweep = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : -1; // start time, 0 = off

  function layout() {
    const box = canvas.getBoundingClientRect();
    if (!box.width) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = box.width * dpr;
    canvas.height = box.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cell = box.width < 700 ? 6 : 10;
    cols = Math.ceil(box.width / cell);
    rows = Math.ceil(box.height / cell);

    // Draw the word at one pixel per cell; that is the light falling on the grid.
    const off = document.createElement("canvas");
    off.width = cols;
    off.height = rows;
    const o = off.getContext("2d", { willReadFrequently: true });
    const font = getComputedStyle(canvas).fontFamily;
    o.font = `800 100px ${font}`;
    const m = o.measureText(word);
    const tall = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    const size = 100 * Math.min((cols * 0.88) / m.width, (rows * 0.68) / tall);
    o.font = `800 ${size}px ${font}`;
    o.fillStyle = "#fff";
    o.textAlign = "center";
    const n = o.measureText(word);
    o.fillText(word, cols / 2, (rows + n.actualBoundingBoxAscent - n.actualBoundingBoxDescent) / 2);
    const px = o.getImageData(0, 0, cols, rows).data;
    base = new Float32Array(cols * rows);
    for (let i = 0; i < base.length; i++) base[i] = px[i * 4 + 3] / 255;
    draw();
  }

  function draw() {
    queued = 0;
    if (!base) return;
    const now = performance.now();
    if (sweep) {
      // On load, one light crosses the name.
      if (sweep < 0) sweep = now;
      const t = (now - sweep) / 2600;
      spot = t < 1 ? { x: (t * 1.2 - 0.1) * cols * cell, y: rows * cell * (0.5 + 0.18 * Math.sin(t * 7)) } : null;
      if (t >= 1) sweep = 0;
      else queue();
    }
    const light = base.slice();
    pulses = pulses.filter((p) => now - p.t < 1100);
    for (const p of pulses) {
      const age = (now - p.t) / 1100;
      const radius = age * cols * 0.45;
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          const d = Math.abs(Math.hypot(x + 0.5 - p.x / cell, y + 0.5 - p.y / cell) - radius);
          if (d < 2.5) light[y * cols + x] += (1 - d / 2.5) * (1 - age);
        }
      queue();
    }
    if (spot) {
      const r = Math.max(4, rows * 0.15);
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          const d = Math.hypot(x + 0.5 - spot.x / cell, y + 0.5 - spot.y / cell);
          const add = Math.min(1, Math.max(0, r - d));
          const i = y * cols + x;
          light[i] = Math.min(1.6, light[i] + add * 0.8);
        }
    }
    let value = light;
    if (mode === "retina") {
      const c = blur(light, cols, rows, kc);
      const s = blur(light, cols, rows, ks);
      value = c.map((v, i) => (v - s[i]) * GAIN);
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const v = value[y * cols + x];
        const a = Math.min(1, Math.abs(v));
        ctx.fillStyle = a < 0.06 ? "#4256d6" : v > 0 ? (mode === "light" ? "#ffffff" : "#ffd21f") : "#8fb4ff";
        const r = a < 0.06 ? cell * 0.09 : cell * (0.12 + 0.34 * a);
        ctx.beginPath();
        ctx.arc((x + 0.5) * cell, (y + 0.5) * cell, r, 0, 6.2832);
        ctx.fill();
      }
  }

  const queue = () => { if (!queued) queued = requestAnimationFrame(draw); };
  const move = (e) => {
    sweep = 0;
    const b = canvas.getBoundingClientRect();
    spot = { x: e.clientX - b.left, y: e.clientY - b.top };
    queue();
  };
  const press = (e) => {
    move(e);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) pulses.push({ ...spot, t: performance.now() });
  };
  const leave = () => { spot = null; queue(); };
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerdown", press);
  canvas.addEventListener("pointerleave", leave);
  canvas.addEventListener("pointercancel", leave);
  const ro = new ResizeObserver(layout);
  ro.observe(canvas);
  document.fonts?.load('800 40px "Atkinson Hyperlegible Next Variable"').then(layout, () => {});

  return {
    setMode(m) { mode = m; queue(); },
    destroy() {
      ro.disconnect();
      cancelAnimationFrame(queued);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", press);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
    },
  };
}
