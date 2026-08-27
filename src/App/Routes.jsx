// src/app/routesConfig.jsx
import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoute from "../Components/guards/protextedRoute";
import GuestRoute from "../Components/guards/GuestRoute"; // ایمپورت جدید
const ArticleDetail = lazy(
  () => import("../features/public/pages/ArticleDetailPage"),
);
const NotFound404 = lazy(() => import("../pages/NotFound"));
const LayoutPublic = lazy(() => import("../layouts/public/LayoutPublic"));
const HomePage = lazy(() => import("../features/public/pages/HomePage"));
const AboutPage = lazy(() => import("../features/public/pages/AboutPage"));
const IndexAuth = lazy(() => import("../layouts/Auth/IndexAuth"));
const Contact = lazy(() => import("../features/public/pages/ContactPage"));
const Services = lazy(() => import("../features/public/pages/ServicesPage"));
const Blog = lazy(() => import("../features/public/pages/BlogPage"));
const LayoutUsers = lazy(() => import("../layouts/private/users/LauoutUsers"));
const AdminSetting = lazy(
  () => import("../features/private/pages/admin/AdminSetting"),
);
const Management = lazy(
  () => import("../features/private/pages/users/Management"),
);
const AdminStore = lazy(
  () => import("../features/private/pages/admin/AdminStore"),
);
const ContentManagement = lazy(
  () => import("../features/private/pages/admin/ContentManagement"),
);
const AdminPanel = lazy(
  () => import("../features/private/pages/admin/AdminPanel"),
);
const AnalyticsReports = lazy(
  () => import("../features/private/pages/admin/AnalyticsReports"),
);
const Support = lazy(() => import("../features/private/pages/users/Support"));
const UserProfile = lazy(
  () => import("../features/private/pages/users/UserProfile"),
);
const DashboardUsers = lazy(
  () => import("../features/private/pages/users/Dashboard"),
);
const AdminPanelLayout = lazy(
  () => import("../layouts/private/admin/LayoutAdmin"),
);

const router = createBrowserRouter([
  // 404
  {
    path: "*",
    element: <NotFound404 />,
  },

  // مسیرهای عمومی
  {
    path: "/",
    element: <LayoutPublic />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "contact", element: <Contact /> },
      { path: "services", element: <Services /> },
      { path: "blog", element: <Blog /> },
      {
        path: "article/:id",
        element: <ArticleDetail />,
      },
    ],
  },

  // صفحه ورود (فقط مهمان‌هایی که لاگین نکرده‌اند)
  {
    path: "/LoginRegister",
    element: (
      <GuestRoute>
        <IndexAuth />
      </GuestRoute>
    ),
  },

  // پنل ادمین غیرفعال شده – کاربر را به صفحه ۴۰۴ هدایت می‌کند
  {
    path: "/AdminPanel",
    element: <NotFound404 />, // یا <Navigate to="/" replace />
  },

  // داشبورد کاربر (خصوصی)
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <LayoutUsers />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardUsers /> },
      { path: "Management", element: <Management /> },
      { path: "UserProfile", element: <UserProfile /> },
      { path: "Support", element: <Support /> },
    ],
  },
]);

export default router;
