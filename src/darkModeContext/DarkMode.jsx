// The theme lives on <html class="dark">, not in React state. That lets every
// page be server-rendered: this script picks the theme before first paint.
const script = `try{var t=localStorage.getItem("theme");var d=t===null?matchMedia("(prefers-color-scheme: dark)").matches:t==="true";document.documentElement.classList.toggle("dark",d)}catch(e){}`;

export const ThemeScript = () => (
  <script dangerouslySetInnerHTML={{ __html: script }} />
);

// Flips the theme, revealing it as a circle growing from (x, y) if supported.
export function toggleDarkMode(x, y) {
  const root = document.documentElement;
  const flip = () => {
    const dark = root.classList.toggle("dark");
    try {
      localStorage.setItem("theme", String(dark));
    } catch {}
  };

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || calm) return flip();

  root.style.setProperty("--reveal-x", `${x}px`);
  root.style.setProperty("--reveal-y", `${y}px`);
  root.classList.add("theme-reveal");
  document
    .startViewTransition(flip)
    .finished.finally(() => root.classList.remove("theme-reveal"));
}
