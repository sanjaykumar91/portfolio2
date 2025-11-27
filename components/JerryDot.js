"use client";
import { useEffect } from "react";

export default function JerryDot() {
  useEffect(() => {
    const btn = document.getElementById("jerry-btn");
    if (!btn) return;

    btn.addEventListener("mouseover", () => {
      const x = Math.random() * (window.innerWidth - 80);
      const y = Math.random() * (window.innerHeight - 80);

      btn.style.left = `${x}px`;
      btn.style.top = `${y}px`;
    });
  }, []);

  return <div id="jerry-btn"></div>;
}
