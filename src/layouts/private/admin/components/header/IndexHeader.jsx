import React from "react";

import BtnDarkModes from "../../../../../Components/ui/BtnDarkModes";
import SearchBox from "../../../Components/ui/SearchBox";
import IconMenu from "../menu/IconMenu";
import useToggle from "../../../../../hooks/UseToggle";
import { RiNotification2Fill } from "react-icons/ri";

export default function IndexHeader({ isActive, seIsActive }) {
  return (
    <header className="bg-white  dark:bg-slate-900 border-b fixed z-20 w-full border-slate-200 dark:border-slate-800 px-6 py-4">
      {" "}
      <div className="flex items-center justify-between">
        <div className="flex items-center justify-center gap-2">
          <IconMenu isActive={isActive} setActiveToggle={seIsActive} />
          <div className="max-sm:hidden">
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
              داشبورد مدیریت
            </h1>
            <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">
              به سامانه دوقلوی دیجیتال خوش آمدید
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <BtnDarkModes />
          <button className="relative w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:scale-110 transition-all duration-300">
            <span className=" text-slate-700 dark:text-gray-400">
              <RiNotification2Fill />
            </span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>
      </div>
    </header>
  );
}
