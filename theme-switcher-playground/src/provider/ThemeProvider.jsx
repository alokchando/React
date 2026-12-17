import { useState } from "react";
import { ThemeContext } from "../context/theme-context";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const handleToggle = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const isDark = theme === "dark";

  const value = {
    theme,
    isDark,
    handleToggle,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
