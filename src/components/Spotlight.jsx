"use client";

import { useEffect } from "react";

// One listener feeds the pointer position to whichever .spotlight card is hovered.
const Spotlight = () => {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const onMove = (e) => {
      const card = e.target.closest?.(".spotlight");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - box.x}px`);
      card.style.setProperty("--my", `${e.clientY - box.y}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return null;
};

export default Spotlight;
