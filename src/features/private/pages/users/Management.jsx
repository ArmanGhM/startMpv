import React, { useState, useEffect } from "react";
import {
  MessageCircle,
  Send,
  Paperclip,
  Smile,
  Phone,
  Video,
  Search,
  Clock,
  CheckCircle,
  AlertCircle,
  Star,
  X,
  ChevronDown,
  Filter,
  MoreHorizontal,
  Sun,
  Moon,
  Headphones,
  Mail,
  MapPin,
  Globe,
  Zap,
  TrendingUp,
} from "lucide-react";

export default function Management() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [message, setMessage] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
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

  const tickets = [
    {
      id: 1,
      title: "مشکل در ورود به سیستم",
      customer: "محمد رضایی",
      avatar: "👨",
      status: "open",
      statusLabel: "باز",
      priority: "high",
      priorityLabel: "فوری",
      date: "۱۴۰۳/۰۵/۱۵",
      time: "۱۴:۳۰",
      messages: 12,
      lastMessage: "لطفاً در اسرع وقت پاسخ دهید",
      category: "فنی",
      unread: true,
    },
    {
      id: 2,
      title: "سوال درباره قیمت‌گذاری",
      customer: "فاطمه احمدی",
      avatar: "👩",
      status: "pending",
      statusLabel: "در انتظار",
      priority: "medium",
      priorityLabel: "متوسط",
      date: "۱۴۰۳/۰۵/۱۴",
      time: "۱۰:۱۵",
      messages: 5,
      lastMessage: "آیا تخفیف سازمانی دارید؟",
      category: "فروش",
      unread: false,
    },
    {
      id: 3,
      title: "درخواست ویژگی جدید",
      customer: "علی کریمی",
      avatar: "🧑",
      status: "resolved",
      statusLabel: "حل شده",
      priority: "low",
      priorityLabel: "کم",
      date: "۱۴۰۳/۰۵/۱۳",
      time: "۱۶:۴۵",
      messages: 8,
      lastMessage: "با تشکر از شما",
      category: "پیشنهاد",
      unread: false,
    },
    {
      id: 4,
      title: "خطا در گزارش‌گیری",
      customer: "زهرا محمدی",
      avatar: "👩",
      status: "open",
      statusLabel: "باز",
      priority: "high",
      priorityLabel: "فوری",
      date: "۱۴۰۳/۰۵/۱۵",
      time: "۱۱:۲۰",
      messages: 3,
      lastMessage: "گزارش ماهانه خطا می‌دهد",
      category: "فنی",
      unread: true,
    },
  ];

  const chatMessages = [
    {
      id: 1,
      sender: "customer",
      name: "محمد رضایی",
      avatar: "👨",
      message: "سلام، من نمی‌تونم وارد سیستم بشم",
      time: "۱۴:۳۰",
      status: "read",
    },
    {
      id: 2,
      sender: "support",
      name: "تیم پشتیبانی",
      avatar: "🎯",
      message: "سلام، لطفاً نام کاربری خود را بررسی کنید",
      time: "۱۴:۳۲",
      status: "read",
    },
    {
      id: 3,
      sender: "customer",
      name: "محمد رضایی",
      avatar: "👨",
      message: "نام کاربری درست است ولی رمز عبور قبول نمی‌شود",
      time: "۱۴:۳۵",
      status: "read",
    },
    {
      id: 4,
      sender: "support",
      name: "تیم پشتیبانی",
      avatar: "🎯",
      message:
        "لینک بازیابی رمز عبور برای شما ارسال شد. لطفاً ایمیل خود را چک کنید",
      time: "۱۴:۳۸",
      status: "delivered",
    },
  ];

  const quickReplies = [
    "✅ مشکل شما بررسی می‌شود",
    "⏰ لطفاً کمی صبر کنید",
    "📧 ایمیل شما را چک کنید",
    "🔧 تیم فنی در حال بررسی است",
  ];

  const stats = [
    {
      label: "تیکت‌های باز",
      value: "۲۴",
      icon: MessageCircle,
      color: "from-blue-500 to-cyan-500",
      trend: "+۳",
    },
    {
      label: "در انتظار پاسخ",
      value: "۸",
      icon: Clock,
      color: "from-yellow-500 to-orange-500",
      trend: "-۲",
    },
    {
      label: "حل شده امروز",
      value: "۱۵",
      icon: CheckCircle,
      color: "from-green-500 to-emerald-500",
      trend: "+۵",
    },
    {
      label: "رضایت مشتری",
      value: "۹۸٪",
      icon: Star,
      color: "from-purple-500 to-pink-500",
      trend: "+۲٪",
    },
  ];

  const filteredTickets = tickets.filter((ticket) => {
    const matchesFilter =
      filterStatus === "all" || ticket.status === filterStatus;
    const matchesSearch =
      ticket.title.includes(searchQuery) ||
      ticket.customer.includes(searchQuery);
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status) => {
    const colors = {
      open: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30",
      pending:
        "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/30",
      resolved:
        "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/30",
    };
    return colors[status] || colors.open;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: "bg-red-500",
      medium: "bg-yellow-500",
      low: "bg-green-500",
    };
    return colors[priority] || colors.medium;
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-950 dark:via-blue-950 dark:to-purple-950 transition-colors duration-500"
      dir="rtl"
    >
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 right-0 w-150 h-150 bg-blue-500/10 dark:bg-cyan-500/10 rounded-full blur-3xl animate-pulse"
          style={{
            transform: `translate(${scrollY * 0.2}px, ${scrollY * 0.1}px)`,
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-150 h-150 bg-purple-500/10 dark:bg-purple-500/10 rounded-full blur-3xl animate-pulse"
          style={{
            animationDelay: "2s",
            transform: `translate(-${scrollY * 0.2}px, -${scrollY * 0.1}px)`,
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-pink-500/10 dark:bg-pink-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "4s" }}
        />
      </div>

      {/* Header */}
      <div className="relative z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 px-6 py-6 sticky top-0">
        <div className="flex items-center justify-between">
          <div className="animate-fadeIn">
            <h1 className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-400 dark:to-purple-400 bg-clip-text text-transparent flex items-center gap-3">
              <Headphones className="w-8 h-8" />
              مرکز پشتیبانی
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              مدیریت تیکت‌ها و درخواست‌های مشتریان
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 hover:scale-110"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-blue-600" />
              )}
            </button>

            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              <span>تیکت جدید</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="relative z-10 px-6 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                  <h3 className="text-4xl font-black text-gray-900 dark:text-white mb-1">
                    {stat.value}
                  </h3>
                  <span className="text-xs font-bold text-green-500">
                    {stat.trend} از دیروز
                  </span>
                </div>

                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:rotate-12 transition-transform duration-300 shadow-lg`}
                >
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-6 pb-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Tickets List */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden animate-fadeIn">
              {/* Search & Filter */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-800 space-y-3">
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="جستجو در تیکت‌ها..."
                    className="w-full pr-10 pl-4 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500 transition-all text-sm"
                  />
                </div>

                <div className="flex gap-2">
                  {[
                    { value: "all", label: "همه" },
                    { value: "open", label: "باز" },
                    { value: "pending", label: "انتظار" },
                    { value: "resolved", label: "حل شده" },
                  ].map((filter) => (
                    <button
                      key={filter.value}
                      onClick={() => setFilterStatus(filter.value)}
                      className={`flex-1 px-3 py-2 rounded-lg text-xs font-bold transition-all duration-300 ${
                        filterStatus === filter.value
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                          : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tickets */}
              <div className="h-[calc(100vh-400px)] overflow-y-auto custom-scrollbar">
                {filteredTickets.map((ticket, index) => (
                  <div
                    key={ticket.id}
                    onClick={() => setSelectedTicket(ticket)}
                    className={`p-4 border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-all duration-300 animate-slideRight ${
                      selectedTicket?.id === ticket.id
                        ? "bg-blue-50 dark:bg-blue-900/20 border-r-4 border-r-blue-500"
                        : ""
                    } ${ticket.unread ? "bg-blue-50/50 dark:bg-blue-900/10" : ""}`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-2xl">
                          {ticket.avatar}
                        </div>
                        {ticket.unread && (
                          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border-2 border-white dark:border-gray-900 rounded-full animate-pulse" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <h4 className="font-bold text-sm text-gray-900 dark:text-white truncate">
                            {ticket.title}
                          </h4>
                          <span
                            className={`w-2 h-2 rounded-full ${getPriorityColor(ticket.priority)} flex-shrink-0`}
                          />
                        </div>

                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                          {ticket.customer}
                        </p>

                        <p className="text-xs text-gray-500 dark:text-gray-500 truncate mb-2">
                          {ticket.lastMessage}
                        </p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-bold border ${getStatusColor(ticket.status)}`}
                            >
                              {ticket.statusLabel}
                            </span>
                            <span className="px-2 py-1 rounded-full text-xs font-bold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                              {ticket.category}
                            </span>
                          </div>

                          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-500">
                            <Clock className="w-3 h-3" />
                            {ticket.time}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-2">
            <div
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden h-[calc(100vh-300px)] flex flex-col animate-fadeIn"
              style={{ animationDelay: "200ms" }}
            >
              {selectedTicket ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-gray-200 dark:border-gray-800 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-2xl">
                          {selectedTicket.avatar}
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 dark:text-white">
                            {selectedTicket.customer}
                          </h3>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {selectedTicket.title}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button className="p-2.5 rounded-xl bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all hover:scale-110">
                          <Phone className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        </button>
                        <button className="p-2.5 rounded-xl bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all hover:scale-110">
                          <Video className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        </button>
                        <button className="p-2.5 rounded-xl bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all hover:scale-110">
                          <MoreHorizontal className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 p-6 overflow-y-auto custom-scrollbar space-y-4">
                    {chatMessages.map((msg, index) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.sender === "customer" ? "justify-end" : "justify-start"} animate-slideUp`}
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div
                          className={`max-w-[70%] ${msg.sender === "customer" ? "order-2" : "order-1"}`}
                        >
                          <div className="flex items-end gap-2 mb-1">
                            {msg.sender === "support" && (
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-lg flex-shrink-0">
                                {msg.avatar}
                              </div>
                            )}

                            <div
                              className={`px-4 py-3 rounded-2xl ${
                                msg.sender === "customer"
                                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-none"
                                  : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-none"
                              }`}
                            >
                              <p className="text-sm leading-relaxed">
                                {msg.message}
                              </p>
                            </div>

                            {msg.sender === "customer" && (
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-lg flex-shrink-0">
                                {msg.avatar}
                              </div>
                            )}
                          </div>

                          <div
                            className={`flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500 ${msg.sender === "customer" ? "justify-end" : "justify-start"}`}
                          >
                            <span>{msg.time}</span>
                            {msg.sender === "support" &&
                              msg.status === "read" && (
                                <CheckCircle className="w-3 h-3 text-blue-500" />
                              )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Replies */}
                  <div className="px-6 py-3 border-t border-gray-200 dark:border-gray-800">
                    <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-2">
                      {quickReplies.map((reply, index) => (
                        <button
                          key={index}
                          onClick={() => setMessage(reply)}
                          className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap transition-all hover:scale-105"
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Input */}
                  <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                    <div className="flex items-end gap-3">
                      <button className="p-3 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all hover:scale-110">
                        <Paperclip className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </button>

                      <div className="flex-1 relative">
                        <textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="پیام خود را بنویسید..."
                          rows="1"
                          className="w-full px-4 py-3 pr-12 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500 transition-all resize-none"
                        />
                        <button className="absolute left-3 bottom-3 p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-all">
                          <Smile className="w-5 h-5 text-gray-400" />
                        </button>
                      </div>

                      <button className="p-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-xl transition-all hover:scale-110">
                        <Send className="w-5 h-5 text-white" />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-12">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center mb-6">
                    <MessageCircle className="w-16 h-16 text-blue-600 dark:text-cyan-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    تیکتی انتخاب نشده
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-center max-w-md">
                    یک تیکت از لیست سمت راست انتخاب کنید تا بتوانید مکالمه را
                    مشاهده و پاسخ دهید
                  </p>
                </div>
              )}
            </div>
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

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(10px);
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

        .animate-slideRight {
          animation: slideRight 0.4s ease-out forwards;
        }

        .animate-slideUp {
          animation: slideUp 0.4s ease-out forwards;
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(156, 163, 175, 0.3);
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(156, 163, 175, 0.5);
        }

        .dark .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(75, 85, 99, 0.5);
        }

        .dark .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(75, 85, 99, 0.7);
        }
      `}</style>
    </div>
  );
}
