// BtnLogin.jsx
import { BiUser } from "react-icons/bi";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function BtnLogin() {
  const { t } = useTranslation();
  const isLoggedIn = !!localStorage.getItem("accessToken");

  if (isLoggedIn) {
    return (
      <Link
        to="/dashboard"
        className="max-[900px]:hidden flex items-center gap-2 px-4 py-2 rounded-xl
          text-sm font-medium border border-blue-600 dark:border-cyan-400
          text-blue-700 dark:text-cyan-300 bg-blue-50/80 dark:bg-cyan-900/30
          backdrop-blur-md transition-all duration-300 ease-out
          hover:scale-[1.03] hover:shadow-md hover:shadow-blue-500/20
          dark:hover:shadow-cyan-500/20 active:scale-95"
      >
        <span>{t("nav.dashboard")}</span>
        <BiUser className="text-lg" />
      </Link>
    );
  }

  return (
    <Link
      to="/LoginRegister"
      className="max-[900px]:hidden flex items-center gap-2 px-4 py-2 rounded-xl
        text-sm font-medium border border-slate-300 dark:border-white/20
        text-slate-800 dark:text-white bg-white/60 dark:bg-black/50
        backdrop-blur-md transition-all duration-300 ease-out
        hover:scale-[1.03] hover:border-blue-600 dark:hover:border-cyan-400
        hover:shadow-md hover:shadow-blue-500/20 dark:hover:shadow-cyan-500/20
        active:scale-95"
    >
      <span>{t("nav.login_register")}</span>
      <BiUser className="text-lg" />
    </Link>
  );
}
