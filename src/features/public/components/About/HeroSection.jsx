// HeroSection.jsx
import { useTranslation } from "react-i18next";

export default function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden rounded-2xl text-center py-24 md:py-32 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-950 dark:via-blue-950/20 dark:to-purple-950/30 animate-gradient-xy">
      {/* Blurred decorative orbs */}
      <div className="absolute top-0 -left-20 w-72 h-72 bg-blue-400/30 dark:bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-400/20 dark:bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-400/10 dark:bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 max-w-5xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-800 dark:text-white leading-tight mb-6 opacity-0 animate-[fadeIn_0.8s_ease-out_forwards]">
          {t("about.hero_title")}
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed opacity-0 animate-[fadeIn_0.8s_ease-out_0.2s_forwards]">
          {t("about.hero_desc")}
        </p>
      </div>
    </section>
  );
}