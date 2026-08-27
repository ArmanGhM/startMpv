import React, { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Download,
  Plus,
  Eye,
  Edit3,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
  MoreVertical,
  Calendar,
  User,
  DollarSign,
  Package,
  TrendingUp,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
} from "lucide-react";

export default function OrdersManagement() {
  const [darkMode, setDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrders, setSelectedOrders] = useState([]);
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

  const orders = [
    {
      id: "#DT-1205",
      user: "علیرضا محمدی",
      date: "۱۴۰۲/۰۳/۱۵",
      amount: "۲,۵۰۰,۰۰۰",
      status: "completed",
      statusLabel: "تکمیل شده",
      avatar: "👨",
    },
    {
      id: "#DT-1204",
      user: "زهرا احمدی",
      date: "۱۴۰۲/۰۳/۱۴",
      amount: "۱,۸۰۰,۰۰۰",
      status: "processing",
      statusLabel: "در حال انجام",
      avatar: "👩",
    },
    {
      id: "#DT-1203",
      user: "مرتضی حسینی",
      date: "۱۴۰۲/۰۳/۱۲",
      amount: "۳,۲۰۰,۰۰۰",
      status: "pending",
      statusLabel: "در انتظار",
      avatar: "🧑",
    },
    {
      id: "#DT-1202",
      user: "فاطمه رضایی",
      date: "۱۴۰۲/۰۳/۱۱",
      amount: "۹۵۰,۰۰۰",
      status: "cancelled",
      statusLabel: "لغو شده",
      avatar: "👩",
    },
    {
      id: "#DT-1201",
      user: "نیما شریفی",
      date: "۱۴۰۲/۰۳/۱۰",
      amount: "۴,۱۰۰,۰۰۰",
      status: "completed",
      statusLabel: "تکمیل شده",
      avatar: "👨",
    },
    {
      id: "#DT-1200",
      user: "سارا کریمی",
      date: "۱۴۰۲/۰۳/۰۹",
      amount: "۱,۵۰۰,۰۰۰",
      status: "processing",
      statusLabel: "در حال انجام",
      avatar: "👩",
    },
  ];

  const stats = [
    {
      label: "کل سفارشات",
      value: "۲۴۸",
      icon: Package,
      color: "from-blue-500 to-cyan-500",
      change: "+۱۲",
    },
    {
      label: "تکمیل شده",
      value: "۱۸۵",
      icon: CheckCircle,
      color: "from-green-500 to-emerald-500",
      change: "+۸",
    },
    {
      label: "در انتظار",
      value: "۴۳",
      icon: Clock,
      color: "from-yellow-500 to-orange-500",
      change: "+۴",
    },
    {
      label: "لغو شده",
      value: "۲۰",
      icon: XCircle,
      color: "from-red-500 to-pink-500",
      change: "-۲",
    },
  ];

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.user.includes(searchQuery) || order.id.includes(searchQuery);
    const matchesStatus =
      filterStatus === "all" || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    const colors = {
      completed:
        "bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/30",
      processing:
        "bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/30",
      pending:
        "bg-yellow-100 dark:bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/30",
      cancelled:
        "bg-red-100 dark:bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/30",
    };
    return colors[status] || colors.pending;
  };

  const getStatusIcon = (status) => {
    const icons = {
      completed: CheckCircle,
      processing: AlertCircle,
      pending: Clock,
      cancelled: XCircle,
    };
    const Icon = icons[status] || Clock;
    return <Icon className="w-3 h-3" />;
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
            مدیریت سفارشات
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            لیست سفارشات دوقلوهای دیجیتال را مشاهده و مدیریت کنید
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
            <span>سفارش جدید</span>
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
                <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-1">
                  {stat.value}
                </h3>
                <span className="text-xs font-bold text-green-500">
                  {stat.change} این ماه
                </span>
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

      {/* Main Table */}
      <div
        className="relative z-10 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden animate-fadeIn"
        style={{ animationDelay: "200ms" }}
      >
        {/* Toolbar */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div className="flex-1 w-full lg:w-auto relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجو بر اساس نام یا شماره..."
              className="w-full pr-11 pl-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500 transition-all"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500 transition-all"
            >
              <option value="all">همه وضعیت‌ها</option>
              <option value="completed">تکمیل شده</option>
              <option value="processing">در حال انجام</option>
              <option value="pending">در انتظار</option>
              <option value="cancelled">لغو شده</option>
            </select>

            <button className="flex items-center gap-2 px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all hover:scale-105">
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">فیلتر</span>
            </button>

            <button className="flex items-center gap-2 px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all hover:scale-105">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">خروجی</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800">
              <tr>
                <th className="text-right px-6 py-4 text-xs font-bold text-gray-600 dark:text-gray-400 uppercase">
                  شماره سفارش
                </th>
                <th className="text-right px-6 py-4 text-xs font-bold text-gray-600 dark:text-gray-400 uppercase">
                  کاربر
                </th>
                <th className="text-right px-6 py-4 text-xs font-bold text-gray-600 dark:text-gray-400 uppercase">
                  تاریخ ثبت
                </th>
                <th className="text-right px-6 py-4 text-xs font-bold text-gray-600 dark:text-gray-400 uppercase">
                  مبلغ کل
                </th>
                <th className="text-right px-6 py-4 text-xs font-bold text-gray-600 dark:text-gray-400 uppercase">
                  وضعیت
                </th>
                <th className="text-right px-6 py-4 text-xs font-bold text-gray-600 dark:text-gray-400 uppercase">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredOrders.map((order, index) => (
                <tr
                  key={order.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors animate-slideRight"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <td className="px-6 py-4">
                    <span className="font-bold text-gray-900 dark:text-white">
                      {order.id}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xl">
                        {order.avatar}
                      </div>
                      <span className="text-gray-700 dark:text-gray-300">
                        {order.user}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-700 dark:text-gray-300">
                      {order.date}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-900 dark:text-white">
                      {order.amount} تومان
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}
                    >
                      {getStatusIcon(order.status)}
                      {order.statusLabel}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-all hover:scale-110">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-all hover:scale-110">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-all hover:scale-110">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-sm text-gray-600 dark:text-gray-400">
            نمایش{" "}
            <span className="font-bold text-gray-900 dark:text-white">۱-۶</span>{" "}
            از{" "}
            <span className="font-bold text-gray-900 dark:text-white">۱۰۰</span>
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

        .animate-slideRight {
          animation: slideRight 0.5s ease-out forwards;
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}
