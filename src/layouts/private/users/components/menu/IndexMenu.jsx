import { useState, useEffect } from "react";
import {
  BiHome,
  BiUser,
  BiCog,
  BiLogOut,
  BiChevronLeft,
  BiChevronRight,
  BiMagnet,
  BiSupport,
} from "react-icons/bi";
import { NavLink, useNavigate } from "react-router-dom";
import { logoutUser, getProfile } from "../../../../../services/authService"; // مسیر درست authService

// اگر AuthContext ندارید، می‌توانید مستقیماً از localStorage استفاده کنید

export default function IndexMenu({ value = false }) {
  const [userName, setUserName] = useState("کاربر");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const menuItems = [
    { to: ".", label: "داشبورد", icon: <BiHome />, end: true },
    {
      to: "Management",
      label: "مدیریت دوقلوها",
      icon: <BiMagnet />,
      end: false,
    },
    { to: "UserProfile", label: "پروفایل", icon: <BiUser />, end: false },
    { to: "Support", label: "پشتیبانی", icon: <BiSupport />, end: false },
    { to: "/", label: "خانه", icon: <BiHome />, end: false },
  ];

  // دریافت نام کاربر برای نمایش در منو
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getProfile();
        setUserName(res.data.first_name || res.data.username || "کاربر");
      } catch {
        // اگر خطا بود از localStorage یا حالت پیش‌فرض استفاده کن
        setUserName("کاربر");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // هندلر خروج
  const handleLogout = async () => {
    const refresh = localStorage.getItem("refreshToken");
    if (refresh) {
      try {
        await logoutUser(refresh);
      } catch (err) {
        // خطای شبکه یا سرور مهم نیست؛ توکن را پاک می‌کنیم
      }
    }
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    navigate("/LoginRegister");
  };

  return (
    <aside
      className={`fixed right-0 z-20 h-screen border-l
        ${value ? "w-64" : "w-0 "}
           overflow-hidden
    transition-[width] duration-300 ease-out
        bg-white dark:bg-slate-900
        border-slate-200 dark:border-slate-800
        flex flex-col`}
    >
      {/* Logo */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
            D
          </div>
          {value && (
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">
              دوقلوی دیجیتال
            </h2>
          )}
        </div>
      </div>

      {/* User info */}
      {value && (
        <div className="p-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center">
              {loading ? "..." : userName.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-bold dark:text-white text-black">
                {loading ? "در حال بارگذاری..." : userName}
              </p>
              <span className="text-xs text-slate-500">کاربر</span>
            </div>
          </div>
        </div>
      )}

      {/* Menu */}
      <nav className="flex-1 p-3 gap-3 flex flex-col  space-y-1">
        {menuItems.map((item, i) => (
          <NavLink
            key={i}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-md
              ${
                isActive
                  ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-700 dark:text-white"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>

            {value && (
              <>
                <span className="flex-1 text-right">{item.label}</span>
                {item.badge && (
                  <span className="text-xs bg-red-500 text-white px-2 rounded-full">
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t mb-23 border-slate-200 dark:border-slate-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg"
        >
          <BiLogOut className="text-lg" />
          {value && <span className="text-sm">خروج</span>}
        </button>
      </div>
    </aside>
  );
}
