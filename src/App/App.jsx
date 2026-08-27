import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import Routes from "./Routes";
import { RouterProvider } from "react-router-dom";
import { ThemeDark } from "../context/public/themeDark";

function AppContent() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.dir = i18n.language === "fa" ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <ThemeDark>
      <RouterProvider router={Routes} />
    </ThemeDark>
  );
}

export default function App() {
  return <AppContent />;
}
