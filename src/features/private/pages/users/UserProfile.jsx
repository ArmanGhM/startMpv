import { useEffect, useState } from "react";
import { getProfile } from "../../../../services/authService";

export default function UserProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await getProfile();
        setProfile(res.data);
      } catch (err) {
        if (err.response?.status === 401) {
          setError("لطفاً دوباره وارد حساب خود شوید");
        } else if (err.request) {
          setError("ارتباط با سرور برقرار نشد");
        } else {
          setError("خطا در دریافت اطلاعات پروفایل");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="p-8 text-center">
        <div className="inline-block w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          در حال بارگذاری پروفایل...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center">
        <div className="text-red-500 font-medium text-lg">{error}</div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="p-8 text-center text-slate-500">
        اطلاعات پروفایل یافت نشد
      </div>
    );
  }

  // اطلاعات دریافتی از API
  const fullName =
    `${profile.first_name || ""} ${profile.last_name || ""}`.trim() || "کاربر";
  const mobile = profile.mobile_phone || "---";
  const companyPhone = profile.company_phone || "---";
  const postalCode = profile.postal_code || "---";
  const address = profile.address || "---";
  const projects = profile.projects || [];

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 space-y-8">
      {/* هدر پروفایل */}
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 shadow-lg">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* آواتار */}
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold shadow-xl ring-4 ring-white dark:ring-slate-800">
            {fullName.charAt(0)}
          </div>

          <div className="text-center md:text-right flex-1">
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-white">
              {fullName}
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              اطلاعات کاربری و پروژه‌های ثبت‌شده
            </p>
          </div>
        </div>
      </div>

      {/* کارت اطلاعات تماس */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <InfoCard title="تلفن همراه" value={mobile} icon="📱" />
        <InfoCard title="تلفن شرکت" value={companyPhone} icon="🏢" />
        <InfoCard title="کد پستی" value={postalCode} icon="📮" />
      </div>

      {/* آدرس */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
          <span>📍</span> آدرس
        </h2>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
          {address}
        </p>
      </div>

      {/* پروژه‌ها */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
          <span>📁</span> پروژه‌ها
        </h2>

        {projects.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400 text-center py-8">
            هنوز پروژه‌ای ثبت نشده است
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-cyan-400 transition-all"
              >
                <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">
                  {project.description}
                </p>
                <a
                  href={project.project_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-cyan-400 hover:underline"
                >
                  مشاهده پروژه
                  <span>↗</span>
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// کامپوننت کمکی برای نمایش هر فیلد
function InfoCard({ title, value, icon }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">{title}</p>
          <p className="text-slate-800 dark:text-white font-semibold text-lg">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}
