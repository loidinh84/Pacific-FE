import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, Eye, EyeOff, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import axios from "axios";
import { useLanguage } from "../../hooks/useLanguage";
import { localizeMessage } from "../../utils/errorTranslator";
import { FloatingInput } from "../../components/ui/FloatingInput";
import { SocialLoginButtons } from "../../components/ui/SocialLoginButtons";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

export function RegisterForm() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (password !== confirmPassword) {
      setErrorMessage(t("auth.passwordMismatch", "Mật khẩu xác nhận không trùng khớp!"));
      return;
    }

    if (password.length < 6) {
      setErrorMessage(t("auth.passwordMinLength", "Mật khẩu phải có ít nhất 6 ký tự!"));
      return;
    }

    setIsLoading(true);

    try {
      const res = await axios.post(`${API_BASE_URL}/auth/register`, {
        fullName,
        email,
        password,
      });

      setSuccessMessage(
        localizeMessage(
          res.data?.message,
          language,
          language === "en"
            ? "Account registered successfully! Redirecting to login..."
            : "Đăng ký tài khoản thành công! Đang chuyển sang trang Đăng nhập..."
        )
      );

      setTimeout(() => {
        navigate("/login", { state: { email } });
      }, 800);
    } catch (err) {
      console.error("Register error:", err);
      const msg = localizeMessage(
        err,
        language,
        t("auth.registerFailed", "Đăng ký thất bại. Vui lòng kiểm tra lại thông tin!")
      );
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="order-1 md:order-2 md:col-span-7 p-5 sm:p-8 md:p-10 flex flex-col justify-center relative">
      <div className="text-center mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0f172a] font-heading tracking-tight mb-2">
          {t("auth.registerTitle")}
        </h1>
        <p className="text-xs md:text-sm text-pacific-blue-pale font-medium">
          {t("auth.registerSubtitle")}
        </p>
      </div>

      {errorMessage && (
        <div className="p-3.5 mb-5 rounded-xl text-xs sm:text-sm bg-rose-600/10 border border-rose-500/40 text-rose-700 flex items-center gap-2.5">
          <AlertCircle size={18} className="shrink-0 text-rose-700" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="p-3.5 mb-5 rounded-xl text-xs sm:text-sm bg-emerald-600/10 border border-emerald-500/40 text-emerald-700 flex items-center gap-2.5">
          <CheckCircle2 size={18} className="shrink-0 text-emerald-700" />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FloatingInput
          id="register-fullname"
          type="text"
          label={t("auth.fullName")}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          icon={User}
        />

        <FloatingInput
          id="register-email"
          type="email"
          label={t("auth.email")}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          icon={Mail}
        />

        <FloatingInput
          id="register-password"
          type={showPassword ? "text" : "password"}
          label={t("auth.password")}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          icon={Lock}
          endElement={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 text-[#475569] hover:text-[#0f172a] transition-colors cursor-pointer z-10"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
        />

        <FloatingInput
          id="register-confirmpassword"
          type={showConfirmPassword ? "text" : "password"}
          label={t("auth.confirmPassword")}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          icon={Lock}
          endElement={
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 text-[#475569] hover:text-[#0f172a] transition-colors cursor-pointer z-10"
            >
              {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
        />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 rounded-lg font-medium text-white bg-sky-600 hover:bg-sky-500 active:translate-y-0.5 transition-colors cursor-pointer text-sm mt-1 flex items-center justify-center gap-2 disabled:opacity-60 shadow-sm"
        >
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              <span>{t("auth.registering", "Đang đăng ký...")}</span>
            </>
          ) : (
            t("auth.btnRegister")
          )}
        </button>

        <div className="relative flex items-center justify-center my-0.5">
          <div className="w-full border-t border-[#0f172a]/10" />
          <span className="absolute px-3 bg-white/95 rounded-full text-[11px] font-medium text-[#475569]">
            {t("auth.orWith")}
          </span>
        </div>

        <SocialLoginButtons />
      </form>

      <div className="text-center mt-6 pt-4 border-t border-[#0f172a]/10 text-xs text-[#334155]">
        {t("auth.hasAccount")}{" "}
        <Link
          to="/login"
          className="text-pacific-blue-light font-bold hover:underline transition-colors ml-1"
        >
          {t("auth.loginNow")}
        </Link>
      </div>
    </div>
  );
}

