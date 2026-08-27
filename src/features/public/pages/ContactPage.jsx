import React, { useState } from "react";
import { useTranslation } from "react-i18next";

export default function ContactPage() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert(t("contact.form_success"));
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const socialLinks = [
    {
      icon: "telegram",
      color: "from-blue-400 to-blue-600",
      name: t("contact.social_telegram"),
    },
    {
      icon: "chat",
      color: "from-green-400 to-green-600",
      name: t("contact.social_whatsapp"),
    },
    {
      icon: "language",
      color: "from-purple-400 to-purple-600",
      name: t("contact.social_website"),
    },
    {
      icon: "mail",
      color: "from-red-400 to-red-600",
      name: t("contact.social_email"),
    },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/icon?family=Material+Icons"
        rel="stylesheet"
      />

      <div className="min-h-screen relative bg-slate-50 dark:bg-[#020617] transition-colors duration-500">
        <div className="py-16 sm:py-24 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-400/20 dark:bg-cyan-500/30 rounded-full blur-3xl animate-pulse" />
            <div
              className="absolute top-1/2 -left-40 w-96 h-96 bg-purple-400/20 dark:bg-purple-500/30 rounded-full blur-3xl animate-pulse"
              style={{ animationDelay: "1s" }}
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-block px-4 py-2 rounded-full bg-blue-100 dark:bg-cyan-500/10 border border-blue-200 dark:border-cyan-500/30 text-blue-600 dark:text-cyan-400 text-sm font-medium mb-6 animate-fade-in">
              {t("contact.badge")}
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-cyan-400 dark:via-blue-500 dark:to-purple-500 bg-clip-text text-transparent mb-6 animate-fade-in">
              {t("contact.title")}
            </h1>

            <p className="text-lg md:text-xl text-slate-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed animate-fade-in-delay">
              {t("contact.description")}
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="lg:col-span-3">
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 md:p-10 border border-slate-200 dark:border-slate-800 shadow-xl">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white mb-2">
                  {t("contact.form_title")}
                </h2>
                <p className="text-slate-600 dark:text-gray-400 mb-8">
                  {t("contact.form_desc")}
                </p>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="group">
                      <label className="block text-slate-700 dark:text-gray-300 text-sm font-medium mb-2">
                        {t("contact.name_label")}
                      </label>
                      <div className="relative">
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 material-icons text-slate-400 group-focus-within:text-blue-600 dark:group-focus-within:text-cyan-400 transition-colors">
                          person
                        </span>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder={t("contact.name_placeholder")}
                          className="w-full pr-12 pl-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        />
                      </div>
                    </div>

                    <div className="group">
                      <label className="block text-slate-700 dark:text-gray-300 text-sm font-medium mb-2">
                        {t("contact.email_label")}
                      </label>
                      <div className="relative">
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 material-icons text-slate-400 group-focus-within:text-blue-600 dark:group-focus-within:text-cyan-400 transition-colors">
                          mail
                        </span>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder={t("contact.email_placeholder")}
                          className="w-full pr-12 pl-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="group">
                    <label className="block text-slate-700 dark:text-gray-300 text-sm font-medium mb-2">
                      {t("contact.subject_label")}
                    </label>
                    <div className="relative">
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 material-icons text-slate-400 group-focus-within:text-blue-600 dark:group-focus-within:text-cyan-400 transition-colors">
                        subject
                      </span>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder={t("contact.subject_placeholder")}
                        className="w-full pr-12 pl-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="group">
                    <label className="block text-slate-700 dark:text-gray-300 text-sm font-medium mb-2">
                      {t("contact.message_label")}
                    </label>
                    <div className="relative">
                      <span className="absolute right-4 top-4 material-icons text-slate-400 group-focus-within:text-blue-600 dark:group-focus-within:text-cyan-400 transition-colors">
                        chat
                      </span>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="6"
                        placeholder={t("contact.message_placeholder")}
                        className="w-full pr-12 pl-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500 focus:border-transparent transition-all duration-300 resize-none"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSubmit}
                    className="group w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 dark:from-cyan-500 dark:to-blue-600 text-white font-bold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3"
                  >
                    <span>{t("contact.send")}</span>
                    <span className="material-icons group-hover:translate-x-[-4px] transition-transform duration-300">
                      send
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 shadow-xl">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">
                  {t("contact.info_title")}
                </h3>

                <div className="space-y-6">
                  <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 dark:from-cyan-500 dark:to-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <span className="material-icons text-white !text-2xl">
                        call
                      </span>
                    </div>
                    <div>
                      <p className="text-slate-500 dark:text-gray-400 text-sm mb-1">
                        {t("contact.phone_label")}
                      </p>
                      <a
                        href="tel:+982112345678"
                        className="text-slate-800 dark:text-white font-bold text-lg hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                      >
                        {t("contact.phone_value")}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 dark:from-green-400 dark:to-emerald-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <span className="material-icons text-white !text-2xl">
                        mail
                      </span>
                    </div>
                    <div>
                      <p className="text-slate-500 dark:text-gray-400 text-sm mb-1">
                        {t("contact.email_info_label")}
                      </p>
                      <a
                        href="mailto:support@digitaltwin.com"
                        className="text-slate-800 dark:text-white font-bold text-lg hover:text-blue-600 dark:hover:text-cyan-400 transition-colors break-all"
                      >
                        {t("contact.email_info_value")}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group cursor-pointer">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 dark:from-orange-400 dark:to-red-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shrink-0">
                      <span className="material-icons text-white !text-2xl">
                        location_on
                      </span>
                    </div>
                    <div>
                      <p className="text-slate-500 dark:text-gray-400 text-sm mb-1">
                        {t("contact.address_label")}
                      </p>
                      <p className="text-slate-800 dark:text-white font-bold text-base leading-relaxed">
                        {t("contact.address_value")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group cursor-pointer">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 dark:from-indigo-400 dark:to-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shrink-0">
                      <span className="material-icons text-white !text-2xl">
                        schedule
                      </span>
                    </div>
                    <div>
                      <p className="text-slate-500 dark:text-gray-400 text-sm mb-1">
                        {t("contact.working_hours_label")}
                      </p>
                      <p className="text-slate-800 dark:text-white font-bold text-base whitespace-pre-line">
                        {t("contact.working_hours_value")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 px-2">
                  {t("contact.map_title")}
                </h3>
                <div className="w-full h-64 rounded-xl overflow-hidden relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 group-hover:opacity-0 transition-opacity duration-300 z-10" />
                  <img
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&h=400&fit=crop"
                    alt="Map Location"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-2xl animate-bounce">
                      <span className="material-icons text-white !text-2xl">
                        location_on
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xl">
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
                  {t("contact.social_title")}
                </h3>
                <div className="grid grid-cols-4 gap-3">
                  {socialLinks.map((social, i) => (
                    <button
                      key={i}
                      className={`group relative w-full aspect-square rounded-xl bg-gradient-to-br ${social.color} flex flex-col items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-2xl overflow-hidden`}
                      title={social.name}
                    >
                      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
                      <span className="material-icons text-white !text-2xl relative z-10">
                        {social.icon}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-slate-600 dark:text-gray-400 text-sm">
                {t("contact.footer_text")}
              </p>
              <div className="flex gap-6">
                <a
                  href="#"
                  className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 text-sm transition-colors"
                >
                  {t("contact.privacy")}
                </a>
                <a
                  href="#"
                  className="text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 text-sm transition-colors"
                >
                  {t("contact.terms")}
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <style jsx>{`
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
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        .animate-fade-in-delay {
          animation: fade-in 0.8s ease-out 0.2s forwards;
          opacity: 0;
        }
      `}</style>
    </>
  );
}
