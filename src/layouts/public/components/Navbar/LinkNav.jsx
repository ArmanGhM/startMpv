// LinkNav.jsx
import { NavLink } from "react-router-dom";
import clsx from "clsx";

export default function LinkNav({ toLink, titleLink, endLink = false }) {
  return (
    <NavLink
      to={toLink}
      end={endLink}
      className={({ isActive }) =>
        clsx(
          // base
          "relative px-3 py-1.5 text-sm font-medium tracking-wide",
          "transition-all duration-300 ease-out",

          // default colors
          "text-slate-600 dark:text-slate-400",
          "hover:text-slate-900 dark:hover:text-white",

          // underline base
          "after:absolute after:left-1/2 after:-bottom-1 after:h-[2px] after:w-0",
          "after:-translate-x-1/2 after:rounded-full after:transition-all after:duration-300",

          // hover underline
          "hover:after:w-6 after:bg-slate-900 dark:after:bg-cyan-400",

          // active state
          isActive && [
            "text-slate-900 dark:text-white",
            "after:w-8 after:bg-blue-600 dark:after:bg-cyan-400",
          ],
        )
      }
    >
      {titleLink}

      {/* subtle glow on active */}
      <span
        className={clsx(
          "absolute inset-x-1 -bottom-1 h-[2px] blur-md opacity-0 transition",
          "bg-blue-600 dark:bg-cyan-400",
          "pointer-events-none",
          "group-hover:opacity-40",
        )}
      />
    </NavLink>
  );
}
