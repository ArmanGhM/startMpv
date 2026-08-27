import React from "react";
import LoginRegisterPage from "../../features/auth/LoginRegisterPage";

export default function IndexAuth() {
  return (
    <>
      {" "}
      <link
        href="https://fonts.googleapis.com/icon?family=Material+Icons"
        rel="stylesheet"
      />
      {/* Hero Section */}
      <div className="relative h-screen w-full flex items-center justify-center overflow-hidden transition-colors duration-500 bg-gradient-to-br from-slate-100 via-white to-slate-200 dark:from-[#020617] dark:via-[#020617] dark:to-black">
        {/* Animated Background Orbs */}
        <LoginRegisterPage />
        <div
          className="absolute -top-40 -left-40 w-72 sm:w-96 h-72 sm:h-96 bg-blue-400/20 rounded-full blur-3xl dark:hidden animate-pulse"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div
          className="absolute top-1/3 -right-40 w-72 sm:w-96 h-72 sm:h-96 bg-purple-400/20 rounded-full blur-3xl dark:hidden animate-pulse"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        />
        <div
          className="absolute -top-40 -left-40 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/30 rounded-full blur-3xl hidden dark:block animate-pulse"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div
          className="absolute top-1/3 -right-40 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/30 rounded-full blur-3xl hidden dark:block animate-pulse"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        />
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-blue-500/30 dark:bg-cyan-400/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`,
              }}
            />
          ))}
        </div>{" "}
      </div>
    </>
  );
}
