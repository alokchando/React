import ThemeToggle from "./components/ThemeToggle";
import { useTheme } from "./hooks/useTheme";
import { ThemeProvider } from "./provider/ThemeProvider";

function ThemeContent() {
  const { isDark } = useTheme();
  return (
    <div
      className={`min-h-screen w-full flex items-center justify-center ${
        isDark ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      <ThemeToggle />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ThemeContent />
    </ThemeProvider>
  );
}

export default App;
