// The 4 x 4 analog retina board, running as an ideal circuit in the page.
// Each sensor sets a pixel voltage V. A resistor mesh averages neighbors into H.
// The board outputs VREF + (V - H). Values match the PCB design.

const RV = 20e3; // pixel to mesh, ohms
const RH = 10e3; // mesh node to neighbor, ohms
const VREF = 1.65;
const BRIGHT = 2.0; // pixel voltage in light
const DARK = 0.1; // and in the dark
const N = 4;

export function boardOutputs(lit) {
  const v = lit.map((on) => (on ? BRIGHT : DARK));
  const h = v.slice();
  // Solve the mesh by repeated averaging until it settles.
  for (let pass = 0; pass < 200; pass++)
    for (let i = 0; i < N * N; i++) {
      const r = Math.floor(i / N), c = i % N;
      let current = v[i] / RV, conductance = 1 / RV;
      const join = (j) => { current += h[j] / RH; conductance += 1 / RH; };
      if (r > 0) join(i - N);
      if (r < N - 1) join(i + N);
      if (c > 0) join(i - 1);
      if (c < N - 1) join(i + 1);
      h[i] = current / conductance;
    }
  return v.map((x, i) => VREF + x - h[i]);
}

const PATTERNS = {
  edge: (r, c) => c < 2,
  spot: (r, c) => r === 1 && c === 1,
  even: () => true,
};

export function mountBoard(root) {
  const card = root.querySelector(".board-card");
  const front = root.querySelector(".board-front");
  const stage = root.querySelector(".board-stage");
  const flip = root.querySelector("[data-flip]");
  const presets = [...root.querySelectorAll("[data-pattern]")];
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const off = new AbortController();
  const on = (el, type, fn) => el.addEventListener(type, fn, { signal: off.signal });
  let lit = [];
  let flipped = false;

  const layer = document.createElement("div");
  const cells = Array.from({ length: N * N }, (_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "sensor";
    // Sensor positions on the real board, which is 86 x 98 mm.
    b.style.left = `${((16 + 18 * (i % N)) / 86) * 100}%`;
    b.style.top = `${((16 + 18 * Math.floor(i / N)) / 98) * 100}%`;
    b.innerHTML = '<span class="glow"></span><span class="out"></span>';
    on(b, "click", () => { lit[i] = !lit[i]; update(); });
    layer.append(b);
    return b;
  });
  front.append(layer);

  function update() {
    const out = boardOutputs(lit);
    cells.forEach((b, i) => {
      const diff = out[i] - VREF;
      const label = b.querySelector(".out");
      label.textContent = out[i].toFixed(2);
      label.dataset.sign = Math.abs(diff) < 0.005 ? "none" : diff > 0 ? "up" : "down";
      label.style.setProperty("--grow", 1 + Math.min(0.35, Math.abs(diff) * 0.3));
      b.setAttribute("aria-pressed", String(!!lit[i]));
      b.setAttribute("aria-label", `Light on sensor ${Math.floor(i / N) + 1}${(i % N) + 1}, output ${out[i].toFixed(2)} volts`);
    });
    presets.forEach((p) => {
      const f = PATTERNS[p.dataset.pattern];
      p.setAttribute("aria-pressed", String(lit.every((x, i) => !!x === f(Math.floor(i / N), i % N))));
    });
  }
  const show = (name) => {
    lit = cells.map((_, i) => PATTERNS[name](Math.floor(i / N), i % N));
    update();
  };

  const tilt = (x, y) => {
    card.style.setProperty("--ry", `${(flipped ? 180 : 0) + x}deg`);
    card.style.setProperty("--rx", `${y}deg`);
  };
  on(stage, "pointermove", (e) => {
    if (still.matches || e.pointerType !== "mouse") return;
    const b = stage.getBoundingClientRect();
    tilt(((e.clientX - b.left) / b.width - 0.5) * 14, (0.5 - (e.clientY - b.top) / b.height) * 14);
  });
  on(stage, "pointerleave", () => tilt(0, 0));
  on(flip, "click", () => {
    flipped = !flipped;
    layer.inert = flipped;
    layer.style.visibility = flipped ? "hidden" : "";
    presets.forEach((p) => { p.disabled = flipped; });
    flip.textContent = flipped ? "Show the front" : "Show the back";
    tilt(0, 0);
  });
  presets.forEach((p) => on(p, "click", () => show(p.dataset.pattern)));
  show("edge");

  return () => { off.abort(); layer.remove(); };
}
