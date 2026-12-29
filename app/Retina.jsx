"use client";
import { useEffect, useRef, useState } from "react";
import { mountRetina } from "../lib/retina";

export default function Retina({ name }) {
  const canvas = useRef(null);
  const retina = useRef(null);
  const [mode, setMode] = useState("retina");

  useEffect(() => {
    retina.current = mountRetina(canvas.current, name);
    return () => retina.current.destroy();
  }, [name]);

  const pick = (m) => { setMode(m); retina.current.setMode(m); };

  return (
    <div className="retina">
      <canvas ref={canvas} role="img" aria-label={`${name}, drawn by a grid of simulated retinal cells that light up along the edges of the letters`} />
      <div className="retina-bar">
        <p>
          Each dot is a simulated retinal cell comparing the light at its center with the light around it. Edges
          show up and flat areas go quiet. Move across the grid to shine a light on it, or click to send out a ring.
        </p>
        <div className="switch" role="group" aria-label="View">
          <button type="button" data-mode="light" aria-pressed={mode === "light"} onClick={() => pick("light")}>Light in</button>
          <button type="button" data-mode="retina" aria-pressed={mode === "retina"} onClick={() => pick("retina")}>Signal out</button>
        </div>
      </div>
    </div>
  );
}
