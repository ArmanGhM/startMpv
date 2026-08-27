import React, { useState, useEffect } from "react";
import {
  BarChart3,
  Download,
  Calendar,
  Activity,
  Target,
  Users,
  ShoppingCart,
  TrendingUp,
  TrendingDown,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Sun,
  Moon,
  Filter,
  RefreshCw,
} from "lucide-react";

export default function AnalyticsReports() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [chartView, setChartView] = useState("daily");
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

  const stats = [
    {
      label: "وضعیت دوقلوها",
      value: "۹۸۰",
      total: "۱,۰۵۰",
      percentage: "۹۳.۳٪ فعال",
      trend: "up",
      icon: Target,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "عملکرد سامانه",
      value: "۹۹.۸٪",
      description: "آپ‌تایم",
      trend: "up",
      icon: Activity,
      color: "from-green-500 to-emerald-500",
    },
    {
      label: "کاربران فعال",
      value: "۸۹۰",
      description: "+۳۵ کاربر جدید امروز",
      trend: "up",
      icon: Users,
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "سفارشات جدید",
      value: "۷۶",
      description: "-۳٪ نسبت به دیروز",
      trend: "down",
      icon: ShoppingCart,
      color: "from-orange-500 to-red-500",
    },
  ];

  const chartData = [180, 108, 144, 36, 108, 72, 180, 144, 108, 216, 144];

  const orders = [
    {
      id: "#12056",
      user: "علی رضایی",
      date: "۱۴۰۳/۰۳/۱۵",
      amount: "۲,۵۰۰,۰۰۰",
      status: "completed",
      statusLabel: "تکمیل شده",
    },
    {
      id: "#12055",
      user: "مریم احمدی",
      date: "۱۴۰۳/۰۳/۱۴",
      amount: "۱,۲۰۰,۰۰۰",
      status: "processing",
      statusLabel: "در حال انجام",
    },
    {
      id: "#12054",
      user: "رضا حسینی",
      date: "۱۴۰۳/۰۳/۱۴",
      amount: "۵,۰۰۰,۰۰۰",
      status: "pending",
      statusLabel: "در انتظار",
    },
    {
      id: "#12053",
      user: "سارا محمدی",
      date: "۱۴۰۳/۰۳/۱۳",
      amount: "۱,۲۰۰,۰۰۰",
      status: "cancelled",
      statusLabel: "لغو شده",
    },
  ];

  const getStatusColor = (status) => {
    const colors = {
      completed:
        "bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400",
      processing:
        "bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400",
      pending:
        "bg-yellow-100 dark:bg-yellow-500/10 text-yellow-700 dark:text-yellow-400",
      cancelled: "bg-red-100 dark:bg-red-500/10 text-red-700 dark:text-red-400",
    };
    return colors[status] || colors.pending;
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-950 dark:via-blue-950 dark:to-purple-950 transition-colors duration-500 p-8"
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
            گزارش و تحلیل
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            نمودارها و گزارش‌های تحلیلی از عملکرد سامانه
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500 transition-all"
          >
            <option value="today">امروز</option>
            <option value="week">هفته گذشته</option>
            <option value="month">ماه گذشته</option>
            <option value="custom">بازه دلخواه</option>
          </select>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:scale-110 transition-all"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
              <Moon className="w-5 h-5 text-blue-600" />
            )}
          </button>

          <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold hover:shadow-xl transition-all hover:scale-105">
            <Download className="w-5 h-5" />
            <span>دریافت گزارش</span>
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

            <div className="relative">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-4">
                <stat.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{stat.label}</span>
              </div>

              <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-1">
                {stat.value}
                {stat.total && (
                  <span className="text-base font-normal text-gray-400">
                    {" "}
                    / {stat.total}
                  </span>
                )}
              </h3>

              <div
                className={`flex items-center gap-1 text-sm font-medium ${
                  stat.trend === "up" ? "text-green-500" : "text-red-500"
                }`}
              >
                {stat.trend === "up" ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {stat.percentage || stat.description}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="relative z-10 grid lg:grid-cols-2 gap-6 mb-8">
        {/* Activity Chart */}
        <div
          className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 animate-fadeIn"
          style={{ animationDelay: "200ms" }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                فعالیت کاربران
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                کاربران فعال روزانه (DAU)
              </p>
            </div>

            <div className="flex gap-1 p-1 rounded-xl bg-gray-100 dark:bg-gray-800">
              {["daily", "weekly", "monthly"].map((view) => (
                <button
                  key={view}
                  onClick={() => setChartView(view)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    chartView === view
                      ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                      : "text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {view === "daily"
                    ? "روزانه"
                    : view === "weekly"
                      ? "هفتگی"
                      : "ماهانه"}
                </button>
              ))}
            </div>
          </div>

          <div className="h-72 flex items-end justify-between gap-2">
            {chartData.map((height, i) => (
              <div
                key={i}
                className="flex-1 flex flex-col items-center gap-2 group"
              >
                <div
                  className="w-full bg-gray-100 dark:bg-gray-800 rounded-t-lg overflow-hidden transition-all"
                  style={{ height: "100%" }}
                >
                  <div
                    className="w-full bg-gradient-to-t from-blue-600 to-blue-400 dark:from-cyan-500 dark:to-cyan-300 rounded-t-lg transition-all duration-1000 group-hover:from-purple-600 group-hover:to-purple-400 animate-slideUp"
                    style={{
                      height: `${(height / 288) * 100}%`,
                      animationDelay: `${i * 50}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pie Chart */}
        <div
          className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 animate-fadeIn"
          style={{ animationDelay: "300ms" }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                توزیع سفارشات
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                بر اساس نوع پلن
              </p>
            </div>

            <div className="flex gap-1 p-1 rounded-xl bg-gray-100 dark:bg-gray-800">
              <button className="px-3 py-1.5 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm font-medium shadow-sm">
                ماه
              </button>
              <button className="px-3 py-1.5 rounded-lg text-gray-600 dark:text-gray-400 text-sm font-medium">
                سال
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center py-8">
            <div className="relative w-64 h-64">
              <svg
                className="w-full h-full transform -rotate-90"
                viewBox="0 0 36 36"
              >
                {/* Base circle */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.9155"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-gray-200 dark:text-gray-800"
                />
                {/* Blue segment (60%) */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.9155"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="3"
                  strokeDasharray="60, 40"
                  className="animate-drawCircle"
                  style={{ animationDelay: "0ms" }}
                />
                {/* Green segment (40%) */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.9155"
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth="3"
                  strokeDasharray="25, 75"
                  strokeDashoffset="-60"
                  className="animate-drawCircle"
                  style={{ animationDelay: "300ms" }}
                />
                {/* Yellow segment (15%) */}
                <circle
                  cx="18"
                  cy="18"
                  r="15.9155"
                  fill="none"
                  stroke="#facc15"
                  strokeWidth="3"
                  strokeDasharray="15, 85"
                  strokeDashoffset="-85"
                  className="animate-drawCircle"
                  style={{ animationDelay: "600ms" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black text-gray-900 dark:text-white">
                  ۲۴۰
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  کل سفارشات
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-around flex-wrap gap-4 mt-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                پلن پایه
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                پلن حرفه‌ای
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                پلن سازمانی
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div
        className="relative z-10 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden animate-fadeIn"
        style={{ animationDelay: "400ms" }}
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
            گزارش جامع سفارشات
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            لیست آخرین سفارشات ثبت شده در سیستم
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800">
              <tr>
                <th className="text-right px-6 py-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  شناسه سفارش
                </th>
                <th className="text-right px-6 py-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  کاربر
                </th>
                <th className="text-right px-6 py-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  تاریخ
                </th>
                <th className="text-right px-6 py-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  مبلغ
                </th>
                <th className="text-right px-6 py-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  وضعیت
                </th>
                <th className="text-right px-6 py-4 text-sm font-medium text-gray-600 dark:text-gray-400"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {orders.map((order, index) => (
                <tr
                  key={order.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors animate-slideRight"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                    {order.user}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                    {order.date}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                    {order.amount} تومان
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}
                    >
                      {order.statusLabel}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
                      <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between p-4 border-t border-gray-200 dark:border-gray-800">
          <span className="text-sm text-gray-600 dark:text-gray-400">
            نمایش ۱ تا ۴ از ۲۵ سفارش
          </span>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
              <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
            <button className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
              <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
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

        @keyframes slideUp {
          from {
            height: 0%;
          }
          to {
            height: var(--height);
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

        @keyframes drawCircle {
          from {
            stroke-dasharray: 0, 100;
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

        .animate-slideUp {
          animation: slideUp 1s ease-out forwards;
        }

        .animate-slideRight {
          animation: slideRight 0.5s ease-out forwards;
        }

        .animate-drawCircle {
          animation: drawCircle 1s ease-out forwards;
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}
