import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useLanguage } from "../../hooks/useLanguage";
import { localizeMessage } from "../../utils/errorTranslator";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

export function SocialLoginButtons() {
  const { language } = useLanguage();

  const handleGoogleSuccess = async (tokenResponse) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/google`, {
        accessToken: tokenResponse.access_token,
      });

      if (res.data?.token) {
        localStorage.setItem("pacific_token", res.data.token);
        localStorage.setItem("pacific_user", JSON.stringify(res.data.user));
        window.dispatchEvent(new Event("pacific_auth_change"));
        window.location.href = "/";
      }
    } catch (err) {
      console.error("Google login error:", err);
      alert(
        localizeMessage(
          err,
          language,
          language === "en"
            ? "Google login failed. Please try again!"
            : "Đăng nhập bằng Google thất bại. Vui lòng thử lại!"
        )
      );
    }
  };

  const loginWithGoogle = useGoogleLogin({
    onSuccess: handleGoogleSuccess,
    onError: (err) => console.error("Google Login Failed:", err),
  });

  const handleGithubLogin = () => {
    const githubClientId = import.meta.env.VITE_GITHUB_CLIENT_ID;
    if (!githubClientId) {
      alert(
        language === "en"
          ? "VITE_GITHUB_CLIENT_ID is not configured in .env!"
          : "Chưa cấu hình VITE_GITHUB_CLIENT_ID trong file .env!"
      );
      return;
    }
    window.location.href = `https://github.com/login/oauth/authorize?client_id=${githubClientId}&scope=user:email`;
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={() => loginWithGoogle()}
        className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl liquid-glass-subtle hover:bg-white text-[#0f172a] text-xs font-medium transition-colors cursor-pointer"
      >
        <FcGoogle size={16} />
        <span>Google</span>
      </button>
      <button
        type="button"
        onClick={handleGithubLogin}
        className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl liquid-glass-subtle hover:bg-white text-[#0f172a] text-xs font-medium transition-colors cursor-pointer"
      >
        <FaGithub size={16} />
        <span>GitHub</span>
      </button>
    </div>
  );
}


