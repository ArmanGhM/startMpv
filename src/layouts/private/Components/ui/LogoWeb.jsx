import React from "react";

export default function LogoWeb({ logo, nameWebsite = "دوقلوی دیجیتال" }) {
  return (
    <div
      className="
        flex items-center gap-2
        cursor-pointer
        select-none
      "
    >
      {/* آیکن لوگو */}
      <div
        className="
          text-3xl
          text-indigo-600 dark:text-cyan-400
          flex items-center justify-center
        "
      >
        {logo}
      </div>

      {/* نام سایت */}
      <span
        className="
          font-bold text-lg
          text-slate-900 dark:text-white
          truncate
        "
      >
        {nameWebsite}
      </span>
    </div>
  );
}
