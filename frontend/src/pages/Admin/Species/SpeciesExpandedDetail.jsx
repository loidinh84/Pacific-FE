import { useEffect, useState } from "react";
import {
  Edit,
  Eye,
  EyeOff,
  Trash2,
  ExternalLink,
  Activity,
  Calendar,
  BarChart3,
  Database,
  TrendingUp,
} from "lucide-react";
import { useTheme } from "../../../hooks/useTheme";
import { useLanguage } from "../../../hooks/useLanguage";
import { FishHidden } from "../../../assets/Images";
import { fetchAdminSpeciesViews } from "../../../services/adminStatsApi";

export default function SpeciesExpandedDetail({
  selectedSpecies,
  activeDetailTab,
  setActiveDetailTab,
  handleOpenEditModal,
  handleToggleVisibility,
  handleDelete,
}) {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const isEn = language === "en";
  const [dailyViews, setDailyViews] = useState([]);
  const [loadingViews, setLoadingViews] = useState(false);

  useEffect(() => {
    if (!selectedSpecies?.id || activeDetailTab !== "stats") return;

    let isMounted = true;
    const loadViews = async () => {
      setLoadingViews(true);
      try {
        const res = await fetchAdminSpeciesViews(selectedSpecies.id, 7);
        if (!isMounted) return;
        if (res?.success && Array.isArray(res.data)) {
          setDailyViews(res.data);
        } else {
          setDailyViews([]);
        }
      } catch {
        if (isMounted) setDailyViews([]);
      } finally {
        if (isMounted) setLoadingViews(false);
      }
    };
    Promise.resolve().then(loadViews);

    return () => {
      isMounted = false;
    };
  }, [selectedSpecies?.id, activeDetailTab]);

  if (!selectedSpecies) return null;

  const totalViews = Number(selectedSpecies.views) || 0;
  const chartData = dailyViews.length > 0
    ? dailyViews
    : Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        return {
          label: `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`,
          count: 0,
        };
      });
  const maxDayView = Math.max(1, ...chartData.map((d) => Number(d.count) || 0));

  return (
    <tr>
      <td
        colSpan={10}
        className={`p-0 border-b-2 border-sky-500/30 ${
          isDark ? "bg-[#16254e]/95" : "bg-slate-100/90"
        }`}
      >
        <div className="p-5 space-y-4 animate-in fade-in duration-200">
          {/* Detail Sub-Tabs */}
          <div
            className={`flex border-b gap-4 text-sm font-bold ${
              isDark ? "border-white/10" : "border-slate-200"
            }`}
          >
            <button
              onClick={() => setActiveDetailTab("info")}
              className={`pb-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                activeDetailTab === "info"
                  ? "text-sky-300 border-b-2 border-sky-400"
                  : isDark
                  ? "text-white/50 hover:text-white"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <span>{isEn ? "Species Info" : "Thông tin sinh vật"}</span>
            </button>
            <button
              onClick={() => setActiveDetailTab("stats")}
              className={`pb-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                activeDetailTab === "stats"
                  ? "text-sky-300 border-b-2 border-sky-400"
                  : isDark
                  ? "text-white/50 hover:text-white"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <Activity size={14} />
              <span>{isEn ? "Activity Stats" : "Thống kê hoạt động"}</span>
            </button>
          </div>

          {activeDetailTab === "info" ? (
            /* EXPANDED PANEL CONTENT */
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Left: Main Image + Thumbnails */}
              <div className="md:col-span-4 space-y-2.5">
                <div
                  className={`w-full h-44 rounded-2xl overflow-hidden border ${
                    isDark ? "border-white/15 bg-black/40" : "border-slate-200 bg-slate-200"
                  }`}
                >
                  <img
                    src={selectedSpecies?.images?.[0] || FishHidden}
                    alt={selectedSpecies?.name || (isEn ? "Species" : "Sinh vật")}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = FishHidden;
                    }}
                  />
                </div>

                {/* Gallery Thumbnails */}
                {selectedSpecies?.images && selectedSpecies.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-1.5">
                    {selectedSpecies.images.map((img, idx) => (
                      <div
                        key={idx}
                        className={`h-12 rounded-lg overflow-hidden border ${
                          isDark ? "border-white/20 bg-black/40" : "border-slate-200 bg-slate-200"
                        }`}
                      >
                        <img
                          src={img || FishHidden}
                          alt={`Thumb ${idx + 1}`}
                          className="w-full h-full object-cover hover:scale-110 transition-transform"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = FishHidden;
                          }}
                        />
                      </div>
                    ))}
                  </div>
                )}
                <p className={`text-xs font-medium ${isDark ? "text-white/50" : "text-slate-500"}`}>
                  {isEn ? "Data source:" : "Nguồn dữ liệu:"}{" "}
                  <strong className={isDark ? "text-white/80" : "text-slate-800"}>
                    {selectedSpecies.source ||
                      (isEn ? "Internal database" : "Cơ sở dữ liệu nội bộ")}
                  </strong>
                </p>
              </div>

              {/* Middle: Biological Attributes List */}
              <div
                className={`md:col-span-4 space-y-1.5 text-sm ${
                  isDark ? "text-white/80" : "text-slate-700"
                }`}
              >
                <p>
                  {isEn ? "Species name:" : "Tên sinh vật:"}{" "}
                  <strong className={isDark ? "text-white" : "text-slate-900"}>
                    {selectedSpecies.name}
                  </strong>
                </p>
                <p>
                  {isEn ? "Scientific name:" : "Tên khoa học:"}{" "}
                  <em className={`font-bold italic ${isDark ? "text-cyan-200" : "text-slate-900"}`}>
                    {selectedSpecies.scientificName}
                  </em>
                </p>
                <p>
                  {isEn ? "Classification:" : "Phân loại:"} {selectedSpecies.classification}
                </p>
                <p>
                  {isEn ? "Size:" : "Kích thước:"} {selectedSpecies.size}
                </p>
                <p>
                  {isEn ? "Depth range:" : "Độ sâu sống:"} {selectedSpecies.depth}
                </p>
                <p>
                  {isEn ? "Water temperature:" : "Nhiệt độ nước:"} {selectedSpecies.waterTemp}
                </p>
                <p>
                  {isEn ? "Geographic region:" : "Vùng địa lý:"} {selectedSpecies.geoZone}
                </p>
                <p>
                  {isEn ? "Diet & behavior:" : "Chế độ ăn & tập tính:"}{" "}
                  {selectedSpecies.diet || (isEn ? "Not updated" : "Chưa cập nhật")}
                </p>
                <p>
                  {isEn ? "Lifespan:" : "Tuổi thọ:"} {selectedSpecies.lifespan}
                </p>
              </div>

              {/* Right: Metadata + Action Buttons */}
              <div className="md:col-span-4 space-y-3">
                <div className={`text-sm space-y-1 ${isDark ? "text-white/80" : "text-slate-700"}`}>
                  <p>
                    {isEn ? "Conservation:" : "Bảo tồn:"}{" "}
                    <span className="text-rose-500 font-bold">
                      {selectedSpecies.conservation}
                    </span>
                  </p>
                  <p>
                    {isEn ? "Species group:" : "Nhóm sinh vật:"} {selectedSpecies.groupName}
                  </p>
                  <p>
                    {isEn ? "Status:" : "Trạng thái:"} {selectedSpecies.status}
                  </p>
                  <p>
                    {isEn ? "Date added:" : "Ngày thêm:"} {selectedSpecies.dateAdded}
                  </p>
                </div>

                {/* Description Box */}
                <div
                  className={`p-3 rounded-xl border text-xs leading-relaxed max-h-24 overflow-y-auto ${
                    isDark
                      ? "bg-white/5 border-white/10 text-white/70"
                      : "bg-white border-slate-200 text-slate-700 shadow-xs"
                  }`}
                >
                  {selectedSpecies.description ||
                    (isEn ? "No detailed description yet." : "Chưa có mô tả chi tiết.")}
                </div>

                {/* Action Buttons Row */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    onClick={(e) => handleOpenEditModal(selectedSpecies, e)}
                    className="flex-1 min-w-[100px] py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md active:scale-95"
                  >
                    <Edit size={14} />
                    <span>{isEn ? "Edit" : "Chỉnh sửa"}</span>
                  </button>

                  <button
                    onClick={(e) => handleToggleVisibility(selectedSpecies.id, e)}
                    className={`py-2 px-3 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 ${
                      isDark
                        ? "bg-slate-700 hover:bg-slate-600 text-white"
                        : "bg-slate-200 hover:bg-slate-300 text-slate-800"
                    }`}
                  >
                    {selectedSpecies.is_visible ? (
                      <>
                        <EyeOff size={14} />
                        <span>{isEn ? "Hide" : "Ẩn"}</span>
                      </>
                    ) : (
                      <>
                        <Eye size={14} />
                        <span>{isEn ? "Show" : "Hiện"}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`/species/${selectedSpecies.gbifId || selectedSpecies.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`py-2 px-3 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 ${
                      isDark
                        ? "bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-500/40"
                        : "bg-cyan-50 text-cyan-700 hover:bg-cyan-100 border border-cyan-200"
                    }`}
                    title={
                      isEn
                        ? "Open public page for this species"
                        : "Mở xem trang công khai của sinh vật này"
                    }
                  >
                    <ExternalLink size={14} />
                    <span>{isEn ? "View page" : "Xem trang"}</span>
                  </a>

                  <button
                    onClick={(e) => handleDelete(selectedSpecies.id, e)}
                    className="py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 active:scale-95"
                  >
                    <Trash2 size={14} />
                    <span>{isEn ? "Delete" : "Xóa"}</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* ACTIVITY STATS TAB */
            <div className="space-y-4">
              {/* Stat Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div
                  className={`p-3.5 rounded-2xl border ${
                    isDark
                      ? "bg-white/5 border-white/10"
                      : "bg-white border-slate-200 shadow-xs"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Eye size={15} className="text-cyan-400" />
                    <span className="text-xs font-semibold opacity-70">
                      {isEn ? "Total views" : "Tổng lượt xem"}
                    </span>
                  </div>
                  <div className="text-xl font-bold font-mono text-cyan-400">
                    {totalViews.toLocaleString(isEn ? "en-US" : "vi-VN")}
                  </div>
                </div>

                <div
                  className={`p-3.5 rounded-2xl border ${
                    isDark
                      ? "bg-white/5 border-white/10"
                      : "bg-white border-slate-200 shadow-xs"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Activity size={15} className="text-emerald-400" />
                    <span className="text-xs font-semibold opacity-70">
                      {isEn ? "Status" : "Trạng thái"}
                    </span>
                  </div>
                  <div className="text-sm font-bold mt-1">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-xs ${
                        selectedSpecies.is_visible
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : "bg-gray-500/20 text-gray-400 border border-gray-500/30"
                      }`}
                    >
                      {selectedSpecies.is_visible
                        ? isEn
                          ? "Public"
                          : "Đang công khai"
                        : isEn
                          ? "Hidden"
                          : "Đã tạm ẩn"}
                    </span>
                  </div>
                </div>

                <div
                  className={`p-3.5 rounded-2xl border ${
                    isDark
                      ? "bg-white/5 border-white/10"
                      : "bg-white border-slate-200 shadow-xs"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar size={15} className="text-amber-400" />
                    <span className="text-xs font-semibold opacity-70">
                      {isEn ? "Date added" : "Ngày thêm"}
                    </span>
                  </div>
                  <div className="text-sm font-bold font-mono mt-0.5">
                    {selectedSpecies.dateAdded || (isEn ? "Unknown" : "Chưa rõ")}
                  </div>
                </div>

                <div
                  className={`p-3.5 rounded-2xl border ${
                    isDark
                      ? "bg-white/5 border-white/10"
                      : "bg-white border-slate-200 shadow-xs"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Database size={15} className="text-indigo-400" />
                    <span className="text-xs font-semibold opacity-70">
                      {isEn ? "GBIF / ID" : "Mã GBIF / ID"}
                    </span>
                  </div>
                  <div className="text-xs font-mono font-bold truncate mt-0.5" title={selectedSpecies.gbifId}>
                    {selectedSpecies.gbifId || `#${selectedSpecies.id}`}
                  </div>
                </div>
              </div>

              {/* 7-Day View Trend Simulation Bar Chart */}
              <div
                className={`p-4 rounded-2xl border ${
                  isDark
                    ? "bg-white/5 border-white/10"
                    : "bg-white border-slate-200 shadow-xs"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <BarChart3 size={16} className="text-cyan-400" />
                    <h4 className="text-xs font-bold">
                      {isEn ? "7-Day Interaction Chart" : "Biểu đồ tương tác 7 ngày qua"}
                    </h4>
                  </div>
                  <span className="text-[11px] opacity-60 flex items-center gap-1">
                    <TrendingUp size={12} className="text-emerald-400" />
                    {isEn ? "Engagement trend" : "Xu hướng tương tác"}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-2 h-28 pt-4 px-2">
                  {loadingViews ? (
                    <div className="w-full h-full flex items-center justify-center text-xs opacity-60">
                      {isEn ? "Loading view data..." : "Đang tải dữ liệu lượt xem..."}
                    </div>
                  ) : (
                    chartData.map((day, index) => {
                      const count = Number(day.count) || 0;
                      const heightPercent = count === 0 ? 6 : Math.max(12, Math.round((count / maxDayView) * 100));

                      return (
                        <div key={day.label || index} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                          <span className="text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400 font-bold">
                            {count}
                          </span>
                          <div
                            style={{ height: `${heightPercent}%` }}
                            className={`w-full max-w-[28px] rounded-t-lg transition-all duration-300 group-hover:brightness-125 ${
                              index === chartData.length - 1
                                ? "bg-gradient-to-t from-cyan-600 to-cyan-400 shadow-md shadow-cyan-500/20"
                                : isDark
                                ? "bg-cyan-500/40 hover:bg-cyan-500/60"
                                : "bg-cyan-200 hover:bg-cyan-300"
                            }`}
                          />
                          <span className="text-[11px] font-medium opacity-60">{day.label}</span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Quick Actions Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs opacity-60">
                  {isEn
                    ? "Data is automatically synced from the marine biology database gateway."
                    : "Dữ liệu được cập nhật tự động từ cổng cơ sở dữ liệu sinh học đại dương."}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => handleOpenEditModal(selectedSpecies, e)}
                    className="py-1.5 px-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 active:scale-95"
                  >
                    <Edit size={13} />
                    <span>{isEn ? "Edit info" : "Sửa thông tin"}</span>
                  </button>
                  <a
                    href={`/species/${selectedSpecies.gbifId || selectedSpecies.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`py-1.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 ${
                      isDark
                        ? "bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-500/40"
                        : "bg-cyan-50 text-cyan-700 hover:bg-cyan-100 border border-cyan-200"
                    }`}
                  >
                    <ExternalLink size={13} />
                    <span>{isEn ? "View public page" : "Xem trang công khai"}</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </td>
    </tr>
  );
}

