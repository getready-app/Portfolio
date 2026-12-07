"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";

export function ThemeToggle() {
  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved ? saved === "dark" : prefersDark;
    document.documentElement.dataset.theme = initial ? "dark" : "light";
  }, []);

  function toggle() {
    const next = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = next ? "dark" : "light";
    window.localStorage.setItem("portfolio-theme", next ? "dark" : "light");
  }

  return (
    <button className="theme-button" type="button" onClick={toggle} aria-label="Changer le thème clair ou sombre" title="Changer le thème">
      <Moon className="theme-icon-light" size={18} aria-hidden="true" />
      <Sun className="theme-icon-dark" size={18} aria-hidden="true" />
    </button>
  );
}
