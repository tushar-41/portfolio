"use client";
import React, { useRef } from "react";

import { cn } from "@/lib/utils";

// macOS-style magnification with plain CSS transitions. Sizes are written
// straight to the DOM, so moving the pointer never re-renders React.
const Dock = ({ className, children, iconSize = 40, iconMagnification = 60, iconDistance = 140 }) => {
  const ref = useRef(null);

  const resize = (pointerX) => {
    const icons = [...ref.current.children];
    const sizes = icons.map((icon) => {
      const box = icon.getBoundingClientRect();
      const distance = Math.abs(pointerX - box.x - box.width / 2);
      return iconSize + (iconMagnification - iconSize) * Math.max(0, 1 - distance / iconDistance);
    });
    icons.forEach((icon, i) => icon.style.setProperty("--size", `${sizes[i]}px`));
  };

  return (
    <div
      ref={ref}
      onPointerMove={(e) => e.pointerType === "mouse" && resize(e.clientX)}
      onPointerLeave={() => resize(Infinity)}
      style={{ "--size": `${iconSize}px` }}
      className={cn(
        "mx-auto mt-8 flex h-[58px] w-[300px] items-center justify-center gap-8 rounded-2xl border p-2 backdrop-blur-md border-gray-400 dark:border-neutral-700",
        className,
      )}
    >
      {children}
    </div>
  );
};

const DockIcon = ({ className, children }) => (
  <div
    className={cn(
      "flex size-(--size) shrink-0 cursor-pointer items-center justify-center rounded-full p-2 transition-[width,height] duration-150 ease-out",
      className,
    )}
  >
    {children}
  </div>
);

export { Dock, DockIcon };
