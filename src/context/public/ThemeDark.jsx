import { createContext, useContext, useEffect, useState } from "react";
import UseLocalStorge from "../../hooks/UseLocalStorgeSolo";

const ThemeContext = createContext();
export function ThemeDark({ children }) {
  const [Theme, setTheme] = UseLocalStorge("theme", "light");
  useEffect(() => {
    const html = document.documentElement;
    if (Theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [Theme]);
  return (
    <ThemeContext.Provider value={[Theme, setTheme]}>
      {children}
    </ThemeContext.Provider>
  );
}
export function useTheme() {
  return useContext(ThemeContext);
}
