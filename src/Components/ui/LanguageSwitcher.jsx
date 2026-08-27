import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLang = i18n.language === "fa" ? "en" : "fa";
    i18n.changeLanguage(nextLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="
        group
        w-12 h-12
        rounded-2xl
        border border-slate-300/70 dark:border-white/15
        bg-white/70 dark:bg-[#0B0F1A]/70
        backdrop-blur-xl
        shadow-sm shadow-black/10 dark:shadow-black/40
        flex items-center justify-center
        transition-all duration-300 ease-out
        hover:shadow-xl hover:-translate-y-0.5
        active:scale-95
        text-sm font-bold
        text-slate-800 dark:text-white
      "
      title={i18n.language === "fa" ? "Switch to English" : "تغییر به فارسی"}
    >
      {i18n.language === "fa" ? "EN" : "FA"}
    </button>
  );
};

export default LanguageSwitcher;
