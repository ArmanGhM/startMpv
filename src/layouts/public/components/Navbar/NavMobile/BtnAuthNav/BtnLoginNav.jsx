// ----------------------------------------------------------------------
// BtnAuthNav/BtnLoginNav.jsx (نسخهٔ موبایل)
// ----------------------------------------------------------------------
import { BiUser } from "react-icons/bi";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function BtnLoginMobile() {
  const { t } = useTranslation();
  const isLoggedIn = !!localStorage.getItem("accessToken");

  return (
    <div className="px-4 py-4 border-b border-slate-200/60 dark:border-white/10">
      {isLoggedIn ? (
        <Link
          to="/dashboard"
          className="flex items-center gap-3 px-3 py-3 rounded-xl bg-blue-50 dark:bg-cyan-900/30 text-blue-700 dark:text-cyan-300 font-medium"
        >
          <BiUser className="text-xl" />
          <span>{t("nav.dashboard")}</span>
        </Link>
      ) : (
        <Link
          to="/LoginRegister"
          className="flex items-center gap-3 px-3 py-3 rounded-xl bg-slate-50 dark:bg-white/5 text-slate-800 dark:text-white font-medium"
        >
          <BiUser className="text-xl" />
          <span>{t("nav.login_register")}</span>
        </Link>
      )}
    </div>
  );
}