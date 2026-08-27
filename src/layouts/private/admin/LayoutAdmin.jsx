import React from "react";
import { Outlet } from "react-router-dom";
import IndexHeader from "./components/header/IndexHeader";
import IndexMenu from "./components/menu/IndexMenu";
import useToggle from "../../../hooks/UseToggle";

export default function LayoutUsers() {
  const [isOpen, setIsOpen] = useToggle(false);
  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <IndexHeader isActive={isOpen} seIsActive={setIsOpen} />
      <div className="w-full h-22"></div>
      {/* Sidebar */}
      <IndexMenu value={isOpen} />
      <main className=" mx-auto">
        {/* Main Content */}
        <Outlet />
      </main>
    </div>
  );
}
