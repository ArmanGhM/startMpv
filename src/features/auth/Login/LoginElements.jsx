import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import InputLoginRegisterEmailUi from "../components/InputLoginRegisterUi";
import LabelAllLoginRegisterUi from "../components/LableAllLoginRegisterUi";
import { loginUser } from "../../../services/authService";

export default function LoginElements() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const translateError = (data) => {
    if (typeof data === "object" && data !== null) {
      const messages = [];
      for (const field in data) {
        const fieldErrors = data[field];
        if (Array.isArray(fieldErrors)) {
          fieldErrors.forEach((msg) => {
            if (msg === "This field may not be blank.")
              messages.push(t("auth.error_required"));
            else if (msg.includes("credentials"))
              messages.push(t("auth.error_invalid"));
            else messages.push(msg);
          });
        } else if (typeof fieldErrors === "string") {
          messages.push(fieldErrors);
        }
      }
      return messages.join(" / ");
    }
    return data?.detail || t("auth.error_invalid");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await loginUser(email, password);
      const { access, refresh } = response.data;
      localStorage.setItem("accessToken", access);
      localStorage.setItem("refreshToken", refresh);
      navigate("/dashboard");
    } catch (err) {
      if (err.response) {
        setError(translateError(err.response.data));
      } else if (err.request) {
        setError(t("auth.error_network"));
      } else {
        setError(t("common.error"));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-5">
      <div className="relative">
        <LabelAllLoginRegisterUi htmlFor="email" text={t("auth.email_label")} />
        <InputLoginRegisterEmailUi
          InputPlaceholder={t("auth.email_placeholder")}
          InputValue={email}
          InputId="email"
          InputName="email"
          TypeInput="text"
          InputOnChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="relative">
        <LabelAllLoginRegisterUi
          htmlFor="password"
          text={t("auth.password_label")}
        />
        <InputLoginRegisterEmailUi
          InputPlaceholder={t("auth.password_placeholder")}
          InputValue={password}
          InputId="password"
          InputName="password"
          TypeInput="password"
          InputOnChange={(e) => setPassword(e.target.value)}
        />
      </div>

      {error && (
        <p className="text-red-500 text-sm text-center bg-red-50 dark:bg-red-500/10 py-2 rounded-lg animate-[fadeIn_0.3s_ease-out]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className={`w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg shadow-blue-500/25 dark:shadow-cyan-500/25 transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
          loading ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        {loading ? t("auth.logging_in") : t("auth.login_button")}
      </button>

      <p className="text-sm text-center text-slate-500 dark:text-slate-400">
        {t("auth.no_account")}
        <span className="text-blue-600 dark:text-cyan-400 cursor-pointer mx-1 font-medium hover:underline">
          {t("auth.register_link")}
        </span>
      </p>
    </form>
  );
}
