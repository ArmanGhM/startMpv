// ValuesSection.jsx
import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const values = [
  {
    icon: "💡",
    titleKey: "about.value1_title",
    descKey: "about.value1_desc",
    gradient: "from-amber-500 to-orange-600",
    shadowColor: "orange",
  },
  {
    icon: "🔒",
    titleKey: "about.value2_title",
    descKey: "about.value2_desc",
    gradient: "from-emerald-500 to-teal-600",
    shadowColor: "emerald",
  },
  {
    icon: "🎯",
    titleKey: "about.value3_title",
    descKey: "about.value3_desc",
    gradient: "from-blue-500 to-indigo-600",
    shadowColor: "blue",
  },
];

export default function ValuesSection() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 px-4 bg-white dark:bg-black transition-colors duration-500"
    >
      <h2 className="text-3xl md:text-5xl font-bold text-center text-slate-800 dark:text-white mb-16 opacity-0 animate-[fadeIn_0.8s_ease-out_forwards]">
        {t("about.mission_title")}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {values.map((v, i) => (
          <div
            key={i}
            className={`group relative p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{
              transitionDelay: `${i * 150}ms`,
              transitionProperty: "transform, opacity, box-shadow",
            }}
          >
            {/* Gradient blob behind icon */}
            <div
              className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${v.gradient} opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500`}
            />

            <div className="relative flex flex-col items-center text-center">
              <div
                className={`text-5xl mb-6 p-5 rounded-2xl bg-gradient-to-br ${v.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                <span className="drop-shadow-md">{v.icon}</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 dark:group-hover:from-cyan-400 dark:group-hover:to-purple-400 transition-all duration-300">
                {t(v.titleKey)}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
                {t(v.descKey)}
              </p>
            </div>

            {/* Animated border on hover */}
            <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-blue-500 dark:group-hover:border-cyan-400 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
