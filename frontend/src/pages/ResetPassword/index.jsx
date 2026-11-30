import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { Lock, Eye, EyeOff, Loader2, CheckCircle2, AlertCircle, ArrowLeft } from "lucide-react";
import axios from "axios";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { useLanguage } from "../../hooks/useLanguage";
import { localizeMessage } from "../../utils/errorTranslator";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

/* Background bubbles */
const BUBBLES = [
  { size: "w-2.5 h-2.5", left: "left-[12%]", delay: "0s", duration: "8s" },
  { size: "w-4 h-4", left: "left-[25%]", delay: "2s", duration: "11s" },
  { size: "w-2 h-2", left: "left-[42%]", delay: "4s", duration: "7s" },
  { size: "w-5 h-5", left: "left-[58%]", delay: "1s", duration: "13s" },
  { size: "w-3 h-3", left: "left-[75%]", delay: "3s", duration: "9s" },
  { size: "w-4 h-4", left: "left-[88%]", delay: "5s", duration: "10s" },
];

export default function ResetPassword() {
  const { language, t } = useLanguage();
  const isEn = language === "en";
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      setStatus({
        type: "error",
        message: t("resetPassword.errMismatch", "Mật khẩu xác nhận không khớp!"),
      });
      return;
    }

    if (newPassword.length < 6) {
      setStatus({
        type: "error",
        message: t("resetPassword.errLength", "Mật khẩu phải có ít nhất 6 ký tự!"),
      });
      return;
    }

    setIsLoading(true);
    setStatus(null);

    try {
      const res = await axios.post(`${API_BASE_URL}/auth/reset-password`, {
        token,
        newPassword,
      });

      setStatus({
        type: "success",
        message: localizeMessage(
          res.data?.message,
          language,
          isEn
            ? "Password reset successful! Redirecting to login..."
            : "Đặt lại mật khẩu thành công! Đang chuyển hướng..."
        ),
      });

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      console.error("Reset password error:", err);
      const errorMsg = localizeMessage(
        err,
        language,
        t(
          "resetPassword.errMissingToken",
          isEn
            ? "Password reset link is invalid or has expired!"
            : "Link đặt lại mật khẩu đã hết hạn hoặc không hợp lệ!"
        )
      );
      setStatus({
        type: "error",
        message: errorMsg,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between relative overflow-hidden">
      {/* Background Sunbeams & Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(14,165,233,0.25)_0%,rgba(6,182,212,0.1)_35%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-96 h-96 rounded-full bg-pacific-blue-bright/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 rounded-full bg-pacific-teal/10 blur-[120px] pointer-events-none" />

      {/* Floating Bubbles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {BUBBLES.map((b, i) => (
          <div
            key={i}
            className={`absolute bottom-[-20px] rounded-full bg-pacific-blue-light/20 border border-pacific-blue-bright/30 animate-bubble ${b.size} ${b.left}`}
            style={{
              animationDelay: b.delay,
              animationDuration: b.duration,
            }}
          />
        ))}
      </div>

      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-28 relative z-10">
        <div className="w-full max-w-md liquid-glass-strong backdrop-blur-2xl border border-[#0f172a]/10 rounded-2xl shadow-2xl p-6 sm:p-8 relative text-[#0f172a] animate-in fade-in zoom-in-95 duration-300">
          
          {/* Header Text */}
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0f172a] text-center mb-1">
            {t("resetPassword.title", "Cập nhật mật khẩu mới")}
          </h1>
          <p className="text-xs sm:text-sm text-[#334155] text-center mb-8">
            {t("resetPassword.subtitle", "Hãy tạo 1 mật khẩu mạnh mẽ!")}
          </p>

          {/* Status Alert */}
          {status && (
            <div
              className={`p-3.5 mb-6 rounded-xl text-xs sm:text-sm flex items-center gap-2.5 ${
                status.type === "success"
                  ? "bg-emerald-600/10 border border-emerald-500/40 text-emerald-700"
                  : "bg-rose-600/10 border border-rose-500/40 text-rose-700"
              }`}
            >
              {status.type === "success" ? (
                <CheckCircle2 size={18} className="shrink-0 text-emerald-700" />
              ) : (
                <AlertCircle size={18} className="shrink-0 text-rose-700" />
              )}
              <span>{status.message}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            
            {/* Input 1: Mật khẩu mới */}
            <div className="relative">
              <label className="block text-xs font-semibold text-[#0f172a] mb-2">
                {t("resetPassword.newPassword", "Mật khẩu mới")}
              </label>
              <div className="relative flex items-center">
                <Lock
                  size={18}
                  className="absolute left-4 z-10 text-[#475569] pointer-events-none"
                />
                <input
                  type={showNewPassword ? "text" : "password"}
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-11 py-3 liquid-glass-subtle border border-[#0f172a]/10 rounded-xl text-[#0f172a] placeholder:text-[#475569] focus:outline-none focus:border-pacific-blue-bright focus:ring-1 focus:ring-pacific-blue-bright transition-all text-sm font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-4 text-[#475569] hover:text-[#0f172a] transition-colors cursor-pointer"
                >
                  {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Input 2: Xác nhận mật khẩu mới */}
            <div className="relative">
              <label className="block text-xs font-semibold text-[#0f172a] mb-2">
                {t("resetPassword.confirmPassword", "Xác nhận mật khẩu mới")}
              </label>
              <div className="relative flex items-center">
                <Lock
                  size={18}
                  className="absolute left-4 z-10 text-[#475569] pointer-events-none"
                />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-11 py-3 liquid-glass-subtle border border-[#0f172a]/10 rounded-xl text-[#0f172a] placeholder:text-[#475569] focus:outline-none focus:border-pacific-blue-bright focus:ring-1 focus:ring-pacific-blue-bright transition-all text-sm font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 text-[#475569] hover:text-[#0f172a] transition-colors cursor-pointer"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 mt-2 rounded-lg font-medium text-white bg-sky-600 hover:bg-sky-500 active:translate-y-0.5 transition-colors text-sm cursor-pointer shadow-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>{isEn ? "Updating password..." : "Đang xử lý..."}</span>
                </>
              ) : (
                <span>{t("resetPassword.btnSubmit", "Xác nhận đổi mật khẩu")}</span>
              )}
            </button>
          </form>

          {/* Back to Login link */}
          <div className="text-center mt-6 pt-4 border-t border-[#0f172a]/10 text-xs text-[#334155]">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-pacific-blue-light font-bold hover:underline transition-colors"
            >
              <ArrowLeft size={14} />
              <span>{t("resetPassword.backToLogin", "Quay lại đăng nhập")}</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
