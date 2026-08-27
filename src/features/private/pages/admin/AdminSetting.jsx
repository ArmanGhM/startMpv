import React, { useState, useEffect } from "react";

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState("general");
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [passwordLength, setPasswordLength] = useState(8);


  const tabs = [
    { id: "general", label: "عمومی", icon: "tune" },
    { id: "notifications", label: "اعلان‌ها", icon: "notifications_active" },
    { id: "security", label: "امنیت", icon: "security" },
    { id: "api", label: "یکپارچه‌سازی", icon: "api" },
    { id: "billing", label: "صورتحساب", icon: "receipt_long" },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/icon?family=Material+Icons"
        rel="stylesheet"
      />

      <div className="h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-8 transition-colors duration-500 relative w-full">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-400/20 dark:bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
          <div
            className="absolute top-1/2 -left-40 w-96 h-96 bg-purple-400/20 dark:bg-purple-500/20 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute -bottom-40 right-1/3 w-96 h-96 bg-pink-400/20 dark:bg-pink-500/20 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          />

          {/* Floating Particles */}
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-blue-500/30 dark:bg-cyan-400/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`,
              }}
            />
          ))}
        </div>


        {/* Main Content */}
        <div className="relative max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
            <div>
              <h1 className="text-5xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-cyan-400 dark:via-blue-500 dark:to-purple-500 bg-clip-text text-transparent mb-3">
                تنظیمات سامانه
              </h1>
              <p className="text-slate-600 dark:text-gray-400 text-xl">
                پیکربندی عمومی، اعلان‌ها، امنیت و سایر پارامترهای مهم ⚙️
              </p>
            </div>

            <button className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 dark:from-green-600 dark:to-emerald-700 text-white font-bold text-lg shadow-2xl hover:scale-110 transition-all duration-300 flex items-center gap-3">
              <span className="material-icons group-hover:rotate-90 transition-transform duration-300">
                save
              </span>
              <span>ذخیره تغییرات</span>
            </button>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Tabs */}
            <div className="lg:col-span-1 animate-fade-in-delay">
              <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl rounded-3xl p-4 border border-slate-200 dark:border-slate-800 shadow-2xl sticky top-8">
                <div className="space-y-2">
                  {tabs.map((tab, i) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-bold transition-all duration-300 ${
                        activeTab === tab.id
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white shadow-lg scale-105"
                          : "text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:scale-102"
                      }`}
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      <span
                        className={`material-icons ${activeTab === tab.id ? "" : "group-hover:scale-110 transition-transform"}`}
                      >
                        {tab.icon}
                      </span>
                      <span className="text-sm">{tab.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="lg:col-span-3 space-y-8 animate-fade-in-delay-2">
              {activeTab === "general" && (
                <div className="space-y-8">
                  {/* General Settings Card */}
                  <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
                    <div className="p-8 border-b-2 border-slate-200 dark:border-slate-800 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-950 dark:to-slate-900">
                      <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-2">
                        تنظیمات عمومی
                      </h2>
                      <p className="text-slate-600 dark:text-gray-400">
                        اطلاعات کلی و پیکربندی اصلی سامانه را مدیریت کنید
                      </p>
                    </div>

                    <div className="p-8 space-y-8">
                      {/* System Name */}
                      <div className="group">
                        <label className="block text-sm font-bold text-slate-700 dark:text-gray-300 mb-3">
                          نام سامانه
                        </label>
                        <div className="relative">
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 material-icons text-slate-400 group-focus-within:text-blue-600 dark:group-focus-within:text-cyan-400 transition-colors">
                            title
                          </span>
                          <input
                            type="text"
                            defaultValue="سامانه دوقلوی دیجیتال"
                            className="w-full pr-12 pl-4 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-cyan-500 transition-all duration-300"
                          />
                        </div>
                      </div>

                      {/* Logo Upload */}
                      <div>
                        <label className="block text-sm font-bold text-slate-700 dark:text-gray-300 mb-3">
                          لوگوی سامانه
                        </label>
                        <div className="flex items-center gap-6">
                          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 dark:from-cyan-500 dark:to-blue-600 flex items-center justify-center shadow-lg">
                            <span className="material-icons text-white !text-3xl">
                              hub
                            </span>
                          </div>
                          <div className="flex gap-3">
                            <button className="px-6 py-3 rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-cyan-400 font-bold hover:scale-105 transition-transform">
                              تغییر
                            </button>
                            <button className="px-6 py-3 rounded-xl bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 font-bold hover:scale-105 transition-transform">
                              حذف
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Language */}
                      <div className="group">
                        <label className="block text-sm font-bold text-slate-700 dark:text-gray-300 mb-3">
                          زبان پیش‌فرض
                        </label>
                        <select className="w-full px-4 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-cyan-500 transition-all">
                          <option>فارسی</option>
                          <option>English</option>
                        </select>
                      </div>

                      {/* Maintenance Mode */}
                      <div className="p-6 rounded-2xl bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-200 dark:border-yellow-800">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-yellow-100 dark:bg-yellow-900/50 flex items-center justify-center">
                              <span className="material-icons text-yellow-600 dark:text-yellow-400">
                                construction
                              </span>
                            </div>
                            <div>
                              <h4 className="font-black text-slate-800 dark:text-white mb-1">
                                حالت تعمیر و نگهداری
                              </h4>
                              <p className="text-sm text-slate-600 dark:text-gray-400">
                                دسترسی کاربران به سامانه محدود می‌شود
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => setMaintenanceMode(!maintenanceMode)}
                            className={`relative w-16 h-8 rounded-full transition-all duration-300 ${
                              maintenanceMode
                                ? "bg-green-500"
                                : "bg-slate-300 dark:bg-slate-700"
                            }`}
                          >
                            <div
                              className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg transition-all duration-300 ${
                                maintenanceMode ? "right-1" : "right-9"
                              }`}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "notifications" && (
                <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
                  <div className="p-8 border-b-2 border-slate-200 dark:border-slate-800 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-950 dark:to-slate-900">
                    <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-2">
                      تنظیمات اعلان‌ها
                    </h2>
                    <p className="text-slate-600 dark:text-gray-400">
                      نحوه ارسال اعلان‌ها به کاربران و مدیران را مشخص کنید
                    </p>
                  </div>

                  <div className="p-8 space-y-8">
                    {/* Email Notifications */}
                    <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                            <span className="material-icons text-blue-600 dark:text-cyan-400">
                              email
                            </span>
                          </div>
                          <div>
                            <h4 className="font-black text-slate-800 dark:text-white">
                              ارسال اعلان از طریق ایمیل
                            </h4>
                            <p className="text-sm text-slate-600 dark:text-gray-400">
                              دریافت اعلان‌ها در صندوق ایمیل
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            setEmailNotifications(!emailNotifications)
                          }
                          className={`relative w-16 h-8 rounded-full transition-all duration-300 ${
                            emailNotifications
                              ? "bg-green-500"
                              : "bg-slate-300 dark:bg-slate-700"
                          }`}
                        >
                          <div
                            className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg transition-all duration-300 ${
                              emailNotifications ? "right-1" : "right-9"
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    {/* SMS Notifications */}
                    <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center">
                            <span className="material-icons text-purple-600 dark:text-purple-400">
                              sms
                            </span>
                          </div>
                          <div>
                            <h4 className="font-black text-slate-800 dark:text-white">
                              ارسال اعلان از طریق پیامک
                            </h4>
                            <p className="text-sm text-slate-600 dark:text-gray-400">
                              دریافت اعلان‌ها از طریق پیامک
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => setSmsNotifications(!smsNotifications)}
                          className={`relative w-16 h-8 rounded-full transition-all duration-300 ${
                            smsNotifications
                              ? "bg-green-500"
                              : "bg-slate-300 dark:bg-slate-700"
                          }`}
                        >
                          <div
                            className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg transition-all duration-300 ${
                              smsNotifications ? "right-1" : "right-9"
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "security" && (
                <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
                  <div className="p-8 border-b-2 border-slate-200 dark:border-slate-800 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-950 dark:to-slate-900">
                    <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-2">
                      تنظیمات امنیتی
                    </h2>
                    <p className="text-slate-600 dark:text-gray-400">
                      سیاست‌های امنیتی و کنترل دسترسی را مدیریت کنید
                    </p>
                  </div>

                  <div className="p-8 space-y-6">
                    {/* 2FA */}
                    <div className="p-6 rounded-2xl bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
                            <span className="material-icons text-green-600 dark:text-green-400">
                              verified_user
                            </span>
                          </div>
                          <div>
                            <h4 className="font-black text-slate-800 dark:text-white mb-1">
                              احراز هویت دو مرحله‌ای (2FA)
                            </h4>
                            <p className="text-sm text-slate-600 dark:text-gray-400">
                              یک لایه امنیتی اضافه برای ورود به حساب
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => setTwoFactorAuth(!twoFactorAuth)}
                          className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                            twoFactorAuth
                              ? "bg-red-500 text-white hover:bg-red-600"
                              : "bg-green-500 text-white hover:bg-green-600"
                          }`}
                        >
                          {twoFactorAuth ? "غیرفعال‌سازی" : "فعال‌سازی"}
                        </button>
                      </div>
                    </div>

                    {/* Password Length */}
                    <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                            <span className="material-icons text-blue-600 dark:text-cyan-400">
                              password
                            </span>
                          </div>
                          <div>
                            <h4 className="font-black text-slate-800 dark:text-white mb-1">
                              حداقل طول رمز عبور
                            </h4>
                            <p className="text-sm text-slate-600 dark:text-gray-400">
                              تعداد کاراکترهای مورد نیاز برای رمز عبور
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() =>
                              setPasswordLength(Math.max(6, passwordLength - 1))
                            }
                            className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-700 dark:text-white hover:scale-110 transition-transform"
                          >
                            -
                          </button>
                          <div className="w-16 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center font-black text-blue-600 dark:text-cyan-400 text-lg">
                            {passwordLength}
                          </div>
                          <button
                            onClick={() =>
                              setPasswordLength(
                                Math.min(32, passwordLength + 1),
                              )
                            }
                            className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-700 dark:text-white hover:scale-110 transition-transform"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {(activeTab === "api" || activeTab === "billing") && (
                <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden p-16 text-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 dark:from-cyan-500 dark:to-blue-600 mx-auto flex items-center justify-center mb-8">
                    <span className="material-icons text-white !text-6xl">
                      {activeTab === "api" ? "api" : "receipt_long"}
                    </span>
                  </div>
                  <h3 className="text-3xl font-black text-slate-800 dark:text-white mb-4">
                    {activeTab === "api"
                      ? "یکپارچه‌سازی (API)"
                      : "صورتحساب و پرداخت"}
                  </h3>
                  <p className="text-slate-600 dark:text-gray-400 text-lg">
                    این بخش به زودی فعال خواهد شد...
                  </p>
                </div>
              )}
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
          .hover\:scale-102:hover {
            transform: scale(1.02);
          }
        `}</style>
      </div>
    </>
  );
}
