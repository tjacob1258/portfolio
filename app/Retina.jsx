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
          This is roughly how your retina sees my name. It mostly picks up edges. Move around to shine a light on it,
          or click.
        </p>
        <div className="switch" role="group" aria-label="View">
          <button type="button" data-mode="light" aria-pressed={mode === "light"} onClick={() => pick("light")}>What’s there</button>
          <button type="button" data-mode="retina" aria-pressed={mode === "retina"} onClick={() => pick("retina")}>What your retina sees</button>
        </div>
      </div>
    </div>
  );
}
