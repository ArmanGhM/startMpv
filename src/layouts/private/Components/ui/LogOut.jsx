import React from "react";
import { BiLogOut } from "react-icons/bi";

export default function LogOut() {
  return (
    <button
      className="
        w-full
        flex items-center gap-3
        px-4 py-3
        rounded-xl
        text-sm font-medium
        text-red-600 dark:text-red-400
        transition-colors
        hover:bg-red-50 dark:hover:bg-red-950/40
        active:scale-[0.98]
      "
    >
      <BiLogOut className="text-lg" />
      <span>خروج از حساب</span>
    </button>
  );
}
