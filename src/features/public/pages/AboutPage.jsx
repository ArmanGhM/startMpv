import React from "react";
import { useTranslation } from "react-i18next";
import HeroSection from "../components/About/HeroSection";
import ValuesSection from "../components/About/ValuesSection";

export default function AboutPage() {
  const { t } = useTranslation();

  const timelineData = [
    {
      year: t("about.t1_year"),
      title: t("about.t1_title"),
      text: t("about.t1_text"),
    },
    {
      year: t("about.t2_year"),
      title: t("about.t2_title"),
      text: t("about.t2_text"),
    },
    {
      year: t("about.t3_year"),
      title: t("about.t3_title"),
      text: t("about.t3_text"),
    },
    {
      year: t("about.t4_year"),
      title: t("about.t4_title"),
      text: t("about.t4_text"),
    },
  ];

  const teamMembers = [
    {
      name: t("about.member1_name"),
      role: t("about.member1_role"),
      bio: t("about.member1_bio"),
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
    {
      name: t("about.member2_name"),
      role: t("about.member2_role"),
      bio: t("about.member2_bio"),
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    },
    {
      name: t("about.member3_name"),
      role: t("about.member3_role"),
      bio: t("about.member3_bio"),
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    },
  ];

  return (
    <div>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <HeroSection />
        <ValuesSection />

        {/* Timeline Section */}
        <section className="my-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center mb-12 animate-fadeIn">
            {t("about.timeline_title")}
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="relative border-r-2 border-gray-300 dark:border-gray-700 mr-2">
              {timelineData.map((item, index) => (
                <div
                  key={index}
                  className="relative pr-8 pb-12 animate-slideRight"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="absolute right-0 top-0 w-4 h-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full border-4 border-white dark:border-gray-900 shadow-lg animate-pulse"></div>
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-all duration-300 hover:shadow-xl">
                    <span className="inline-block px-4 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-bold rounded-full mb-3">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="my-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center mb-4 animate-fadeIn">
            {t("about.team_title")}
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            {t("about.team_desc")}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembers.map((member, i) => (
              <div
                key={i}
                className="group bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 animate-fadeIn"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full animate-spin-slow opacity-75"></div>
                  <img
                    src={member.img}
                    alt={member.name}
                    className="relative w-full h-full rounded-full object-cover border-4 border-white dark:border-gray-800 group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white text-center">
                  {member.name}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 text-sm text-center font-semibold mb-2">
                  {member.role}
                </p>
                <p className="text-gray-600 dark:text-gray-400 text-sm text-center leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="my-16">
          <div className="relative rounded-2xl overflow-hidden p-12 text-center animate-fadeIn">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-90"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {t("about.cta_title")}
              </h2>
              <p className="text-gray-100 text-lg mb-8 max-w-2xl mx-auto">
                {t("about.cta_desc")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-white text-blue-600 rounded-lg font-bold hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-xl">
                  {t("about.cta_button1")}
                </button>
                <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold hover:bg-white hover:text-blue-600 transition-all duration-300">
                  {t("about.cta_button2")}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
