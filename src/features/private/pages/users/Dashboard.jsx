import React, { useState, useEffect } from "react";
import {
  Search,
  Menu,
  X,
  Sun,
  Moon,
  Plus,
  MoreVertical,
  Eye,
  TrendingUp,
  Activity,
  AlertTriangle,
  CheckCircle,
  Layers,
  Bell,
  Settings,
  Home,
  FileText,
  Users,
  BarChart3,
  Filter,
  ChevronDown,
} from "lucide-react";

export default function Dashboard() {
  const [darkMode, setDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const digitalTwins = [
    {
      id: "DT-84391",
      name: "خط تولید شماره ۱",
      icon: "🏭",
      status: "active",
      statusLabel: "فعال",
      statusColor: "green",
      type: "فرآیند",
      date: "۱۴۰۳/۰۵/۰۱",
      efficiency: 98,
      alerts: 0,
      description: "خط تولید اصلی با ظرفیت ۱۰۰۰ واحد در ساعت",
      location: "سالن A",
      uptime: "۹۹.۸%",
    },
    {
      id: "DT-75924",
      name: "ساختمان اداری مرکزی",
      icon: "🏢",
      status: "processing",
      statusLabel: "در حال پردازش",
      statusColor: "yellow",
      type: "دارایی",
      date: "۱۴۰۳/۰۴/۱۵",
      efficiency: 85,
      alerts: 2,
      description: "مدیریت هوشمند انرژی و تهویه",
      location: "مرکز",
      uptime: "۹۵.۲%",
    },
    {
      id: "DT-61098",
      name: "توربین بادی T-112",
      icon: "🌪️",
      status: "error",
      statusLabel: "خطا",
      statusColor: "red",
      type: "محصول",
      date: "۱۴۰۳/۰۲/۲۸",
      efficiency: 45,
      alerts: 5,
      description: "نیاز به تعمیرات فوری در سیستم کنترل",
      location: "پارک بادی شمال",
      uptime: "۶۸.۵%",
    },
    {
      id: "DT-92847",
      name: "سیستم HVAC طبقه ۳",
      icon: "❄️",
      status: "active",
      statusLabel: "فعال",
      statusColor: "green",
      type: "سیستم",
      date: "۱۴۰۳/۰۵/۱۰",
      efficiency: 92,
      alerts: 0,
      description: "کنترل دما و رطوبت خودکار",
      location: "ساختمان B",
      uptime: "۹۷.۳%",
    },
    {
      id: "DT-55632",
      name: "ربات صنعتی ARM-X",
      icon: "🤖",
      status: "active",
      statusLabel: "فعال",
      statusColor: "green",
      type: "تجهیزات",
      date: "۱۴۰۳/۰۴/۲۰",
      efficiency: 96,
      alerts: 1,
      description: "ربات جوشکاری با ۶ محور آزادی",
      location: "سالن C",
      uptime: "۹۸.۹%",
    },
    {
      id: "DT-33421",
      name: "زنجیره تامین لجستیک",
      icon: "🚚",
      status: "processing",
      statusLabel: "در حال پردازش",
      statusColor: "yellow",
      type: "فرآیند",
      date: "۱۴۰۳/۰۳/۰۵",
      efficiency: 78,
      alerts: 3,
      description: "مدیریت موجودی و حمل و نقل",
      location: "انبار مرکزی",
      uptime: "۹۲.۱%",
    },
  ];

  const stats = [
    {
      label: "کل دوقلوها",
      value: "۲۴",
      change: "+۳",
      icon: Layers,
      color: "blue",
      bgGradient: "from-blue-500 to-cyan-500",
    },
    {
      label: "فعال",
      value: "۱۸",
      change: "+۲",
      icon: CheckCircle,
      color: "green",
      bgGradient: "from-green-500 to-emerald-500",
    },
    {
      label: "هشدارها",
      value: "۷",
      change: "-۱",
      icon: AlertTriangle,
      color: "yellow",
      bgGradient: "from-yellow-500 to-orange-500",
    },
    {
      label: "خطاها",
      value: "۲",
      change: "۰",
      icon: Activity,
      color: "red",
      bgGradient: "from-red-500 to-pink-500",
    },
  ];

  const sidebarMenu = [
    { name: "داشبورد", icon: Home, active: true },
    { name: "دوقلوهای دیجیتال", icon: Layers, active: false },
    { name: "تحلیل و گزارش", icon: BarChart3, active: false },
    { name: "کاربران", icon: Users, active: false },
    { name: "مستندات", icon: FileText, active: false },
  ];

  const recentActivity = [
    {
      action: "دوقلوی جدید ایجاد شد",
      item: "DT-84391",
      time: "۵ دقیقه پیش",
      type: "success",
    },
    {
      action: "هشدار کارایی",
      item: "DT-75924",
      time: "۱۵ دقیقه پیش",
      type: "warning",
    },
    {
      action: "به‌روزرسانی سیستم",
      item: "DT-92847",
      time: "۳۰ دقیقه پیش",
      type: "info",
    },
    {
      action: "خطای سیستمی",
      item: "DT-61098",
      time: "۱ ساعت پیش",
      type: "error",
    },
  ];

  const filteredTwins = digitalTwins.filter((twin) => {
    const matchesSearch =
      twin.name.includes(searchQuery) || twin.id.includes(searchQuery);
    const matchesFilter =
      activeFilter === "all" || twin.status === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (color) => {
    const colors = {
      green:
        "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/30",
      yellow:
        "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/30",
      red: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30",
    };
    return colors[color] || colors.green;
  };
  return (
    <>
      <link
        href="https://fonts.googleapis.com/icon?family=Material+Icons"
        rel="stylesheet"
      />

      <div className="flex max-w-360  mx-auto bg-slate-50 dark:bg-[#020617] ">
        {/* Sidebar */}

        {/* Main Content */}
        <main className="flex-1 flex flex-col ">
          {/* Header */}

          {/* Stats Cards */}

          {/* Stats Cards */}
          <div className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="group relative bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden animate-fadeIn"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div
                    className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.bgGradient} opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500`}
                  />

                  <div className="relative flex items-start justify-between">
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                        {stat.label}
                      </p>
                      <h3 className="text-4xl font-black text-gray-900 dark:text-white mb-1">
                        {stat.value}
                      </h3>
                      <span
                        className={`text-xs font-bold ${
                          stat.change.includes("+")
                            ? "text-green-500"
                            : stat.change === "۰"
                            ? "text-gray-500"
                            : "text-red-500"
                        }`}
                      >
                        {stat.change} از ماه قبل
                      </span>
                    </div>

                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.bgGradient} flex items-center justify-center group-hover:rotate-12 transition-transform duration-300 shadow-lg`}
                    >
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Search and Filters */}
          <div className="px-6 pb-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجو بر اساس نام یا شناسه..."
                  className="w-full pr-12 pl-4 py-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500 transition-all"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { value: "all", label: "همه", icon: Filter },
                  { value: "active", label: "فعال", icon: CheckCircle },
                  { value: "processing", label: "پردازش", icon: Activity },
                  { value: "error", label: "خطا", icon: AlertTriangle },
                ].map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => setActiveFilter(filter.value)}
                    className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-300 ${
                      activeFilter === filter.value
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105"
                        : "bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-800 hover:border-blue-500 dark:hover:border-cyan-500 hover:scale-105"
                    }`}
                  >
                    <filter.icon className="w-4 h-4" />
                    {filter.label}
                  </button>
                ))}

                <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white font-bold hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <Plus className="w-5 h-5" />
                  <span className="hidden sm:inline">ایجاد دوقلو</span>
                </button>
              </div>
            </div>
          </div>

          {/* Digital Twins Grid */}
          <div className="flex-1 px-6 pb-6 overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredTwins.map((twin, i) => (
                <div
                  key={twin.id}
                  className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fadeIn"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {/* Card Header */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="text-4xl">{twin.icon}</div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 dark:group-hover:from-cyan-400 dark:group-hover:to-purple-400 transition-all">
                            {twin.name}
                          </h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                            {twin.id}
                          </p>
                        </div>
                      </div>

                      <div
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${getStatusColor(
                          twin.statusColor
                        )}`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full bg-${twin.statusColor}-500 animate-pulse`}
                        />
                        <span className="text-xs font-bold">
                          {twin.statusLabel}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {twin.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600 dark:text-gray-400">
                          کارایی
                        </span>
                        <span className="font-bold text-gray-900 dark:text-white">
                          {twin.efficiency}%
                        </span>
                      </div>
                      <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-1000 ${
                            twin.efficiency > 90
                              ? "bg-gradient-to-r from-green-500 to-emerald-500"
                              : twin.efficiency > 70
                              ? "bg-gradient-to-r from-yellow-500 to-orange-500"
                              : "bg-gradient-to-r from-red-500 to-pink-500"
                          }`}
                          style={{ width: `${twin.efficiency}%` }}
                        />
                      </div>
                    </div>

                    {/* Info Grid */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500 dark:text-gray-400 text-xs">
                          نوع
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {twin.type}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 dark:text-gray-400 text-xs">
                          مکان
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {twin.location}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 dark:text-gray-400 text-xs">
                          تاریخ
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {twin.date}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 dark:text-gray-400 text-xs">
                          آپتایم
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {twin.uptime}
                        </p>
                      </div>
                    </div>

                    {/* Alerts */}
                    {twin.alerts > 0 && (
                      <div className="mt-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-yellow-50 dark:bg-yellow-500/10 border border-yellow-200 dark:border-yellow-500/30">
                        <AlertTriangle className="w-4 h-4 text-yellow-600 dark:text-yellow-500" />
                        <span className="text-xs font-medium text-yellow-700 dark:text-yellow-400">
                          {twin.alerts} هشدار فعال
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="border-t border-gray-200 dark:border-gray-800 p-4 bg-gray-50 dark:bg-gray-950/50 flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white font-medium hover:shadow-lg transition-all duration-300 hover:scale-105">
                      <Eye className="w-4 h-4" />
                      <span className="text-sm">مشاهده جزئیات</span>
                    </button>

                    <button className="w-10 h-10 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 hover:border-blue-500 dark:hover:border-cyan-500 transition-all duration-300 flex items-center justify-center hover:scale-110">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filteredTwins.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 animate-fadeIn">
                <div className="w-32 h-32 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center mb-6">
                  <Search className="w-16 h-16 text-gray-400 dark:text-gray-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  نتیجه‌ای یافت نشد
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-center max-w-md">
                  دوقلویی با این مشخصات پیدا نشد. لطفاً فیلترها یا جستجوی خود را
                  تغییر دهید.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
