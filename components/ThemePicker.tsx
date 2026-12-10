"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { themeStorageKey } from "@/lib/theme";

const themeOptions = [
  { value: "device", label: "Device", Icon: Monitor },
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
] as const;

type Theme = (typeof themeOptions)[number]["value"];
const themeChange = "portfolio-theme-change";

function subscribe(onChange: () => void) {
  window.addEventListener(themeChange, onChange);
  return () => window.removeEventListener(themeChange, onChange);
}

function getTheme(): Theme {
  const choice = document.documentElement.dataset.theme;
  return choice === "light" || choice === "dark" ? choice : "device";
}

function getDefaultTheme(): Theme {
  return "device";
}

function setTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "device") delete root.dataset.theme;
  else root.dataset.theme = theme;

  try {
    if (theme === "device") localStorage.removeItem(themeStorageKey);
    else localStorage.setItem(themeStorageKey, theme);
  } catch {
    // The current page can still use the chosen theme if storage is unavailable.
  }

  window.dispatchEvent(new Event(themeChange));
}

export function ThemePicker() {
  const theme = useSyncExternalStore(subscribe, getTheme, getDefaultTheme);

  return (
    <fieldset className="theme-picker">
      <legend>Appearance</legend>
      <div className="theme-options">
        {themeOptions.map(({ value, label, Icon }) => (
          <button key={value} type="button" aria-pressed={theme === value} onClick={() => setTheme(value)}>
            <Icon size={15} aria-hidden />
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
