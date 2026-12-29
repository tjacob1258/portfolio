// Plays a picture's or symbol's animation each time it scrolls into view.
// "rise" fills in from the bottom up; "color" goes from gray to color.
// Without this script, or with reduced motion, pictures simply show.

export function mountMotion() {
  const pictures = [...document.querySelectorAll(".picture[data-motion], .symbol")];
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.intersectionRatio >= 0.45) e.target.classList.remove("waiting");
      else if (!e.isIntersecting) e.target.classList.add("waiting");
    }),
    { threshold: [0, 0.45] }
  );
  pictures.forEach((p) => io.observe(p));
  return () => io.disconnect();
}
