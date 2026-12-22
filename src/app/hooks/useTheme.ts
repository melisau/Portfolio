import { useLayoutEffect, useState } from "react";
import { readPreference, savePreference } from '../utils/preferences';
import { runViewTransition } from '../utils/viewTransition';

export type Theme = "light" | "dark";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = readPreference("portfolio-theme");
    return saved === 'dark' ? 'dark' : 'light';
  });

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    savePreference("portfolio-theme", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#080b12' : '#f6f8fc');
  }, [theme]);

  /* Yeni tema, basılan düğmeden dışarı doğru daire şeklinde yayılır. */
  function toggleTheme(button: HTMLElement) {
    const { left, top, width, height } = button.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    runViewTransition('theme', () => setTheme((value) => (value === "dark" ? "light" : "dark")), () => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 500, easing: 'cubic-bezier(.4, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    });
  }

  return { theme, toggleTheme };
}
