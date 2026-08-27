import { BiMoon } from "react-icons/bi";
import { FaSun } from "react-icons/fa";
import { useTheme } from "../../context/public/themeDark";

export default function BtnDarkModes() {
  const [theme, setTheme] = useTheme();

  return (
    <button
      aria-label="Toggle Theme"
      onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
      className="
        relative flex items-center justify-center
        w-10 h-10 sm:w-11 sm:h-11
        rounded-full
        border border-slate-300 dark:border-white/20
        bg-white/70 dark:bg-black/50
        backdrop-blur-md
        transition-all duration-300 ease-out
        hover:scale-105 active:scale-95
        hover:shadow-md hover:shadow-slate-300/40
        dark:hover:shadow-cyan-500/20
      "
    >
      {/* Icon */}
      <span
        className="
          text-lg sm:text-xl
          text-slate-800 dark:text-yellow-400
          transition-transform duration-300
          rotate-0 dark:rotate-180
        "
      >
        {theme === "dark" ? <FaSun /> : <BiMoon />}
      </span>
    </button>
  );
}
