// ----------------------------------------------------------------------
// MenuNav.jsx
// ----------------------------------------------------------------------
import clsx from "clsx";

export default function MenuNav({ isActive, setActiveToggle }) {
  return (
    <button
      onClick={setActiveToggle}
      aria-label="Toggle menu"
      className="
        group relative w-12 h-12 rounded-2xl
        border border-slate-300/70 dark:border-white/15
        bg-white/70 dark:bg-[#0B0F1A]/70
        backdrop-blur-xl
        shadow-lg shadow-black/10 dark:shadow-black/40
        flex flex-col items-center justify-center gap-1.5
        transition-all duration-300 ease-out
        hover:shadow-xl hover:-translate-y-0.5 active:scale-95
      "
    >
      {/* line 1 */}
      <span
        className={clsx(
          "block h-[3px] w-7 rounded-full bg-slate-800 dark:bg-white transition-all duration-300 ease-out",
          isActive && "translate-y-[7px] rotate-45 w-8",
        )}
      />
      {/* line 2 */}
      <span
        className={clsx(
          "block h-[3px] w-7 rounded-full bg-slate-800 dark:bg-white transition-all duration-300 ease-out",
          isActive && "opacity-0 scale-0",
        )}
      />
      {/* line 3 */}
      <span
        className={clsx(
          "block h-[3px] w-7 rounded-full bg-slate-800 dark:bg-white transition-all duration-300 ease-out",
          isActive && "-translate-y-2.5 -rotate-45 w-8",
        )}
      />
      {/* subtle glow */}
      <span
        className="
          absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
          transition-opacity duration-300
          bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-indigo-500/10
          dark:from-cyan-400/10 dark:via-blue-500/10 dark:to-purple-500/10
          pointer-events-none
        "
      />
    </button>
  );
}
