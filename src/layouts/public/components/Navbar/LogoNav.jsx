// LogoNav.jsx
import { CgPathUnite } from "react-icons/cg";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function LogoNav() {
  const { t } = useTranslation();

  return (
    <Link to="/" className="group flex items-center gap-2 sm:gap-3 select-none">
      {/* Icon */}
      <span
        className="text-5xl sm:text-4xl transition-transform duration-300
          group-hover:rotate-6 group-hover:scale-110
          text-slate-900 dark:text-white"
      >
        <CgPathUnite />
      </span>

      {/* Text */}
      <h2
        className="hidden sm:block text-sm sm:text-base font-semibold tracking-wide
          text-slate-800 dark:text-slate-200 transition-colors
          group-hover:text-blue-600 dark:group-hover:text-cyan-400"
      >
        {t("nav.site_name")}
      </h2>
    </Link>
  );
}
