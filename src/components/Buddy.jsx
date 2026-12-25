"use client";

import { useEffect, useRef } from "react";

// Pixel-art buddy. One click: he walks there. Double click: he sits and
// ignores clicks until the next double click.
// Position is written straight to the DOM, so walking never re-renders React.

const PX = 1.5; // size of one art pixel
const W = 14 * PX;
const H = 20 * PX;
const DOUBLE_MS = 320;

const COLORS = {
  h: "#2a1d18", // hair
  s: "#a86f45", // skin
  d: "#8d5936", // skin shade
  b: "#3a251b", // beard
  m: "#fff6ec", // smile
  w: "#f7f4ee", // shirt
  g: "#cfc8bc", // shirt shade
  t: "#241c18", // belt
  p: "#47526b", // trousers
  k: "#6b4226", // shoes
};

const HEAD = [
  "....hhhhhh....",
  "..hhhhhhhhhh..",
  "..hhhhhhhhhh..",
  "..hhsshhsshh..",
  "..hssssssssh..",
  ".shsssssssshs.",
  "..hsssddsssh..",
  "..bsbbbbbbsb..",
  "..bbbmmmmbbb..",
  "..bbbbbbbbbb..",
  "....bbbbbb....",
];
const BODY = ["...gwwsswwg...", "...gwwwwwwg...", "...gwwwwwwg...", "...gwwwwwwg...", "...tttttttt..."];
const ARM = ["ww", "ww", "gw", "ss"];
// The top row tucks behind the belt so no gap shows mid-step.
const LEG = ["ppp", "ppp", "ppp", "ppp", "kkk"];

// Turns rows of letters into as few <rect>s as possible.
function Pixels({ rows, x = 0, y = 0 }) {
  const rects = [];
  rows.forEach((row, r) => {
    for (let c = 0; c < row.length; ) {
      let end = c + 1;
      while (row[end] === row[c]) end++;
      if (COLORS[row[c]])
        rects.push(
          <rect key={`${r}-${c}`} x={x + c} y={y + r} width={end - c} height={1} fill={COLORS[row[c]]} />,
        );
      c = end;
    }
  });
  return rects;
}

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

const Buddy = () => {
  const rootRef = useRef(null);
  const sayRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    // (x, y) is the point between his feet.
    // On phones he starts above the dock.
    const startY = window.innerHeight - (window.innerWidth < 768 ? 110 : 24);
    const pos = { x: -W, y: startY };
    const target = { ...pos };
    let speed = 0;
    let frame = 0;
    let last = 0;
    let press = null;
    let previous = null;
    let stopped = false;
    let sayTimer;
    const tap = window.matchMedia("(hover: none)").matches;

    const inside = (x, y) => ({
      x: clamp(x, W / 2 + 4, window.innerWidth - W / 2 - 4),
      y: clamp(y, H + 4, window.innerHeight - 6),
    });
    const draw = () => {
      root.style.transform = `translate3d(${Math.round(pos.x - W / 2)}px, ${Math.round(pos.y - H)}px, 0)`;
    };
    const say = (text, ms) => {
      clearTimeout(sayTimer);
      sayRef.current.textContent = text;
      // Keep the bubble on screen when he is near an edge.
      root.dataset.side = target.x > window.innerWidth / 2 ? "right" : "left";
      root.dataset.say = "true";
      sayTimer = setTimeout(() => delete root.dataset.say, ms);
    };
    const halt = (state) => {
      cancelAnimationFrame(frame);
      frame = 0;
      root.dataset.state = state;
    };

    const step = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      const left = Math.hypot(dx, dy);
      const move = speed * dt;
      if (left <= move) {
        Object.assign(pos, target);
        draw();
        halt("idle");
        return;
      }
      pos.x += (dx / left) * move;
      pos.y += (dy / left) * move;
      draw();
      frame = requestAnimationFrame(step);
    };

    const walkTo = (x, y) => {
      Object.assign(target, inside(x, y));
      const distance = Math.hypot(target.x - pos.x, target.y - pos.y);
      if (calm.matches) {
        Object.assign(pos, target);
        draw();
        halt("idle");
        return;
      }
      speed = clamp(distance * 0.8, 150, 460);
      root.style.setProperty("--look", target.x < pos.x ? "-1px" : "1px");
      root.dataset.state = "walk";
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    };

    const onDown = (e) => {
      press = e.isPrimary && e.button === 0 ? { x: e.clientX, y: e.clientY } : null;
    };
    // Pointer events with our own double-click timing work for mouse and touch.
    const onUp = (e) => {
      const isTap = press && Math.hypot(e.clientX - press.x, e.clientY - press.y) < 10;
      press = null;
      if (!isTap) return; // a drag, text selection or scroll
      const isDouble =
        previous &&
        e.timeStamp - previous.time < DOUBLE_MS &&
        Math.hypot(e.clientX - previous.x, e.clientY - previous.y) < 30;
      if (isDouble) {
        previous = null;
        stopped = !stopped;
        if (stopped) {
          halt("sit");
          say(`Okay, I'll stay here. Double-${tap ? "tap" : "click"} to wake me.`, 2500);
        } else {
          delete root.dataset.say;
          walkTo(e.clientX, e.clientY);
        }
      } else {
        previous = { x: e.clientX, y: e.clientY, time: e.timeStamp };
        if (stopped) return;
        delete root.dataset.say;
        walkTo(e.clientX, e.clientY);
      }
    };
    const onCancel = () => {
      press = null;
    };
    const onResize = () => {
      Object.assign(target, inside(target.x, target.y));
      if (!frame) {
        Object.assign(pos, target);
        draw();
      }
    };

    draw();
    root.style.visibility = "visible";
    walkTo(56, startY);

    let greeted = false;
    try {
      greeted = sessionStorage.getItem("buddy-greeted") === "true";
      sessionStorage.setItem("buddy-greeted", "true");
    } catch {}
    const hello = setTimeout(() => {
      if (!greeted && !previous) {
        say(`${tap ? "Tap" : "Click"} anywhere and I'll walk there. Double-${tap ? "tap" : "click"} to stop me.`, 6000);
      }
    }, 1200);

    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointercancel", onCancel, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(hello);
      clearTimeout(sayTimer);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={rootRef} className="buddy" data-state="idle" aria-hidden="true" style={{ visibility: "hidden" }}>
      <span ref={sayRef} className="buddy-say" />
      <svg width={W} height={H} viewBox="0 0 14 20" shapeRendering="crispEdges">
        <g className="buddy-leg">
          <Pixels rows={LEG} x={3} y={15} />
        </g>
        <g className="buddy-leg buddy-alt">
          <Pixels rows={LEG} x={8} y={15} />
        </g>
        <g className="buddy-top">
          <g className="buddy-arm buddy-alt">
            <Pixels rows={ARM} x={1} y={11} />
          </g>
          <g className="buddy-arm">
            <Pixels rows={ARM.map((r) => [...r].reverse().join(""))} x={11} y={11} />
          </g>
          <Pixels rows={BODY} y={11} />
          <Pixels rows={HEAD} />
          <g className="buddy-eyes" fill="#1a1210">
            <rect x={4} y={5} width={1} height={1} />
            <rect x={9} y={5} width={1} height={1} />
          </g>
        </g>
      </svg>
    </div>
  );
};

export default Buddy;
