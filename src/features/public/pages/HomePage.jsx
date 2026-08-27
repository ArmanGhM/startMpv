import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getLatestArticles } from "../../../services/blogService";

/* --- کارت نمایش --- */
const UiCardHome = ({ preCard, titleCard, icon, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`group relative w-full sm:w-80 md:w-96 p-8 m-4
        bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl
        border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-2xl
        transform transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-105
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 dark:group-hover:from-cyan-500/10 dark:group-hover:to-purple-500/10 rounded-2xl transition-all duration-500" />
      <div className="relative flex justify-center mb-6">
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 dark:from-cyan-400 dark:to-purple-500 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
          <span className="material-icons text-3xl text-white">{icon}</span>
        </div>
      </div>
      <h4 className="relative text-xl md:text-2xl font-bold text-center mb-4 text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors duration-300">
        {titleCard}
      </h4>
      <p className="relative text-sm md:text-base text-center leading-relaxed text-slate-600 dark:text-gray-300">
        {preCard}
      </p>
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 dark:from-cyan-400 dark:via-blue-500 dark:to-purple-500 opacity-20 animate-pulse" />
      </div>
    </div>
  );
};

/* --- صفحه اصلی --- */
export default function HomePage() {
  const { t, i18n } = useTranslation();
  const [scrollY, setScrollY] = useState(0);
  const [articles, setArticles] = useState([]);
  const [articlesLoading, setArticlesLoading] = useState(true);
  const [articlesError, setArticlesError] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // دریافت مقالات بر اساس زبان جاری (با کش خودکار از api.js)
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setArticlesLoading(true);
        const res = await getLatestArticles(i18n.language);
        const data = res.data?.results || res.data || [];
        setArticles(data);
        setArticlesError("");
      } catch (err) {
        setArticlesError(t("home.error"));
      } finally {
        setArticlesLoading(false);
      }
    };
    fetchArticles();
  }, [i18n.language, t]);

  // کارت‌های ویژگی: اگر مقاله‌ای از API آمد، آن‌ها را نشان بده، در غیر این صورت fallback ترجمه‌شده
  const features =
    articles.length > 0
      ? articles.map((article) => ({
          id: `article-${article.id}`,
          icon: "article",
          title: article.title,
          description: article.summary || article.description || "",
        }))
      : [
          {
            id: "f1",
            icon: "visibility",
            title: t("home.feature1_title"),
            description: t("home.feature1_desc"),
          },
          {
            id: "f2",
            icon: "view_in_ar",
            title: t("home.feature2_title"),
            description: t("home.feature2_desc"),
          },
          {
            id: "f3",
            icon: "build_circle",
            title: t("home.feature3_title"),
            description: t("home.feature3_desc"),
          },
        ];

  const stats = [
    { value: "99.9%", label: t("home.stat1") },
    { value: "24/7", label: t("home.stat2") },
    { value: "500+", label: t("home.stat3") },
  ];

  const galleryFilters = [
    t("home.gallery_filter_all"),
    t("home.gallery_filter1"),
    t("home.gallery_filter2"),
    t("home.gallery_filter3"),
    t("home.gallery_filter4"),
  ];

  const galleryItems = [
    {
      title: t("home.gallery1"),
      image:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=600&fit=crop",
      hasVideo: false,
    },
    {
      title: t("home.gallery2"),
      image:
        "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=400&h=600&fit=crop",
      hasVideo: true,
    },
    {
      title: t("home.gallery3"),
      image:
        "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=400&h=600&fit=crop",
      hasVideo: false,
    },
    {
      title: t("home.gallery4"),
      image:
        "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=400&h=600&fit=crop",
      hasVideo: true,
    },
    {
      title: t("home.gallery5"),
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=600&fit=crop",
      hasVideo: false,
    },
    {
      title: t("home.gallery6"),
      image:
        "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=400&h=600&fit=crop",
      hasVideo: false,
    },
    {
      title: t("home.gallery7"),
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=600&fit=crop",
      hasVideo: false,
    },
    {
      title: t("home.gallery8"),
      image:
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=600&fit=crop",
      hasVideo: true,
    },
  ];

  const useCases = [
    {
      icon: "precision_manufacturing",
      title: t("home.usecase1_title"),
      desc: t("home.usecase1_desc"),
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: "energy_savings_leaf",
      title: t("home.usecase2_title"),
      desc: t("home.usecase2_desc"),
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: "apartment",
      title: t("home.usecase3_title"),
      desc: t("home.usecase3_desc"),
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: "local_shipping",
      title: t("home.usecase4_title"),
      desc: t("home.usecase4_desc"),
      color: "from-orange-500 to-red-500",
    },
    {
      icon: "health_and_safety",
      title: t("home.usecase5_title"),
      desc: t("home.usecase5_desc"),
      color: "from-red-500 to-rose-500",
    },
    {
      icon: "account_balance",
      title: t("home.usecase6_title"),
      desc: t("home.usecase6_desc"),
      color: "from-indigo-500 to-blue-500",
    },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/icon?family=Material+Icons"
        rel="stylesheet"
      />

      {/* Hero Section */}
      <div className="relative min-h-screen overflow-hidden transition-colors duration-500 bg-gradient-to-br from-slate-100 via-white to-slate-200 dark:from-[#020617] dark:via-[#020617] dark:to-black">
        <div
          className="absolute -top-40 -left-40 w-72 sm:w-96 h-72 sm:h-96 bg-blue-400/20 rounded-full blur-3xl dark:hidden animate-pulse"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div
          className="absolute top-1/3 -right-40 w-72 sm:w-96 h-72 sm:h-96 bg-purple-400/20 rounded-full blur-3xl dark:hidden animate-pulse"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        />
        <div
          className="absolute -top-40 -left-40 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/30 rounded-full blur-3xl hidden dark:block animate-pulse"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div
          className="absolute top-1/3 -right-40 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/30 rounded-full blur-3xl hidden dark:block animate-pulse"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col min-h-screen items-center justify-center gap-4 sm:gap-6 text-center">
            <span className="px-3 py-1 sm:px-4 text-xs sm:text-sm rounded-full border backdrop-blur-md border-slate-300 text-slate-700 dark:border-cyan-400/30 dark:text-cyan-300 animate-fade-in hover:scale-105 transition-transform duration-300">
              {t("home.badge")}
            </span>

            <h1 className="font-extrabold leading-tight text-3xl sm:text-4xl md:text-6xl lg:text-7xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-cyan-400 dark:via-blue-500 dark:to-purple-500 bg-clip-text text-transparent animate-fade-in bg-[length:200%_auto] animate-gradient">
              {t("home.title1")}
              <br className="hidden sm:block" />
              <span className="block sm:inline">{t("home.title2")}</span>
            </h1>

            <h2 className="max-w-xl sm:max-w-2xl lg:max-w-3xl text-sm sm:text-base md:text-xl lg:text-2xl leading-relaxed text-slate-600 dark:text-gray-300 animate-fade-in-delay">
              {t("home.subtitle")}
            </h2>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4 sm:mt-6 w-full sm:w-auto animate-fade-in-delay-2">
              <button className="group relative w-full sm:w-auto px-6 sm:px-8 py-3 rounded-xl font-semibold transition-all duration-300 bg-blue-600 text-white hover:bg-blue-500 dark:bg-cyan-500 dark:text-black dark:hover:bg-cyan-400 shadow-lg shadow-blue-500/30 dark:shadow-cyan-500/30 hover:shadow-2xl hover:scale-105 overflow-hidden">
                <span className="relative z-10">{t("home.cta1")}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 dark:from-cyan-300 dark:to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
              <button className="group w-full sm:w-auto px-6 sm:px-8 py-3 rounded-xl border font-medium transition-all duration-300 border-slate-300 text-slate-700 hover:bg-slate-200 dark:border-white/20 dark:text-white dark:hover:bg-white/10 backdrop-blur-md hover:scale-105 hover:shadow-lg">
                <span className="flex items-center justify-center gap-2">
                  {t("home.cta2")}
                  <span className="material-icons text-sm group-hover:translate-x-[-4px] transition-transform duration-300">
                    arrow_back
                  </span>
                </span>
              </button>
            </div>

            <div className="absolute bottom-10 animate-bounce">
              <span className="material-icons text-3xl text-slate-400 dark:text-slate-600">
                expand_more
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative w-full text-center px-4 sm:px-6 lg:px-8 py-16 sm:py-24 bg-gradient-to-b from-white to-slate-50 dark:from-black dark:to-slate-950 transition-colors duration-500">
        <div
          className="absolute inset-0 opacity-5 dark:opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgb(100, 100, 100) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative">
          <h3 className="font-extrabold leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-cyan-400 dark:via-blue-500 dark:to-purple-500 bg-clip-text text-transparent mb-6 transition-all duration-500 bg-[length:200%_auto] animate-gradient">
            {t("home.features_title")}
          </h3>
          <p className="max-w-2xl mx-auto text-slate-700 dark:text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed transition-colors duration-300 mb-16">
            {t("home.features_desc")}
          </p>

          {articlesLoading ? (
            <div className="flex justify-center py-12">
              <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <span className="sr-only">{t("home.loading")}</span>
            </div>
          ) : articlesError ? (
            <p className="text-red-500">{articlesError}</p>
          ) : (
            <div className="w-full flex items-stretch flex-wrap max-w-7xl mx-auto justify-center">
              {features.map((item, index) => (
                <UiCardHome
                  key={item.id}
                  preCard={item.description}
                  titleCard={item.title}
                  icon={item.icon}
                  delay={index * 150}
                />
              ))}
            </div>
          )}

          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-slate-700 hover:scale-105 transition-all duration-300 hover:shadow-xl"
              >
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-500 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-600 dark:text-gray-400 text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="relative w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24 bg-white dark:bg-black transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-cyan-400 dark:via-blue-500 dark:to-purple-500 bg-clip-text text-transparent mb-4">
              {t("home.gallery_title")}
            </h3>
            <p className="text-slate-600 dark:text-gray-300 text-base md:text-lg max-w-3xl">
              {t("home.gallery_desc")}
            </p>
          </div>
          <div className="flex gap-2 sm:gap-3 flex-wrap mb-12">
            {galleryFilters.map((chip, i) => (
              <button
                key={i}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${i === 0 ? "bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white shadow-lg hover:shadow-xl hover:scale-105" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700"}`}
              >
                {chip}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/90 transition-all duration-300" />
                {item.hasVideo && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-icons text-white/90 !text-7xl group-hover:scale-125 transition-transform duration-300 drop-shadow-lg">
                      play_circle
                    </span>
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h4 className="text-white text-base md:text-lg font-bold leading-tight line-clamp-2 group-hover:text-cyan-300 transition-colors duration-300">
                    {item.title}
                  </h4>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-purple-600/0 group-hover:from-blue-600/20 group-hover:to-purple-600/20 transition-all duration-300" />
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-12">
            <button className="group flex items-center gap-3 px-8 py-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-white font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-300 hover:scale-105 hover:shadow-lg">
              <span>{t("home.load_more")}</span>
              <span className="material-icons group-hover:translate-y-1 transition-transform duration-300">
                expand_more
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Use Cases Section */}
      <div className="relative w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-black transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-cyan-400 dark:via-blue-500 dark:to-purple-500 bg-clip-text text-transparent mb-4">
              {t("home.usecases_title")}
            </h3>
            <p className="text-slate-600 dark:text-gray-300 text-base md:text-lg max-w-3xl mx-auto">
              {t("home.usecases_desc")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((useCase, i) => (
              <div
                key={i}
                className="group relative p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-transparent dark:hover:border-transparent shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${useCase.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}
                />
                <div className="relative">
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${useCase.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                  >
                    <span className="material-icons text-white !text-3xl">
                      {useCase.icon}
                    </span>
                  </div>
                  <h4 className="text-2xl font-bold text-slate-800 dark:text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 dark:group-hover:from-cyan-400 dark:group-hover:to-purple-500 transition-all duration-300">
                    {useCase.title}
                  </h4>
                  <p className="text-slate-600 dark:text-gray-300 leading-relaxed">
                    {useCase.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 dark:from-cyan-600 dark:via-blue-700 dark:to-purple-800" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" />
          <div
            className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            {t("home.cta_title")}
          </h3>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            {t("home.cta_desc")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group px-8 py-4 rounded-xl bg-white text-blue-600 font-bold text-lg hover:bg-slate-100 transition-all duration-300 hover:scale-105 shadow-2xl flex items-center justify-center gap-2">
              <span>{t("home.cta_button1")}</span>
              <span className="material-icons group-hover:translate-x-[-4px] transition-transform duration-300">
                arrow_back
              </span>
            </button>
            <button className="px-8 py-4 rounded-xl bg-transparent border-2 border-white text-white font-bold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-105">
              {t("home.cta_button2")}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
