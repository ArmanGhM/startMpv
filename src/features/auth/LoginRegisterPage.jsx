import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ImTable } from "react-icons/im";
import LoginElements from "./Login/LoginElements";
import RegistrationElements from "./Registration/RegistrationElements";

export default function LoginRegisterPage({ icon = <ImTable /> }) {
  const { t } = useTranslation();
  const [isRegister, setIsRegister] = useState(false); // false = فرم ورود

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-950 dark:via-blue-950/20 dark:to-purple-950/30 overflow-hidden py-12 px-4">
      {/* Floating orbs */}
      <div className="absolute top-0 -left-20 w-72 h-72 bg-blue-400/30 dark:bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-400/20 dark:bg-purple-500/20 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-blue-500/40 dark:bg-cyan-400/40 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div
        className="
          relative z-10
          w-[460px] max-w-full
          px-8 py-10
          flex flex-col items-center justify-center gap-5
          rounded-3xl
          bg-white/70 dark:bg-[#0B0F1A]/70
          backdrop-blur-2xl
          border border-slate-200/60 dark:border-white/10
          shadow-2xl shadow-black/5 dark:shadow-black/40
          transition-all duration-500
        "
      >
        {/* Icon with animated ring */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500 rounded-full blur-md opacity-75 animate-pulse" />
          <span className="relative text-5xl text-blue-600 dark:text-cyan-400">
            {icon}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          {t("auth.welcome")}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 text-center -mt-2">
          {t("auth.welcome_desc")}
        </p>

        {/* Toggle Switch */}
        <div className="relative mt-4 w-full h-12 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-300/60 dark:border-white/10 flex items-center p-1">
          <span
            className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-xl bg-white dark:bg-[#0F172A] shadow-md transition-all duration-300 ease-out ${
              isRegister ? "left-1" : "left-[calc(50%+2px)]"
            }`}
          />
          <button
            onClick={() => setIsRegister(false)}
            className={`relative z-10 w-1/2 h-full text-sm font-semibold transition-colors ${
              !isRegister
                ? "text-slate-900 dark:text-white"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {t("auth.login_tab")}
          </button>
          <button
            onClick={() => setIsRegister(true)}
            className={`relative z-10 w-1/2 h-full text-sm font-semibold transition-colors ${
              isRegister
                ? "text-slate-900 dark:text-white"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {t("auth.register_tab")}
          </button>
        </div>

        {/* Forms */}
        <div className="w-full animate-[fadeIn_0.4s_ease-out]">
          {isRegister ? <RegistrationElements /> : <LoginElements />}
        </div>
      </div>
    </div>
  );
}
