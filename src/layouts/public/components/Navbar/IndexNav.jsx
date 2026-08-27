// IndexNav.jsx
import React from "react";
import { useTranslation } from "react-i18next";
import BtnLogin from "./BtnLogin";
import LogoNav from "./LogoNav";
import LinkNav from "./LinkNav";
import MobileNav from "./NavMobile/MobileNav";
import BtnDarkModes from "../../../../Components/ui/BtnDarkModes";
import LanguageSwitcher from "../../../../Components/ui/LanguageSwitcher";

export default function IndexNav() {
  const { t } = useTranslation();

  const navItems = [
    { id: 1, to: "/", title: t("nav.home"), end: true },
    { id: 2, to: "/about", title: t("nav.about"), end: false },
    { id: 3, to: "/services", title: t("nav.services"), end: false },
    { id: 4, to: "/blog", title: t("nav.blog"), end: false },
    { id: 5, to: "/contact", title: t("nav.contact"), end: false },
  ];

  return (
    <nav className="max-w-360 h-16 flex items-center justify-between mx-auto px-2">
      <div className="hidden max-[900px]:block">
        <MobileNav />
      </div>
      <LogoNav />
      <div className="flex items-center max-[900px]:hidden gap-2">
        {navItems.map((item) => (
          <LinkNav
            key={item.id}
            endLink={item.end}
            toLink={item.to}
            titleLink={item.title}
          />
        ))}
      </div>
      <div className="flex gap-2">
        <BtnDarkModes />
        <div className="max-[900px]:hidden">
          <LanguageSwitcher />
        </div>
        <BtnLogin />
      </div>
    </nav>
  );
}
