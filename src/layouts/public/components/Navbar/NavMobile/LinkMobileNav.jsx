import { NavLink } from "react-router-dom";
import { AiOutlineLeft } from "react-icons/ai";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import LangugaSwicherMobile from "../../../../../Components/ui/LangugaSwicherMobile";

export default function LinkMobileNav() {
  const { t } = useTranslation();

  const links = [
    { to: "/", label: t("nav.home"), end: true },
    { to: "/about", label: t("nav.about") },
    { to: "/services", label: t("nav.services") },
    { to: "/blog", label: t("nav.blog") },
    { to: "/contact", label: t("nav.contact") },
  ];

  return (
    <nav className="flex flex-col divide-y divide-slate-200/60 dark:divide-white/10">
      {links.map(({ to, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            clsx(
              "group relative flex items-center justify-between px-4 py-4 text-base font-medium transition-all duration-300 ease-out",
              isActive
                ? "bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-indigo-600/10 dark:from-cyan-400/10 dark:via-blue-500/10 dark:to-purple-500/10 text-blue-700 dark:text-cyan-400"
                : "text-slate-700 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5",
            )
          }
        >
          {/* نوار رنگی کناری */}
          <span
            className={clsx(
              "absolute top-0 h-full w-1 bg-gradient-to-b from-blue-600 to-indigo-600 dark:from-cyan-400 dark:to-purple-500",
              "opacity-0 group-[.active]:opacity-100 transition-opacity duration-300",
              // موقعیت و گوشه‌ی گرد بسته به جهت
              "rtl:right-0 rtl:rounded-l-full",
              "ltr:left-0 ltr:rounded-r-full",
            )}
          />
          <span className="relative z-10">{label}</span>
          {/* آیکون پیکان */}
          <AiOutlineLeft
            className={clsx(
              "relative z-10 text-lg transition-transform duration-300 text-slate-400 dark:text-slate-400",
              "group-[.active]:text-blue-600 dark:group-[.active]:text-cyan-400",
              // حرکت در hover بسته به جهت
              "ltr:group-hover:-translate-x-1",
              "rtl:group-hover:translate-x-1",
              // برگردوندن خود آیکون در RTL
              "rtl:scale-x-[1]",
              "ltr:scale-x-[-1]",
            )}
          />
        </NavLink>
      ))}
      <LangugaSwicherMobile />
    </nav>
  );
}
