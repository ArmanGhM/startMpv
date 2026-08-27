import React from "react";
import { useTranslation } from "react-i18next";

export default function IndexFooter() {
  const { t } = useTranslation();

  const services = [
    { key: "footer.service_dark_factory" },
    { key: "footer.service_automation" },
    { key: "footer.service_ai" },
    { key: "footer.service_iot" },
  ];

  const companyLinks = [
    { key: "footer.company_about" },
    { key: "footer.company_contact" },
    { key: "footer.company_blog" },
    { key: "footer.company_clients" },
  ];

  return (
    <footer className="relative bg-slate-900 dark:bg-black border-t border-slate-800 py-12 overflow-hidden">
      {/* تزیین پس‌زمینه - آینه‌شده در RTL */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 ltr:right-0 rtl:left-0 w-72 h-72 bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* برند */}
          <div className="animate-[fadeIn_0.8s_ease-out_forwards]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 text-cyan-400">
                <svg
                  fill="none"
                  viewBox="0 0 48 48"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    clipRule="evenodd"
                    d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z"
                    fill="currentColor"
                    fillRule="evenodd"
                  ></path>
                </svg>
              </div>
              <span className="text-white font-bold text-lg">
                {t("footer.brand_name")}
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t("footer.brand_desc")}
            </p>
          </div>

          {/* خدمات */}
          <div className="animate-[fadeIn_0.8s_ease-out_0.2s_forwards] opacity-0">
            <h5 className="text-white font-bold mb-4">
              {t("footer.services_title")}
            </h5>
            <ul className="space-y-2.5">
              {services.map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="group/link text-gray-400 hover:text-cyan-400 transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-current opacity-0 group-hover/link:opacity-100 transition-opacity ltr:order-first rtl:order-last" />
                    <span className="ltr:group-hover/link:translate-x-1 rtl:group-hover/link:-translate-x-1 transition-transform duration-200">
                      {t(item.key)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* شرکت */}
          <div className="animate-[fadeIn_0.8s_ease-out_0.4s_forwards] opacity-0">
            <h5 className="text-white font-bold mb-4">
              {t("footer.company_title")}
            </h5>
            <ul className="space-y-2.5">
              {companyLinks.map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="group/link text-gray-400 hover:text-cyan-400 transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-current opacity-0 group-hover/link:opacity-100 transition-opacity ltr:order-first rtl:order-last" />
                    <span className="ltr:group-hover/link:translate-x-1 rtl:group-hover/link:-translate-x-1 transition-transform duration-200">
                      {t(item.key)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* تماس */}
          <div className="animate-[fadeIn_0.8s_ease-out_0.6s_forwards] opacity-0">
            <h5 className="text-white font-bold mb-4">
              {t("footer.contact_title")}
            </h5>
            <div className="space-y-3 text-gray-400 text-sm">
              <p className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 flex-shrink-0 text-cyan-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                {t("footer.address")}
              </p>
              <p className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 flex-shrink-0 text-cyan-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                {t("footer.phone")}
              </p>
              <p className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 flex-shrink-0 text-cyan-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                {t("footer.email")}
              </p>
            </div>
          </div>
        </div>
        {console.log("footer.brand_name =>", t("footer.brand_name"))}
        {/* خط پایانی */}
        <div className="pt-8 border-t border-slate-800 text-center">
          <p className="text-gray-500 text-sm">{t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
