import React, { useState, useEffect } from "react";
import {
  Search,
  Bell,
  Home,
  Users,
  ShoppingCart,
  FileText,
  Settings,
  LogOut,
  TrendingUp,
  TrendingDown,
  Sun,
  Moon,
  ChevronDown,
  Activity,
  DollarSign,
  Package,
  Target,
} from "lucide-react";

export default function CompleteDashboard() {
  const [darkMode, setDarkMode] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [activeMenu, setActiveMenu] = useState("dashboard");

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

  const menuItems = [
    { id: "dashboard", label: "داشبورد", icon: Home },
    { id: "users", label: "کاربران", icon: Users },
    { id: "orders", label: "سفارشات", icon: ShoppingCart },
    { id: "content", label: "محتوا", icon: FileText },
    { id: "settings", label: "تنظیمات", icon: Settings },
  ];

  const stats = [
    {
      label: "کل کاربران",
      value: "۱,۲۴۵",
      change: "+۲.۵%",
      trend: "up",
      icon: Users,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "دوقلوهای فعال",
      value: "۹۸۰",
      change: "+۱.۸%",
      trend: "up",
      icon: Activity,
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "سفارشات در انتظار",
      value: "۳۲",
      change: "+۵%",
      trend: "up",
      icon: Package,
      color: "from-green-500 to-emerald-500",
    },
    {
      label: "درآمد کل",
      value: "۵۴M",
      change: "-۱.۲%",
      trend: "down",
      icon: DollarSign,
      color: "from-orange-500 to-red-500",
    },
  ];

  const orderStatus = [
    { label: "تکمیل شده", value: 180, percentage: 75, color: "bg-green-500" },
    {
      label: "در حال انجام",
      value: 28,
      percentage: 11.6,
      color: "bg-blue-500",
    },
    { label: "در انتظار", value: 20, percentage: 8.3, color: "bg-yellow-500" },
    { label: "لغو شده", value: 12, percentage: 5, color: "bg-red-500" },
  ];

  return (
    <div
      className="flex min-h-screen w-full bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-950 dark:via-blue-950 dark:to-purple-950 transition-colors duration-500"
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

      {/* Sidebar */}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Main Container */}
        <main className="flex-1 overflow-y-auto p-8">
          {/* Page Heading */}
          <div className="mb-8 animate-fadeIn">
            <h1 className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400 bg-clip-text text-transparent mb-2">
              داشبورد
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              خلاصه وضعیت کلی سامانه در یک نگاه
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="group relative bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden animate-fadeIn"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500`}
                />

                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:rotate-12 transition-transform duration-300 shadow-lg`}
                    >
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                    {stat.label}
                  </p>
                  <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-2">
                    {stat.value}
                  </h3>
                  <div
                    className={`flex items-center gap-1 text-xs font-bold ${
                      stat.trend === "up" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {stat.trend === "up" ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {stat.change}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-5 gap-6">
            {/* User Registration Chart */}
            <div
              className="lg:col-span-3 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 animate-fadeIn"
              style={{ animationDelay: "200ms" }}
            >
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  روند ثبت‌نام کاربران
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  آخرین ۳۰ روز
                </p>
              </div>

              <div className="flex items-baseline gap-2 mb-6">
                <h2 className="text-4xl font-black text-gray-900 dark:text-white">
                  ۷۵۰
                </h2>
                <span className="text-green-500 font-bold text-sm">+۱۵.۷%</span>
              </div>

              {/* Chart Area */}
              <div className="h-64 flex items-end justify-between gap-2 mb-4">
                {[65, 45, 78, 92, 55, 88, 73].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 flex flex-col items-center gap-2"
                  >
                    <div
                      className="w-full bg-gray-100 dark:bg-gray-800 rounded-t-lg overflow-hidden group hover:shadow-xl transition-all"
                      style={{ height: "100%" }}
                    >
                      <div
                        className="w-full bg-gradient-to-t from-blue-500 to-purple-600 rounded-t-lg transition-all duration-1000 group-hover:from-purple-600 group-hover:to-blue-500 animate-slideUp"
                        style={{
                          height: `${height}%`,
                          animationDelay: `${i * 100}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between text-xs font-bold text-gray-400 dark:text-gray-500">
                {["هفته ۱", "هفته ۲", "هفته ۳", "هفته ۴"].map((week, i) => (
                  <span key={i}>{week}</span>
                ))}
              </div>
            </div>

            {/* Order Status */}
            <div
              className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 animate-fadeIn"
              style={{ animationDelay: "300ms" }}
            >
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  وضعیت سفارشات
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  این ماه
                </p>
              </div>

              <div className="flex items-baseline gap-2 mb-6">
                <h2 className="text-4xl font-black text-gray-900 dark:text-white">
                  ۲۴۰
                </h2>
                <span className="text-green-500 font-bold text-sm">+۸.۲%</span>
              </div>

              <div className="space-y-4">
                {orderStatus.map((order, i) => (
                  <div
                    key={i}
                    className="animate-slideRight"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <div className="flex justify-between items-center text-sm mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">
                        {order.label}
                      </span>
                      <span className="font-bold text-gray-900 dark:text-white">
                        {order.value}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                      <div
                        className={`${order.color} h-2.5 rounded-full transition-all duration-1000 animate-slideRight`}
                        style={{
                          width: `${order.percentage}%`,
                          animationDelay: `${i * 150}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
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

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideRight {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            height: 0%;
          }
          to {
            opacity: 1;
            height: var(--height);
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

        .animate-slideDown {
          animation: slideDown 0.5s ease-out forwards;
        }

        .animate-slideRight {
          animation: slideRight 0.5s ease-out forwards;
        }

        .animate-slideUp {
          animation: slideUp 1s ease-out forwards;
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}
