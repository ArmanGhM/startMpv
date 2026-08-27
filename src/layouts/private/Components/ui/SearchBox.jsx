import React from "react";
import { BiSearch } from "react-icons/bi";

export default function SearchBox() {
  return (
    <div
      className="
        relative
        w-full max-w-xs
      "
    >
      {/* Icon */}
      <BiSearch
        className="
          absolute right-3 top-1/2 -translate-y-1/2
          text-slate-400 dark:text-slate-500
          text-lg
          pointer-events-none
        "
      />

      {/* Input */}
      <input
        type="search"
        placeholder="جستجو..."
        className="
          w-full
          h-10
          pr-10 pl-3
          rounded-xl
          bg-slate-100 dark:bg-slate-800
          text-sm
          text-slate-800 dark:text-slate-100
          placeholder:text-slate-400 dark:placeholder:text-slate-500
          border border-slate-200 dark:border-slate-700
          outline-none
          focus:ring-2 focus:ring-blue-500/30 dark:focus:ring-cyan-500/30
          transition
        "
      />
    </div>
  );
}
