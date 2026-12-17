import { useTheme } from "../hooks/useTheme";

function ThemeToggle() {
  const { isDark, handleToggle } = useTheme();
  return (
    <button
      onClick={handleToggle}
      className={`rounded-lg px-5 py-3 font-medium border-2 ${isDark ? "bg-amber-50 text-black": "bg-black text-white"}`}
    >
      {isDark ? "☀️ Switch to Light" : "🌙 Switch to Dark"}
    </button>
  );
}

export default ThemeToggle;
