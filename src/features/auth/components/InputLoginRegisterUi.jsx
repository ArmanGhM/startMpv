import React from "react";
import clsx from "clsx";

export default function InputLoginRegisterEmailUi({
  InputValue,
  InputOnChange,
  InputName,
  InputId,
  TypeInput = "text",
  InputPlaceholder,
  hasError = false,
}) {
  return (
    <div className="relative w-full">
      <input
        type={TypeInput}
        value={InputValue}
        onChange={InputOnChange}
        name={InputName}
        id={InputId}
        placeholder={InputPlaceholder}
        className={clsx(
          `
          peer
          h-12 w-full
          rounded-xl
          px-4
          text-sm sm:text-base
          bg-white/80 dark:bg-[#0B0F1A]/80
          backdrop-blur-md
          border
          outline-none
          transition-all duration-300 ease-out
          `,
          hasError
            ? `
              border-red-500
              focus:ring-2 focus:ring-red-500/40
            `
            : `
              border-slate-300/70 dark:border-white/15
              focus:border-blue-500 dark:focus:border-cyan-400
              focus:ring-2 focus:ring-blue-500/30 dark:focus:ring-cyan-400/30
            `,
          `
          text-slate-900 dark:text-white
          placeholder:text-slate-400 dark:placeholder:text-slate-500
          `,
        )}
      />

      {/* subtle bottom glow */}
      <span
        className="
          pointer-events-none
          absolute inset-x-4 bottom-0 h-px
          bg-gradient-to-r
          from-transparent via-blue-500/40 to-transparent
          dark:via-cyan-400/40
          opacity-0 peer-focus:opacity-100
          transition-opacity duration-300
        "
      />
    </div>
  );
}
