import { useState } from "react";
import { useTranslation } from "react-i18next";
import InputLoginRegisterEmailUi from "../components/InputLoginRegisterUi";
import LabelAllLoginRegisterUi from "../components/LableAllLoginRegisterUi";

export default function RegistrationElements() {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // منطق ثبت‌نام (در صورت نیاز)
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
      <div className="relative w-full">
        <LabelAllLoginRegisterUi htmlFor="name" text={t("auth.name_label")} />
        <InputLoginRegisterEmailUi
          InputId="name"
          InputName="name"
          InputValue={form.name}
          InputOnChange={handleChange}
          InputPlaceholder={t("auth.name_placeholder")}
        />
      </div>

      <div className="relative w-full">
        <LabelAllLoginRegisterUi htmlFor="email" text={t("auth.email_label")} />
        <InputLoginRegisterEmailUi
          InputId="email"
          InputName="email"
          InputValue={form.email}
          InputOnChange={handleChange}
          InputPlaceholder={t("auth.email_placeholder")}
          TypeInput="email"
        />
      </div>

      <div className="relative w-full">
        <LabelAllLoginRegisterUi
          htmlFor="password"
          text={t("auth.password_label")}
        />
        <InputLoginRegisterEmailUi
          InputId="password"
          InputName="password"
          InputValue={form.password}
          InputOnChange={handleChange}
          InputPlaceholder={t("auth.password_placeholder")}
          TypeInput="password"
        />
      </div>

      <div className="relative w-full">
        <LabelAllLoginRegisterUi
          htmlFor="confirmPassword"
          text={t("auth.confirm_password_label")}
        />
        <InputLoginRegisterEmailUi
          InputId="confirmPassword"
          InputName="confirmPassword"
          InputValue={form.confirmPassword}
          InputOnChange={handleChange}
          InputPlaceholder={t("auth.confirm_password_placeholder")}
          TypeInput="password"
        />
      </div>

      <button
        type="submit"
        className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg shadow-blue-500/25 dark:shadow-cyan-500/25 transition-all duration-300 hover:scale-[1.02] active:scale-95"
      >
        {t("auth.register_button")}
      </button>

      <p className="text-sm text-center text-slate-500 dark:text-slate-400">
        {t("auth.have_account")}
        <span className="text-blue-600 dark:text-cyan-400 cursor-pointer mx-1 font-medium hover:underline">
          {t("auth.login_link")}
        </span>
      </p>
    </form>
  );
}
