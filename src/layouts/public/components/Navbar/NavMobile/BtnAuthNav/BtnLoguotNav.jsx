// ----------------------------------------------------------------------
// BtnLoguotNav.jsx (نسخهٔ نهایی با شرط لاگین و عملکرد خروج)
// ----------------------------------------------------------------------
import React from "react";
import { BiLogOut } from "react-icons/bi";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../../../../../../services/authService"; // مسیر را مطابق پروژه تنظیم کن

export default function BtnLoguotNav() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("accessToken");

  const handleLogout = async () => {
    const refreshToken = localStorage.getItem("refreshToken");
    if (refreshToken) {
      try {
        await logoutUser(refreshToken);
      } catch (error) {
        // حتی اگر درخواست خروج خطا بدهد، توکن‌ها را پاک می‌کنیم
      }
    }
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    navigate("/");
  };

  if (!isLoggedIn) return null;

  return (
    <div className="mt-auto mb-18 flex justify-center border-t border-slate-200/60 dark:border-white/10">
      {" "}
      <button
        onClick={handleLogout}
        className="h-10 flex mt-auto items-center justify-center gap-2 text-slate-700 dark:text-slate-300 text-sm hover:text-red-500 dark:hover:text-red-400 transition-colors w-full"
      >
        <span>{t("nav.logout")}</span>
        <BiLogOut className="text-base" />
      </button>
    </div>
  );
}
