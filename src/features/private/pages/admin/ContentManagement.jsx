import React, { useState, useEffect } from "react";
import {
  Plus,
  Edit3,
  Trash2,
  Image as ImageIcon,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
  Eye,
  Calendar,
  Tag,
  FileText,
  TrendingUp,
} from "lucide-react";

export default function ContentManagement() {
  const [darkMode, setDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const contentItems = [
    {
      id: 1,
      title: "پردازش زبان طبیعی",
      summary: "بهبود تعامل با دوقلوهای دیجیتال از طریق درک زبان انسان.",
      date: "۱۴۰۳/۰۲/۱۵",
      status: "published",
      statusLabel: "منتشر شده",
      views: "۲.۳k",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop",
    },
    {
      id: 2,
      title: "یادگیری فدرال",
      summary: "آموزش مدل‌های هوشمند بدون به اشتراک‌گذاری داده‌های خام.",
      date: "۱۴۰۳/۰۲/۱۰",
      status: "published",
      statusLabel: "منتشر شده",
      views: "۱.۸k",
      image:
        "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop",
    },
    {
      id: 3,
      title: "بهینه‌سازی با بلاکچین",
      summary: "افزایش امنیت و شفافیت در تعاملات دوقلوهای دیجیتال.",
      date: "۱۴۰۳/۰۱/۲۸",
      status: "draft",
      statusLabel: "پیش‌نویس",
      views: "۵۴۲",
      image:
        "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=300&fit=crop",
    },
    {
      id: 4,
      title: "اینترنت اشیای صنعتی",
      summary: "اتصال و همگام‌سازی دستگاه‌های صنعتی با دوقلو دیجیتال.",
      date: "۱۴۰۳/۰۱/۲۰",
      status: "published",
      statusLabel: "منتشر شده",
      views: "۳.۱k",
      image:
        "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=400&h=300&fit=crop",
    },
    {
      id: 5,
      title: "واقعیت افزوده در صنعت",
      summary: "تجسم دوقلوهای دیجیتال در محیط واقعی با AR.",
      date: "۱۴۰۳/۰۱/۱۵",
      status: "draft",
      statusLabel: "پیش‌نویس",
      views: "۷۲۳",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=300&fit=crop",
    },
  ];

  const stats = [
    {
      label: "کل محتوا",
      value: "۴۸",
      icon: FileText,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "منتشر شده",
      value: "۳۲",
      icon: TrendingUp,
      color: "from-green-500 to-emerald-500",
    },
    {
      label: "پیش‌نویس",
      value: "۱۶",
      icon: Tag,
      color: "from-yellow-500 to-orange-500",
    },
    {
      label: "بازدید کل",
      value: "۱۲.۵k",
      icon: Eye,
      color: "from-purple-500 to-pink-500",
    },
  ];

  const filteredItems = contentItems.filter((item) => {
    const matchesSearch =
      item.title.includes(searchQuery) || item.summary.includes(searchQuery);
    const matchesStatus =
      filterStatus === "all" || item.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    return status === "published"
      ? "bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400"
      : "bg-yellow-100 dark:bg-yellow-500/10 text-yellow-700 dark:text-yellow-400";
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-950 dark:via-blue-950 dark:to-purple-950 transition-colors duration-500 p-6"
      dir="rtl"
    >
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 dark:bg-cyan-500/10 rounded-full blur-3xl animate-pulse"
          style={{
            transform: `translate(${scrollY * 0.2}px, ${scrollY * 0.1}px)`,
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/10 dark:bg-purple-500/10 rounded-full blur-3xl animate-pulse"
          style={{
            animationDelay: "2s",
            transform: `translate(-${scrollY * 0.2}px, -${scrollY * 0.1}px)`,
          }}
        />
      </div>

      {/* Header */}
      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-8 animate-fadeIn">
        <div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400 bg-clip-text text-transparent mb-2">
            مدیریت محتوا
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            افزودن، ویرایش و حذف محتوا برای بخش‌های مختلف سایت
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:scale-110 transition-all"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
              <Moon className="w-5 h-5 text-blue-600" />
            )}
          </button>

          <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold hover:shadow-xl transition-all hover:scale-105">
            <Plus className="w-5 h-5" />
            <span>محتوای جدید</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="group relative bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden animate-fadeIn"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div
              className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500`}
            />

            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                  {stat.label}
                </p>
                <h3 className="text-3xl font-black text-gray-900 dark:text-white">
                  {stat.value}
                </h3>
              </div>

              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:rotate-12 transition-transform duration-300 shadow-lg`}
              >
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div
        className="relative z-10 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6 animate-fadeIn"
        style={{ animationDelay: "200ms" }}
      >
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجو در محتوا..."
              className="w-full pr-11 pl-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500 transition-all"
            />
          </div>

          <div className="flex gap-3">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500 transition-all"
            >
              <option value="all">همه وضعیت‌ها</option>
              <option value="published">منتشر شده</option>
              <option value="draft">پیش‌نویس</option>
            </select>

            <button className="flex items-center gap-2 px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all hover:scale-105">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredItems.map((item, index) => (
          <div
            key={item.id}
            className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fadeIn"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <span
                className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(item.status)}`}
              >
                {item.statusLabel}
              </span>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 dark:group-hover:from-cyan-400 dark:group-hover:to-purple-400 transition-all">
                {item.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                {item.summary}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-500 mb-4">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{item.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>{item.views}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-cyan-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all hover:scale-105">
                  <Eye className="w-4 h-4" />
                  <span className="text-sm font-medium">مشاهده</span>
                </button>
                <button className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all hover:scale-110">
                  <Edit3 className="w-4 h-4" />
                </button>
                <button className="p-2.5 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-all hover:scale-110">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div
        className="relative z-10 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4 flex flex-col sm:flex-row justify-between items-center gap-4 animate-fadeIn"
        style={{ animationDelay: "400ms" }}
      >
        <span className="text-sm text-gray-600 dark:text-gray-400">
          نمایش{" "}
          <span className="font-bold text-gray-900 dark:text-white">۱</span> تا{" "}
          <span className="font-bold text-gray-900 dark:text-white">۵</span> از{" "}
          <span className="font-bold text-gray-900 dark:text-white">۱۵</span>{" "}
          مورد
        </span>

        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all hover:scale-110">
            <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>

          {[1, 2, 3].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-4 py-2 rounded-lg font-bold transition-all hover:scale-110 ${
                currentPage === page
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                  : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              {page}
            </button>
          ))}

          <button className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all hover:scale-110">
            <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>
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

        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}
