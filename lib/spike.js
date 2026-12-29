// Turns the line under each section heading into a membrane-voltage trace.
// The spike is a Hodgkin-Huxley neuron, simulated here, not a drawn shape.

const MS_SHOWN = 24;

// Returns membrane voltage in mV above rest, one sample every 0.1 ms.
export function actionPotential() {
  const dt = 0.01;
  let v = 0, m = 0.0529, h = 0.5961, n = 0.3177; // resting state
  const ratio = (x, k) => (Math.abs(x) < 1e-6 ? k : x / (Math.exp(x / k) - 1));
  const out = [];
  for (let i = 0; i < MS_SHOWN / dt; i++) {
    if (i % 10 === 0) out.push(v);
    const t = i * dt;
    const stimulus = t > 3 && t < 4 ? 12 : 0; // uA/cm2
    const am = 0.1 * ratio(25 - v, 10), bm = 4 * Math.exp(-v / 18);
    const ah = 0.07 * Math.exp(-v / 20), bh = 1 / (Math.exp((30 - v) / 10) + 1);
    const an = 0.01 * ratio(10 - v, 10), bn = 0.125 * Math.exp(-v / 80);
    const current = 120 * m ** 3 * h * (v - 115) + 36 * n ** 4 * (v + 12) + 0.3 * (v - 10.6);
    v += dt * (stimulus - current); // membrane capacitance is 1 uF/cm2
    m += dt * (am * (1 - m) - bm * m);
    h += dt * (ah * (1 - h) - bh * h);
    n += dt * (an * (1 - n) - bn * n);
  }
  return out;
}

export function mountSpikes() {
  const volts = actionPotential();
  const peak = volts.indexOf(Math.max(...volts));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ns = "http://www.w3.org/2000/svg";
  const HEIGHT = 58, REST = 46; // px; REST is the height of the flat line
  const traces = [...document.querySelectorAll("section > h2")].map((heading) => {
    const svg = document.createElementNS(ns, "svg");
    const path = document.createElementNS(ns, "path");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("spike");
    path.setAttribute("pathLength", "1");
    svg.append(path);
    heading.append(svg);
    heading.classList.add("traced");
    return { heading, svg, path };
  });

  const draw = ({ heading, svg, path }) => {
    const w = heading.clientWidth;
    const span = Math.min(150, w * 0.34); // width of the 24 ms window
    const start = w / 2 - (peak / (volts.length - 1)) * span; // peak sits at the center
    svg.setAttribute("viewBox", `0 0 ${w} ${HEIGHT}`);
    const points = volts.map((v, i) =>
      `L${(start + (i / (volts.length - 1)) * span).toFixed(1)} ${(REST - v * 0.41).toFixed(1)}`);
    path.setAttribute("d", `M0 ${REST}${points.join("")}L${w} ${REST}`);
  };
  const ro = new ResizeObserver((entries) =>
    entries.forEach((e) => draw(traces.find((t) => t.heading === e.target))));
  // Fire each time the heading scrolls into view.
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.intersectionRatio >= 1) e.target.classList.remove("silent");
      else if (!e.isIntersecting) e.target.classList.add("silent");
    }),
    { threshold: [0, 1], rootMargin: "0px 0px -12% 0px" }
  );
  traces.forEach((t) => {
    draw(t);
    ro.observe(t.heading);
    if (!still) io.observe(t.heading);
  });

  return () => {
    ro.disconnect();
    io.disconnect();
    traces.forEach((t) => { t.svg.remove(); t.heading.classList.remove("traced", "silent"); });
  };
}
