import React from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import IndexNav from "./components/Navbar/IndexNav";
import IndexFooter from "./components/Footer/IndexFooter";
export default function LayoutPublic() {
  return (
    <>
      {/* Header / Nav */}
      <header
        className="w-full fixed top-0 left-0 z-50
        backdrop-blur-3xl bg-white/70 dark:bg-[#01024173] 
        border-b border-slate-200/50 dark:border-white/10 
        transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <IndexNav />
        </div>
      </header>

      {/* Scroll Restoration */}
      <ScrollRestoration />

      {/* Main Content */}
      <main className="w-full min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-300">
        <div className="h-10 w-full  "></div>
        <Outlet />
      </main>

      {/* Footer */}
      <IndexFooter />
    </>
  );
}
