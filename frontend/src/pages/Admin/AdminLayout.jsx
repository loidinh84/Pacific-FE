import { useState, useEffect, useRef } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { Settings, Sun, Moon, LogOut, User, ChevronDown, Globe } from "lucide-react";
import * as Images from "../../assets/Images";
import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";
import { useClickOutside } from "../../hooks/useClickOutside";
import { getStoredUser, clearStoredAuth } from "../../utils/auth";
import { fetchAdminNotifications } from "../../services/adminUserApi";

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toggleTheme, isDark } = useTheme();
  const { language, changeLanguage } = useLanguage();
  const isEn = language === "en";

  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const [notifications, setNotifications] = useState({
    pendingReports: 0,
    pendingUsers: 0,
  });

  useClickOutside(userMenuRef, () => setIsUserMenuOpen(false));

  // Tải và cập nhật số lượng thông báo kiểm duyệt: khi đổi trang, định kỳ và khi có thao tác xử lý
  useEffect(() => {
    let ignore = false;
    const load = async () => {
      try {
        const res = await fetchAdminNotifications();
        if (!ignore && res?.success) {
          setNotifications(res.data);
        }
      } catch (err) {
        console.warn(
          "Không thể tải thông báo quản trị viên:",
          err?.message || err,
        );
      }
    };
    load();
    const interval = setInterval(load, 30000);
    window.addEventListener("pacific_admin_notification_update", load);
    return () => {
      ignore = true;
      clearInterval(interval);
      window.removeEventListener("pacific_admin_notification_update", load);
    };
  }, [location.pathname]);

  const [currentUser, setCurrentUser] = useState(
    () => getStoredUser() || { username: "Admin", email: "admin@pacific.org" },
  );

  useEffect(() => {
    const handler = () => {
      setCurrentUser(
        getStoredUser() || { username: "Admin", email: "admin@pacific.org" },
      );
    };
    window.addEventListener("pacific_auth_change", handler);
    return () => window.removeEventListener("pacific_auth_change", handler);
  }, []);

  const [systemSettings, setSystemSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("pacific_system_settings");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const handleSettingsUpdate = (e) => {
      if (e.detail) setSystemSettings(e.detail);
    };
    window.addEventListener("pacific_settings_update", handleSettingsUpdate);
    return () =>
      window.removeEventListener(
        "pacific_settings_update",
        handleSettingsUpdate,
      );
  }, []);

  const handleLogout = () => {
    clearStoredAuth();
    setIsUserMenuOpen(false);
    navigate("/login");
  };

  const adminTabs = [
    { label: isEn ? "Analytics" : "Thống kê", path: "/admin/stats" },
    { label: isEn ? "Species" : "Sinh vật", path: "/admin/species" },
    { label: isEn ? "Species Groups" : "Nhóm sinh vật", path: "/admin/groups" },
    { label: isEn ? "Relationships" : "Quan hệ sinh thái", path: "/admin/relationships" },
    { label: isEn ? "Locations" : "Địa điểm", path: "/admin/locations" },
    { label: isEn ? "News" : "Tin tức", path: "/admin/news" },
    {
      label: isEn ? "Users" : "Người dùng",
      path: "/admin/users",
      badge: notifications.pendingUsers,
    },
    {
      label: isEn ? "Comments" : "Bình luận",
      path: "/admin/comments",
      badge: notifications.pendingReports,
    },
    {
      label: isEn ? "Feedback" : "Ý kiến đóng góp",
      path: "/admin/feedback",
    },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 font-sans relative ${
        isDark ? "bg-[#1b254b] text-white" : "bg-[#f4f7fb] text-slate-900"
      }`}
    >
      {/* Subtle Ambient Ocean Light */}
      {isDark && (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(14,165,233,0.22)_0%,rgba(6,182,212,0.08)_40%,transparent_70%)] pointer-events-none z-0" />
      )}

      {/* Header chính */}
      <header
        className={`w-full border-b transition-colors duration-300 relative z-10 ${
          isDark
            ? "bg-[#151f42]/90 backdrop-blur-md border-white/10"
            : "bg-white border-slate-200"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          {/* Left: Logo & Site Name */}
          <Link to="/admin" className="flex items-center gap-3 group">
            <img
              src={systemSettings?.general?.logoUrl || Images.Logo}
              alt={systemSettings?.general?.websiteName || "Logo"}
              className="w-8 h-8 object-contain group-hover:scale-105 transition-transform"
            />
            <span
              className={`font-heading text-2xl font-bold tracking-tight transition-colors ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              {systemSettings?.general?.websiteName || "Pacific"}
            </span>
          </Link>

          {/* Right: Language Toggle, Theme Toggle, Settings & User Greeting */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Language Toggle (VI / EN) */}
            <button
              type="button"
              onClick={() => changeLanguage(isEn ? "vi" : "en")}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                isDark
                  ? "bg-white/5 hover:bg-white/10 border-white/10 text-cyan-300"
                  : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
              }`}
              title={isEn ? "Switch to Vietnamese" : "Chuyển sang tiếng Anh"}
            >
              <Globe size={14} />
              <span>{isEn ? "EN" : "VI"}</span>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isDark
                  ? "bg-white/5 hover:bg-white/10 border-white/10 text-amber-300 hover:text-amber-200"
                  : "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700 hover:text-slate-900"
              }`}
              title={
                isEn
                  ? isDark
                    ? "Switch to Light Mode"
                    : "Switch to Dark Mode"
                  : isDark
                  ? "Chuyển sang chế độ Sáng"
                  : "Chuyển sang chế độ Tối"
              }
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* System Settings Navigation Button */}
            <NavLink
              to="/admin/settings"
              className={({ isActive }) =>
                `flex items-center gap-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "text-cyan-400 font-bold"
                    : isDark
                      ? "text-white/80 hover:text-white"
                      : "text-slate-700 hover:text-slate-900"
                }`
              }
            >
              <Settings size={15} />
              <span>{isEn ? "System Settings" : "Thiết lập hệ thống"}</span>
            </NavLink>

            {/* User Greeting: Xin chào / Hello, [Username] */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className={`flex items-center gap-1.5 text-sm transition-colors cursor-pointer ${
                  isDark
                    ? "text-white/90 hover:text-white"
                    : "text-slate-800 hover:text-black"
                }`}
              >
                <span>
                  {isEn ? "Hello, " : "Xin chào, "}
                  <strong className="font-semibold text-cyan-400">
                    {currentUser.username || "Admin"}
                  </strong>
                </span>
                <ChevronDown
                  size={13}
                  className={`text-slate-400 transition-transform duration-200 ${
                    isUserMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                <div
                  className={`absolute right-0 mt-2 w-52 p-2 rounded-2xl border shadow-xl z-50 animate-in fade-in zoom-in-95 duration-150 ${
                    isDark
                      ? "bg-[#132244] border-white/15 text-white shadow-black/50"
                      : "bg-white border-slate-200 text-slate-800 shadow-slate-300"
                  }`}
                >
                  <div className="px-3 py-2 border-b border-white/10 mb-1">
                    <p className="text-xs font-bold leading-tight font-sans not-italic">
                      {currentUser.username || "Admin 1"}
                    </p>
                    <p className="text-[11px] text-slate-400 font-sans not-italic">
                      {currentUser.email || "admin@domain.org"}
                    </p>
                  </div>
                  <Link
                    to="/admin/profile"
                    onClick={() => setIsUserMenuOpen(false)}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-xs rounded-xl text-cyan-300 font-medium transition-colors cursor-pointer mb-0.5 ${
                      isDark ? "hover:bg-cyan-500/10" : "hover:bg-cyan-50"
                    }`}
                  >
                    <User size={13} />
                    <span>{isEn ? "My Profile" : "Hồ sơ của tôi"}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-xs rounded-xl text-rose-400 transition-colors cursor-pointer ${
                      isDark ? "hover:bg-rose-500/10" : "hover:bg-rose-50"
                    }`}
                  >
                    <LogOut size={13} />
                    <span>{isEn ? "Log Out" : "Đăng xuất"}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ── 2. THANH ĐIỀU HƯỚNG ── */}
      <div className="w-full flex items-center justify-center pt-2 px-3">
        <nav
          className={`flex items-center gap-1 px-1 py-1 rounded-full border shadow-md transition-all max-w-full overflow-x-auto scrollbar-none ${
            isDark
              ? "bg-[#283868] border-white/10 text-white"
              : "bg-[#e2e8f5] border-slate-300 text-slate-800"
          }`}
        >
          {adminTabs.map((tab) => (
            <NavLink
              key={tab.path}
              to={tab.path}
              className={({ isActive }) =>
                `relative px-3.5 py-1 rounded-full text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? isDark
                      ? "bg-[#435f9f] text-white font-bold shadow-sm"
                      : "bg-white text-blue-800 font-bold shadow-sm"
                    : isDark
                      ? "text-white/80 hover:text-white hover:bg-white/10"
                      : "text-slate-700 hover:text-slate-950 hover:bg-white/60"
                }`
              }
            >
              <span>{tab.label}</span>
              {tab.badge > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center leading-none">
                  {tab.badge > 99 ? "99+" : tab.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* ── 3. MAIN CONTENT OUTLET ── */}
      <main className="flex-1 w-full max-w-[1600px] mx-auto p-4 md:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
}
