import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, Loader2, Compass, ChevronLeft, ChevronRight } from "lucide-react";
import { fetchMyFavorites } from "../../services/userService";
import { useLanguage } from "../../hooks/useLanguage";

export default function FavoritesTab() {
  const { language, t } = useLanguage();
  const isEn = language === "en";
  const [favorites, setFavorites] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 12, total: 0, totalPages: 1 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadFavorites = async (page = 1) => {
    setIsLoading(true);
    setError("");
    try {
      const res = await fetchMyFavorites({ page, limit: 12 });
      if (res.success) {
        setFavorites(res.data || []);
        setPagination(res.pagination || { page: 1, limit: 12, total: 0, totalPages: 1 });
      }
    } catch (err) {
      console.error("Lỗi khi tải danh sách yêu thích:", err);
      setError(isEn ? "Failed to load favorite species!" : "Không thể tải danh sách sinh vật yêu thích!");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (active) loadFavorites(1);
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-[#0f172a] font-heading flex items-center gap-2.5">
          <Heart size={22} className="text-rose-700 fill-rose-400/20" />
          <span>
            {t("profile.tabFavorites", "Sinh vật yêu thích")} ({pagination.total})
          </span>
        </h2>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 liquid-glass border border-[#0f172a]/10 rounded-3xl">
          <Loader2 size={32} className="text-pacific-cyan animate-spin mb-3" />
          <p className="text-xs text-[#334155]">
            {isEn ? "Loading favorite collection..." : "Đang tải bộ sưu tập yêu thích..."}
          </p>
        </div>
      ) : error ? (
        <div className="p-6 bg-rose-500/10 border border-rose-500/30 rounded-3xl text-center text-rose-700 text-sm">
          {error}
        </div>
      ) : favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-6 liquid-glass border border-[#0f172a]/10 rounded-2xl text-center">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-700 mb-4">
            <Heart size={28} />
          </div>
          <h3 className="text-base font-bold text-[#0f172a] mb-1">
            {t("profile.emptyFavorites", "Chưa có sinh vật yêu thích")}
          </h3>
          <p className="text-xs text-[#475569] max-w-sm mb-5">
            {t(
              "profile.emptyFavoritesDesc",
              "Bạn chưa lưu sinh vật nào vào danh sách yêu thích. Hãy khám phá bách khoa sinh vật và thả tim những loài bạn ấn tượng nhất!"
            )}
          </p>
          <Link
            to="/search"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium transition-colors shadow-sm"
          >
            <Compass size={16} />
            <span>{t("profile.exploreNow", "Khám phá sinh vật ngay")}</span>
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {favorites.map((item) => (
              <Link
                key={item.creatureId}
                to={`/species/${item.slug || item.creatureId}`}
                className="group liquid-glass hover:bg-white/90 border border-[#0f172a]/10 hover:border-pacific-cyan/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                <div className="relative aspect-4/3 w-full liquid-glass-strong overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80";
                    }}
                  />
                  <div className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-black/40 backdrop-blur-md text-rose-400 border border-[#0f172a]/10">
                    <Heart size={14} className="fill-rose-500" />
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-[#0f172a] group-hover:text-pacific-cyan transition-colors truncate">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-[#475569] italic truncate">
                      {item.scientificName}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[#0f172a]/10 flex items-center justify-between text-[10px] text-[#475569]">
                    <span>{isEn ? `Code: ${item.code}` : `Mã: ${item.code}`}</span>
                    <span className="text-pacific-cyan font-semibold group-hover:underline">
                      {isEn ? "Details →" : "Chi tiết →"}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <button
                onClick={() => loadFavorites(pagination.page - 1)}
                disabled={pagination.page <= 1}
                className="p-2 rounded-xl liquid-glass-subtle hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed text-[#0f172a] transition-all"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-xs font-semibold text-[#334155] px-3">
                {isEn ? "Page" : "Trang"} {pagination.page} / {pagination.totalPages}
              </span>
              <button
                onClick={() => loadFavorites(pagination.page + 1)}
                disabled={pagination.page >= pagination.totalPages}
                className="p-2 rounded-xl liquid-glass-subtle hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed text-[#0f172a] transition-all"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
