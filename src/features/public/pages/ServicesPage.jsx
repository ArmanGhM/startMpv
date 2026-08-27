import React, { useState, useEffect } from "react";
import { useTranslation, Trans } from "react-i18next";

export default function ServicesPage() {
  const { t, i18n } = useTranslation();
  const [activeService, setActiveService] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // اطلاعات رنگی و آیکن‌ها (مستقل از زبان)
  const services = [
    {
      color: "from-blue-600 to-cyan-600",
      image:
        "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=800&h=600&fit=crop",
      icon: "precision_manufacturing",
    },
    {
      color: "from-purple-600 to-pink-600",
      image:
        "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop",
      icon: "smart_toy",
    },
    {
      color: "from-green-600 to-emerald-600",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
      icon: "neurology",
    },
    {
      color: "from-orange-600 to-red-600",
      image:
        "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=800&h=600&fit=crop",
      icon: "sensors",
    },
    {
      color: "from-indigo-600 to-purple-600",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=600&fit=crop",
      icon: "view_in_ar",
    },
    {
      color: "from-cyan-600 to-blue-600",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop",
      icon: "cloud_sync",
    },
  ];

  const technologies = [
    { icon: "psychology", color: "from-purple-500 to-pink-500" },
    { icon: "model_training", color: "from-blue-500 to-cyan-500" },
    { icon: "visibility", color: "from-green-500 to-emerald-500" },
    { icon: "smart_toy", color: "from-orange-500 to-red-500" },
    { icon: "sensors", color: "from-indigo-500 to-purple-500" },
    { icon: "cloud", color: "from-cyan-500 to-blue-500" },
    { icon: "router", color: "from-red-500 to-pink-500" },
    { icon: "network_cell", color: "from-yellow-500 to-orange-500" },
  ];

  const stats = t("services.stats", { returnObjects: true }) || [];
  const serviceItems = t("services.items", { returnObjects: true }) || [];
  const techNames = t("services.techs", { returnObjects: true }) || [];
  return (
    <>
      <link
        href="https://fonts.googleapis.com/icon?family=Material+Icons"
        rel="stylesheet"
      />

      <div className="min-h-screen bg-white dark:bg-black transition-colors duration-500 overflow-x-hidden">
        {/* Hero Section */}
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-black dark:via-slate-950 dark:to-blue-950" />
            <div
              className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/20 dark:bg-cyan-500/20 rounded-full blur-3xl animate-pulse"
              style={{
                transform: `translate(${scrollY * 0.2}px, ${scrollY * 0.1}px)`,
              }}
            />
            <div
              className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/20 dark:bg-purple-500/20 rounded-full blur-3xl animate-pulse"
              style={{
                animationDelay: "1s",
                transform: `translate(-${scrollY * 0.2}px, -${scrollY * 0.1}px)`,
              }}
            />
            <div className="absolute inset-0 opacity-10 dark:opacity-5">
              <div
                className="h-full w-full"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.5) 1px, transparent 1px)",
                  backgroundSize: "50px 50px",
                }}
              />
            </div>
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-blue-500/50 dark:bg-cyan-400/50 rounded-full animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${5 + Math.random() * 10}s`,
                }}
              />
            ))}
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
            <div className="inline-block px-6 py-2 rounded-full bg-blue-100 dark:bg-cyan-500/10 border border-blue-200 dark:border-cyan-500/30 text-blue-600 dark:text-cyan-400 text-sm font-bold mb-8 animate-fade-in">
              {t("services.badge")}
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-8 animate-fade-in">
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 dark:from-cyan-400 dark:via-blue-500 dark:to-purple-500 bg-clip-text text-transparent">
                {t("services.title_part1")}
              </span>
              <span className="block bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 dark:from-purple-400 dark:via-pink-500 dark:to-blue-400 bg-clip-text text-transparent">
                {t("services.title_part2")}
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-700 dark:text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed animate-fade-in-delay">
              <Trans
                i18nKey="services.description"
                components={{
                  br: <br />,
                  1: (
                    <span className="font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400 bg-clip-text text-transparent" />
                  ),
                }}
              />
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-delay-2">
              <button className="group px-10 py-5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white font-bold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center gap-3">
                <span>{t("services.cta_discover")}</span>
                <span className="material-icons group-hover:translate-y-1 transition-transform">
                  expand_more
                </span>
              </button>
              <button className="px-10 py-5 rounded-2xl border-2 border-blue-600 dark:border-cyan-500 text-blue-600 dark:text-cyan-400 font-bold text-lg hover:bg-blue-50 dark:hover:bg-cyan-500/10 transition-all duration-300 hover:scale-110">
                {t("services.cta_demo")}
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 animate-fade-in-delay-3">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="group relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:scale-105 transition-all duration-300 hover:shadow-2xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 dark:from-cyan-500/10 dark:to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="material-icons text-blue-600 dark:text-cyan-400 text-4xl mb-3">
                    {stat.icon}
                  </span>
                  <div className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-slate-600 dark:text-gray-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Services Section */}
        <div className="relative py-24 bg-slate-50 dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 dark:from-cyan-400 dark:via-blue-500 dark:to-purple-500 bg-clip-text text-transparent mb-6">
                {t("services.section_title")}
              </h2>
              <p className="text-xl text-slate-600 dark:text-gray-400 max-w-3xl mx-auto">
                {t("services.section_desc")}
              </p>
            </div>

            <div className="space-y-12">
              {serviceItems.map((item, index) => {
                const serviceStyle = services[index % services.length];
                return (
                  <div
                    key={index}
                    className={`group relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-2xl transition-all duration-500 ${
                      index % 2 === 0
                        ? "hover:translate-x-2"
                        : "hover:-translate-x-2"
                    }`}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${serviceStyle.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                    />
                    <div
                      className={`flex flex-col ${
                        index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                      } gap-8 p-8 md:p-12`}
                    >
                      {/* Image */}
                      <div className="lg:w-1/2">
                        <div className="relative h-80 rounded-2xl overflow-hidden group-hover:scale-105 transition-transform duration-500">
                          <img
                            src={serviceStyle.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                          <div
                            className={`absolute inset-0 bg-gradient-to-br ${serviceStyle.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}
                          />
                          <div className="absolute top-6 left-6 w-16 h-16 rounded-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <span
                              className={`material-icons text-4xl bg-gradient-to-br ${serviceStyle.color} bg-clip-text text-transparent`}
                            >
                              {serviceStyle.icon}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="lg:w-1/2 flex flex-col justify-center">
                        <div
                          className={`inline-block self-start px-4 py-1.5 rounded-full bg-gradient-to-r ${serviceStyle.color} text-white text-sm font-bold mb-4`}
                        >
                          {item.subtitle}
                        </div>
                        <h3 className="text-3xl md:text-4xl font-black text-slate-800 dark:text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 dark:group-hover:from-cyan-400 dark:group-hover:to-purple-400 transition-all duration-300">
                          {item.title}
                        </h3>
                        <p className="text-slate-600 dark:text-gray-400 text-lg mb-6 leading-relaxed">
                          {item.desc}
                        </p>
                        <div className="space-y-3">
                          {item.features.map((feat, i) => (
                            <div
                              key={i}
                              className="flex items-center gap-3 group/item"
                            >
                              <div
                                className={`w-6 h-6 rounded-full bg-gradient-to-br ${serviceStyle.color} flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300`}
                              >
                                <span className="material-icons text-white !text-sm">
                                  check
                                </span>
                              </div>
                              <span className="text-slate-700 dark:text-gray-300 font-medium group-hover/item:text-blue-600 dark:group-hover/item:text-cyan-400 transition-colors">
                                {feat}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Technologies Section */}
        <div className="relative py-24 bg-white dark:bg-black overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 2px 2px, rgb(59, 130, 246) 1px, transparent 0)",
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 dark:from-cyan-400 dark:via-blue-500 dark:to-purple-500 bg-clip-text text-transparent mb-6">
                {t("services.tech_title")}
              </h2>
              <p className="text-xl text-slate-600 dark:text-gray-400 max-w-3xl mx-auto">
                {t("services.tech_desc")}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {technologies.map((tech, i) => (
                <div
                  key={i}
                  className="group relative bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 hover:scale-110 transition-all duration-300 hover:shadow-2xl cursor-pointer"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}
                  />
                  <div className="relative text-center">
                    <div
                      className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${tech.color} flex items-center justify-center group-hover:rotate-12 transition-transform duration-300`}
                    >
                      <span className="material-icons text-4xl text-white">
                        {tech.icon}
                      </span>
                    </div>
                    <h4 className="font-bold text-slate-800 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 dark:group-hover:from-cyan-400 dark:group-hover:to-purple-400 transition-all">
                      {techNames[i]}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="relative py-32 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 dark:from-cyan-600 dark:via-blue-700 dark:to-purple-800 overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" />
            <div
              className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"
              style={{ animationDelay: "1s" }}
            />
          </div>

          <div className="relative max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8">
              {t("services.cta_title")}
            </h2>
            <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
              {t("services.cta_desc")}
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="group px-10 py-5 rounded-2xl bg-white text-blue-600 font-bold text-lg hover:bg-slate-100 transition-all duration-300 hover:scale-110 shadow-2xl flex items-center justify-center gap-3">
                <span>{t("services.cta_button1")}</span>
                <span className="material-icons group-hover:translate-x-[-4px] transition-transform">
                  arrow_back
                </span>
              </button>
              <button className="px-10 py-5 rounded-2xl border-2 border-white text-white font-bold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-110">
                {t("services.cta_button2")}
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-float {
          animation: float ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        .animate-fade-in-delay {
          animation: fade-in 0.8s ease-out 0.2s forwards;
          opacity: 0;
        }
        .animate-fade-in-delay-2 {
          animation: fade-in 0.8s ease-out 0.4s forwards;
          opacity: 0;
        }
        .animate-fade-in-delay-3 {
          animation: fade-in 0.8s ease-out 0.6s forwards;
          opacity: 0;
        }
      `}</style>
    </>
  );
}
