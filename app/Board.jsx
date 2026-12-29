"use client";
import { useEffect, useRef } from "react";
import { mountBoard } from "../lib/board";

export default function Board() {
  const root = useRef(null);
  useEffect(() => mountBoard(root.current), []);

  return (
    <div className="board" ref={root}>
      <p className="board-help">Try it: click a sensor to turn its light on or off. The numbers are each pixel’s output in volts.</p>
      <div className="board-stage">
        <div className="board-card">
          <div className="board-front">
            <img src="/retina-board-front.webp" alt="Front of the PCB design, with sixteen light sensors in a four-by-four grid" />
          </div>
          <img className="board-back" src="/retina-board-back.webp" alt="Back of the PCB design, with sixteen op-amp chips surrounded by resistors" />
        </div>
      </div>
      <div className="board-controls">
        <button type="button" data-pattern="edge">Edge</button>
        <button type="button" data-pattern="spot">Spot</button>
        <button type="button" data-pattern="even">Even light</button>
        <button type="button" data-flip="">Show the back</button>
      </div>
      <p className="board-help">Yellow is above the 1.65 V resting level and blue is below it. This is an ideal simulation, not a measurement.</p>
    </div>
  );
}
