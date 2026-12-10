export const themeStorageKey = "usherponce-theme";

// Apply the saved choice in the head, before the first paint.
export const restoreThemeScript = `
  try {
    const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
    if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
  } catch {}
`;
