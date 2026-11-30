import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, User, Heart, Compass, Loader2, Sparkles, Calendar } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import GeneralTab from "./GeneralTab";
import FavoritesTab from "./FavoritesTab";
import ExploredTab from "./ExploredTab";
import EditProfileModal from "./EditProfileModal";
import { fetchMyProfile, fetchMyStats } from "../../services/userService";
import { useLanguage } from "../../hooks/useLanguage";

export default function ProfileLayout() {
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const isEn = language === "en";
  const [activeTab, setActiveTab] = useState("general"); // 'general' | 'favorites' | 'explored'
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const loadUserData = async () => {
    setIsLoading(true);
    try {
      const [profileRes, statsRes] = await Promise.all([
        fetchMyProfile(),
        fetchMyStats().catch(() => ({ stats: null })),
      ]);

      if (profileRes.success) {
        setUser(profileRes.user);
      }
      if (statsRes && statsRes.success) {
        setStats(statsRes.stats);
      }
    } catch (err) {
      console.error("Lỗi khi tải hồ sơ:", err);
      // If 401, redirect to login
      if (err.response?.status === 401) {
        navigate("/login");
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (active) loadUserData();
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleProfileUpdated = (updatedUser) => {
    setUser((prev) => ({ ...prev, ...updatedUser }));
  };

  const navItems = [
    { id: "general", label: t("profile.tabGeneral", "Thông tin chung"), icon: User },
    { id: "favorites", label: t("profile.tabFavorites", "Sinh vật yêu thích"), icon: Heart },
    { id: "explored", label: t("profile.tabExplored", "Vùng biển đã khám phá"), icon: Compass },
  ];

  return (
    <div className="min-h-screen text-[#0f172a] flex flex-col font-sans selection:bg-pacific-cyan selection:text-black relative overflow-hidden">
      {/* Background Ambient Sunbeams & Ocean Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(14,165,233,0.25)_0%,rgba(6,182,212,0.1)_40%,transparent_75%)] pointer-events-none" />
      <div className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-pacific-blue-bright/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-96 h-96 rounded-full bg-sky-600/10 blur-[150px] pointer-events-none" />

      {/* Top Main Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <div className="flex-1 pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <Loader2 size={40} className="text-pacific-cyan animate-spin mb-4" />
            <p className="text-sm font-medium text-[#334155]">
              {isEn ? "Loading profile information..." : "Đang tải thông tin hồ sơ của bạn..."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sidebar bên trái */}
            <aside className="lg:col-span-3 space-y-6">
              {/* Back button */}
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#334155] hover:text-[#0f172a] transition-colors cursor-pointer group"
              >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                <span>{t("profile.pageTitle", "Hồ sơ cá nhân")}</span>
              </Link>

              {/* Sidebar Menu Container */}
              <div className="liquid-glass backdrop-blur-md border border-[#0f172a]/10 rounded-2xl p-4 sm:p-5 space-y-4 sm:space-y-5">
                <div>
                  <h3 className="hidden lg:block text-[11px] font-bold text-[#475569] mb-3 px-3">
                    {isEn ? "Settings" : "Cài đặt"}
                  </h3>
                  <nav className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0 scrollbar-none">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setActiveTab(item.id)}
                          className={`lg:w-full flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 whitespace-nowrap ${
                            isActive
                              ? "bg-[#0284c7] text-white shadow-sm"
                              : "text-[#334155] hover:text-[#0f172a] hover:bg-white/75"
                          }`}
                        >
                          <Icon size={15} className={isActive ? "text-white" : "text-[#0284c7]"} />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Mini Stats Card */}
                {stats && (
                  <div className="pt-4 border-t border-[#0f172a]/10">
                    <h4 className="text-[11px] font-bold text-[#475569] mb-3 px-1 flex items-center gap-1.5">
                      <Sparkles size={13} className="text-amber-700" />
                      <span>{isEn ? "Your Achievements" : "Thành tích của bạn"}</span>
                    </h4>
                    <div className="grid grid-cols-2 gap-2 text-center">
                      <div className="p-2.5 liquid-glass-subtle rounded-xl border border-[#0f172a]/10">
                        <span className="block text-base font-bold text-rose-700 font-heading">
                          {stats.totalFavorites || 0}
                        </span>
                        <span className="text-[10px] text-[#475569] font-medium">
                          {t("profile.statFavorites", "Yêu thích")}
                        </span>
                      </div>
                      <div className="p-2.5 liquid-glass-subtle rounded-xl border border-[#0f172a]/10">
                        <span className="block text-base font-bold text-pacific-cyan font-heading">
                          {stats.totalLocationsExplored || 0}
                        </span>
                        <span className="text-[10px] text-[#475569] font-medium">
                          {t("profile.statExplored", "Khám phá")}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2.5 p-2 liquid-glass-subtle rounded-xl border border-[#0f172a]/10 flex items-center justify-between text-[11px] px-3">
                      <span className="text-[#475569] flex items-center gap-1.5">
                        <Calendar size={13} className="text-sky-700" />
                        {isEn ? "Joined:" : "Gắn bó:"}
                      </span>
                      <span className="font-bold text-[#0f172a]">
                        {stats.memberDays || 1} {isEn ? "days" : "ngày"}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </aside>

            {/* RIGHT MAIN CONTENT AREA */}
            <main className="lg:col-span-9">
              {/* Header Title */}
              <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl sm:text-3xl font-bold text-[#0f172a] font-heading tracking-tight">
                  {activeTab === "general" && t("profile.tabGeneral", "Thông tin chung")}
                  {activeTab === "favorites" && t("profile.tabFavorites", "Sinh vật yêu thích")}
                  {activeTab === "explored" && t("profile.tabExplored", "Địa điểm đã khám phá")}
                </h1>
              </div>

              {/* Tab Contents */}
              {activeTab === "general" && (
                <GeneralTab
                  user={user}
                  onOpenEditModal={() => setIsEditModalOpen(true)}
                  onProfileUpdated={handleProfileUpdated}
                />
              )}

              {activeTab === "favorites" && <FavoritesTab />}

              {activeTab === "explored" && <ExploredTab />}
            </main>
          </div>
        )}
      </div>

      {/* Edit Profile Modal Popup */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        user={user}
        onProfileUpdated={handleProfileUpdated}
      />
    </div>
  );
}
