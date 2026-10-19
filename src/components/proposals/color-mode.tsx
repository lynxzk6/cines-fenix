"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export type ColorMode = "light" | "dark";
const storageKey = "fenix-minimalista-color-mode";

export function useMinimalistColorMode() {
  const [mode, setMode] = useState<ColorMode>("light");
  useEffect(() => {
    const restore = () => {
      try { setMode(localStorage.getItem(storageKey) === "dark" ? "dark" : "light"); }
      catch { /* Storage can be unavailable; the switch still works in memory. */ }
    };
    restore();
    const sync = (event: StorageEvent) => { if (event.key === storageKey || event.key === null) restore(); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function chooseMode(next: ColorMode) {
    setMode(next);
    try { localStorage.setItem(storageKey, next); } catch { /* Optional persistence. */ }
  }
  return { mode, chooseMode };
}

export function ColorModeSelector({ mode, onChange }: { mode: ColorMode; onChange: (mode: ColorMode) => void }) {
  return <div className="color-mode-selector" role="group" aria-label="Apariencia de la propuesta Minimalista">
    <button type="button" aria-pressed={mode === "light"} onClick={() => onChange("light")}><Sun size={14} aria-hidden="true" />Claro</button>
    <button type="button" aria-pressed={mode === "dark"} onClick={() => onChange("dark")}><Moon size={14} aria-hidden="true" />Oscuro</button>
  </div>;
}
