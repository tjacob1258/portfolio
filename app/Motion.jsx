"use client";
import { useEffect } from "react";
import { mountMotion } from "../lib/motion";
import { mountSpikes } from "../lib/spike";

export default function Motion() {
  useEffect(() => mountMotion(), []);
  useEffect(() => mountSpikes(), []);
  return null;
}
