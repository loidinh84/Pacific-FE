import { useState, useEffect, useRef } from "react";

import { Link, useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import axios from "axios";
import { useLanguage } from "../../hooks/useLanguage";
import { localizeMessage } from "../../utils/errorTranslator";
import { FloatingInput } from "../../components/ui/FloatingInput";
import { SocialLoginButtons } from "../../components/ui/SocialLoginButtons";
import { ForgotPasswordModal } from "../../components/auth/ForgotPasswordModal";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

export function LoginForm() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState(() => location.state?.email || "");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);

  const hasProcessedCodeRef = useRef(false);

  // Xử lý xác thực email (verifyToken) hoặc GitHub OAuth (?code=...)
  useEffect(() => {
    const verifyToken = searchParams.get("verifyToken");
    if (verifyToken && !hasProcessedCodeRef.current) {
      hasProcessedCodeRef.current = true;
      window.history.replaceState({}, document.title, window.location.pathname);
      axios
        .post(`${API_BASE_URL}/auth/verify-email`, { token: verifyToken })
        .then((res) => {
          setSuccessMessage(
            localizeMessage(
              res.data?.message,
              language,
              language === "en" ? "Email verified successfully!" : "Xác thực email thành công!"
            )
          );
        })
        .catch((err) => {
          setErrorMessage(
            localizeMessage(
              err,
              language,
              language === "en"
                ? "Email verification link is invalid or expired."
                : "Liên kết xác thực email không hợp lệ hoặc đã hết hạn."
            )
          );
        });
      return;
    }

    const code = searchParams.get("code");
    if (code && !hasProcessedCodeRef.current) {
      hasProcessedCodeRef.current = true;

      // Xóa ?code=... trên URL bar để tránh gửi lại mã đã sử dụng
      window.history.replaceState({}, document.title, window.location.pathname);

      setIsLoading(true);
      setErrorMessage("");
      setSuccessMessage(t("auth.githubAuthLoading", "Đang xác thực tài khoản GitHub..."));

      axios
        .post(`${API_BASE_URL}/auth/github`, { code })
        .then((res) => {
          if (res.data?.token) {
            localStorage.setItem("pacific_token", res.data.token);
            localStorage.setItem("pacific_user", JSON.stringify(res.data.user));
            window.dispatchEvent(new Event("pacific_auth_change"));
          }
          setSuccessMessage(
            localizeMessage(
              res.data?.message,
              language,
              t("auth.githubLoginSuccess", "Đăng nhập GitHub thành công!")
            )
          );
          setTimeout(() => {
            const userRole = res.data?.user?.role;
            if (userRole === "admin" || userRole === "super_admin") {
              navigate("/admin/species", { replace: true });
            } else {
              navigate("/", { replace: true });
            }
          }, 800);
        })
        .catch((err) => {
          console.error("GitHub auth error:", err);
          const msg = localizeMessage(
            err,
            language,
            t("auth.githubLoginFailed", "Đăng nhập bằng GitHub thất bại!")
          );
          setErrorMessage(msg);
        })
        .finally(() => setIsLoading(false));
    }
  }, [searchParams, navigate, t, language]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    try {
      const res = await axios.post(`${API_BASE_URL}/auth/login`, { email, password });
      
      // Save token and user info
      if (res.data?.token) {
        localStorage.setItem("pacific_token", res.data.token);
        localStorage.setItem("pacific_user", JSON.stringify(res.data.user));
        window.dispatchEvent(new Event("pacific_auth_change"));
      }

      setSuccessMessage(
        localizeMessage(
          res.data?.message,
          language,
          language === "en" ? "Login successful!" : "Đăng nhập thành công!"
        )
      );

      setTimeout(() => {
        const userRole = res.data?.user?.role;
        if (userRole === "admin" || userRole === "super_admin") {
          navigate("/admin/species", { replace: true });
        } else {
          navigate("/", { replace: true });
        }
      }, 600);

    } catch (err) {
      console.error("Login error:", err);
      const msg = localizeMessage(
        err,
        language,
        t("auth.loginFailed", "Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin!")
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
          {t("auth.loginTitle")}
        </h1>
        <p className="text-xs md:text-sm text-pacific-blue-pale font-medium">
          {t("auth.loginSubtitle")}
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

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <FloatingInput
          id="login-email"
          type="text"
          label={t("auth.emailOrUsername", "Email hoặc Tên đăng nhập")}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          icon={Mail}
        />

        <FloatingInput
          id="login-password"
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

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-[#0f172a] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-[#0f172a]/10 liquid-glass-subtle text-pacific-blue-bright focus:ring-0 focus:ring-offset-0 cursor-pointer accent-pacific-blue-bright"
            />
            <span>{t("auth.rememberMe")}</span>
          </label>
          <button
            type="button"
            onClick={() => setIsForgotPasswordOpen(true)}
            className="text-pacific-blue-light hover:underline font-medium transition-colors cursor-pointer"
          >
            {t("auth.forgotPassword")}
          </button>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 rounded-lg font-medium text-white bg-sky-600 hover:bg-sky-500 active:translate-y-0.5 transition-colors cursor-pointer text-sm mt-1 flex items-center justify-center gap-2 disabled:opacity-60 shadow-sm"
        >
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              <span>{t("auth.loggingIn", "Đang đăng nhập...")}</span>
            </>
          ) : (
            t("auth.btnLogin")
          )}
        </button>

        <div className="relative flex items-center justify-center my-0.5">
          <div className="w-full border-t border-[#0f172a]/10" />
          <span className="absolute px-3 bg-white/95 rounded-full text-[11px] font-medium text-[#475569]">
            {t("auth.orLoginWith")}
          </span>
        </div>

        <SocialLoginButtons />
      </form>

      <div className="text-center mt-6 pt-4 border-t border-[#0f172a]/10 text-xs text-[#334155]">
        {t("auth.noAccount")}{" "}
        <Link
          to="/register"
          className="text-pacific-blue-light font-bold hover:underline transition-colors ml-1"
        >
          {t("auth.registerNow")}
        </Link>
      </div>

      {/* Forgot Password Modal Popup */}
      <ForgotPasswordModal
        isOpen={isForgotPasswordOpen}
        onClose={() => setIsForgotPasswordOpen(false)}
      />
    </div>
  );
}


