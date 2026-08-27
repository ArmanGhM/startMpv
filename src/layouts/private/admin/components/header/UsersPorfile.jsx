import React from "react";

export default function UsersProfile({
  userName = "محمد امین",
  img = "https://picsum.photos/200",
  email = "users@gmail.com",
}) {
  return (
    <div
      className="
        flex items-center gap-3
        cursor-pointer
        px-2 py-1
        rounded-xl
        transition-colors
        hover:bg-slate-100 dark:hover:bg-slate-800
      "
    >
      {/* Avatar */}
      <div className="relative">
        <img
          src={img}
          alt={userName}
          className="
            h-10 w-10 rounded-full object-cover
            ring-2 ring-slate-200 dark:ring-slate-700
          "
        />

        {/* Online indicator */}
        <span
          className="
            absolute bottom-0 right-0
            h-2.5 w-2.5
            bg-green-500
            rounded-full
            ring-2 ring-white dark:ring-slate-900
          "
        />
      </div>

      {/* User Info */}
      <div className="leading-tight max-sm:hidden">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          {userName}
        </p>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {email}
        </span>
      </div>
    </div>
  );
}
