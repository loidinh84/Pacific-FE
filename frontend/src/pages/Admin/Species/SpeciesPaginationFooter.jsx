import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { useTheme } from "../../../hooks/useTheme";
import { useLanguage } from "../../../hooks/useLanguage";

const PER_PAGE_OPTIONS = [10, 20, 50];

export default function SpeciesPaginationFooter({
  page = 1,
  totalPages = 1,
  totalCount = 0,
  perPage = 20,
  onPageChange = () => {},
  onPerPageChange = () => {},
}) {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const isEn = language === "en";

  const getPageNumbers = () => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (page <= 3) return [1, 2, 3, 4, 5];
    if (page >= totalPages - 2) return [totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [page - 2, page - 1, page, page + 1, page + 2];
  };

  const btnBase = `px-2 py-1 rounded font-bold cursor-pointer transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${
    isDark
      ? "bg-white/10 hover:bg-white/20 text-white"
      : "bg-white hover:bg-slate-200 border border-slate-200 text-slate-700"
  }`;

  const startItem = totalCount === 0 ? 0 : (page - 1) * perPage + 1;
  const endItem = Math.min(page * perPage, totalCount);

  return (
    <div
      className={`px-4 py-3 border-t flex flex-wrap items-center justify-between gap-3 text-sm mt-auto transition-colors duration-300 ${
        isDark
          ? "bg-[#1e2f5c] border-white/10 text-white/70"
          : "bg-slate-100 border-slate-200 text-slate-600"
      }`}
    >
      {/* Per-page selector */}
      <div className="flex items-center gap-2 text-xs">
        <span className="opacity-70">{isEn ? "Show" : "Hiển thị"}</span>
        <select
          value={perPage}
          onChange={(e) => onPerPageChange(Number(e.target.value))}
          aria-label={isEn ? "Items per page" : "Số mục mỗi trang"}
          className={`px-2.5 py-1 rounded-lg border text-xs font-semibold cursor-pointer focus:outline-none transition-colors ${
            isDark
              ? "bg-[#142144] border-white/20 text-white hover:border-sky-400"
              : "bg-white border-slate-200 text-slate-700 hover:border-sky-500"
          }`}
        >
          {PER_PAGE_OPTIONS.map((n) => (
            <option
              key={n}
              value={n}
              className={isDark ? "bg-[#142144] text-white" : "bg-white text-slate-900"}
            >
              {n}
            </option>
          ))}
        </select>
        <span className="opacity-70">{isEn ? "/ page" : "/ trang"}</span>
      </div>

      {/* Page buttons */}
      <div className="flex items-center gap-1">
        <button
          className={btnBase}
          onClick={() => onPageChange(1)}
          disabled={page <= 1}
          title={isEn ? "First page" : "Trang đầu"}
          aria-label={isEn ? "First page" : "Trang đầu"}
        >
          <ChevronsLeft size={13} />
        </button>
        <button
          className={btnBase}
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          title={isEn ? "Previous page" : "Trang trước"}
          aria-label={isEn ? "Previous page" : "Trang trước"}
        >
          <ChevronLeft size={13} />
        </button>

        {getPageNumbers().map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`px-2.5 py-1 rounded font-semibold cursor-pointer transition-colors text-xs ${
              p === page
                ? "bg-sky-600 text-white shadow-xs"
                : isDark
                  ? "bg-white/10 hover:bg-white/20 text-white/70"
                  : "bg-white hover:bg-slate-200 border border-slate-200 text-slate-600"
            }`}
          >
            {p}
          </button>
        ))}

        <button
          className={btnBase}
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          title={isEn ? "Next page" : "Trang sau"}
          aria-label={isEn ? "Next page" : "Trang sau"}
        >
          <ChevronRight size={13} />
        </button>
        <button
          className={btnBase}
          onClick={() => onPageChange(totalPages)}
          disabled={page >= totalPages}
          title={isEn ? "Last page" : "Trang cuối"}
          aria-label={isEn ? "Last page" : "Trang cuối"}
        >
          <ChevronsRight size={13} />
        </button>
      </div>

      {/* Count info */}
      <div className="text-xs">
        <span className={`font-mono font-bold ${isDark ? "text-sky-300" : "text-sky-700"}`}>
          {totalCount === 0 ? "0" : `${startItem} - ${endItem}`}
        </span>
        <span className="opacity-70">{isEn ? " / total " : " / tổng "}</span>
        <span className={`font-mono font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
          {totalCount}
        </span>
        <span className="opacity-70">{isEn ? " species" : " sinh vật"}</span>
      </div>
    </div>
  );
}
