"use client";
import { useEffect } from "react";
import { mountMotion } from "../lib/motion";

export default function Motion() {
  useEffect(() => mountMotion(), []);
  return null;
}
