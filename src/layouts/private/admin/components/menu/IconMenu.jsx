import clsx from "clsx";

export default function IconMenu({ isActive, setActiveToggle }) {
  return (
    <button
      onClick={setActiveToggle}
      aria-label="Toggle menu"
      className="
        group
        relative
        w-11 h-11
        rounded-xl
        bg-gradient-to-br
        from-indigo-50 via-blue-50 to-cyan-50
        dark:from-indigo-900/40 dark:via-blue-900/40 dark:to-cyan-900/40
        flex flex-col items-center justify-center gap-1.5
        transition-all duration-300
        hover:shadow-md
        hover:from-indigo-100 hover:via-blue-100 hover:to-cyan-100
        dark:hover:from-indigo-800/50 dark:hover:via-blue-800/50 dark:hover:to-cyan-800/50
        active:scale-95
      "
    >
      {/* line 1 */}
      <span
        className={clsx(
          "block h-[2.5px] w-6 rounded-full bg-slate-800 dark:bg-slate-100 transition-all duration-300",
          isActive && "translate-y-2.25 rotate-45 w-7"
        )}
      />

      {/* line 2 */}
      <span
        className={clsx(
          "block h-[2.5px] w-6 rounded-full bg-slate-800 dark:bg-slate-100 transition-all duration-200",
          isActive && "opacity-0"
        )}
      />

      {/* line 3 */}
      <span
        className={clsx(
          "block h-[2.5px] w-6 rounded-full bg-slate-800 dark:bg-slate-100 transition-all duration-300",
          isActive && "-translate-y-2 -rotate-45 w-7"
        )}
      />    

      {/* subtle gradient ring */}
      <span
        className="
          absolute inset-0
          rounded-xl
          opacity-0
          group-hover:opacity-100
          transition-opacity duration-300
          bg-gradient-to-br
          from-indigo-400/10 via-blue-400/10 to-cyan-400/10
          pointer-events-none
        "
      />
    </button>
  );
}
