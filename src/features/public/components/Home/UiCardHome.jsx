import React from "react";

export default function UiCardHome({
  titleCard = "",
  preCard = "",
  icon = null,
}) {
  return (
    <div
      className="
        relative flex flex-col gap-4
        p-6 sm:p-8
        bg-white dark:bg-[#001737]
        border border-slate-200 dark:border-white/20
        rounded-3xl
        shadow-lg dark:shadow-black/30
        cursor-pointer
        overflow-hidden
      items-center justify-center
    w-100 my-3 
    max-sm:w-full
        transition-colors duration-300
      "
    >
      {/* Optional Gradient Background */}
      <span
        className="
        absolute -inset-1 bg-gradient-to-r from-blue-400 via-purple-500 to-indigo-500
        opacity-10 dark:opacity-20
        rounded-3xl
        -z-10
      "
      ></span>

      {/* Icon */}
      {icon && (
        <div className="text-3xl sm:text-4xl text-blue-600 dark:text-cyan-400">
          {icon}
        </div>
      )}

      {/* Title */}
      <h3 className="text-slate-900 dark:text-white text-lg sm:text-xl font-bold leading-snug transition-colors duration-300">
        {titleCard}
      </h3>

      {/* Description */}
      <p className="text-slate-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed transition-colors duration-300">
        {preCard}
      </p>

      {/* Subtle Hover Glow */}
      <span
        className="
        absolute inset-0 rounded-3xl shadow-inner shadow-blue-400/20 dark:shadow-cyan-500/20
        opacity-0 hover:opacity-100
        transition-opacity duration-300
        pointer-events-none
      "
      ></span>
    </div>
  );
}
