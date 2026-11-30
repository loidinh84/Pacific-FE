import { useMemo } from "react";
import { Link } from "react-router-dom";
import { MapPin, Compass, ArrowUpRight, Waves } from "lucide-react";
import { localizeEastSeaZone } from "../../utils/speciesFormatters";

// Tọa độ và vùng biển tiêu biểu theo danh pháp/vùng Biển Đông
const ZONE_COORDINATES_MAP = {
  "hoàng sa": { latVi: "16°32' B", lngVi: "112°02' Đ", latEn: "16°32' N", lngEn: "112°02' E", zoneNameVi: "Quần đảo Hoàng Sa", zoneNameEn: "Paracel Islands", zoneId: "hoang-sa" },
  "trường sa": { latVi: "8°38' B", lngVi: "111°55' Đ", latEn: "8°38' N", lngEn: "111°55' E", zoneNameVi: "Quần đảo Trường Sa", zoneNameEn: "Spratly Islands", zoneId: "truong-sa" },
  "côn đảo": { latVi: "8°41' B", lngVi: "106°36' Đ", latEn: "8°41' N", lngEn: "106°36' E", zoneNameVi: "Vườn Quốc gia Côn Đảo", zoneNameEn: "Con Dao National Park", zoneId: "con-dao" },
  "phú quốc": { latVi: "10°14' B", lngVi: "103°58' Đ", latEn: "10°14' N", lngEn: "103°58' E", zoneNameVi: "Vườn Quốc gia Phú Quốc", zoneNameEn: "Phu Quoc National Park", zoneId: "phu-quoc" },
  "nha trang": { latVi: "12°10' B", lngVi: "109°18' Đ", latEn: "12°10' N", lngEn: "109°18' E", zoneNameVi: "Vịnh Nha Trang & Hòn Mun", zoneNameEn: "Nha Trang Bay & Hon Mun", zoneId: "nha-trang" },
  "cù lao chàm": { latVi: "15°57' B", lngVi: "108°31' Đ", latEn: "15°57' N", lngEn: "108°31' E", zoneNameVi: "Khu BTTB Cù Lao Chàm", zoneNameEn: "Cu Lao Cham Marine Reserve", zoneId: "cu-lao-cham" },
  "hạ long": { latVi: "20°54' B", lngVi: "107°11' Đ", latEn: "20°54' N", lngEn: "107°11' E", zoneNameVi: "Vịnh Hạ Long & Bái Tử Long", zoneNameEn: "Ha Long & Bai Tu Long Bay", zoneId: "ha-long" },
  "bạch long vĩ": { latVi: "20°08' B", lngVi: "107°43' Đ", latEn: "20°08' N", lngEn: "107°43' E", zoneNameVi: "Đảo Bạch Long Vĩ", zoneNameEn: "Bach Long Vi Island", zoneId: "bach-long-vi" },
  "vịnh bắc bộ": { latVi: "19°30' B", lngVi: "107°00' Đ", latEn: "19°30' N", lngEn: "107°00' E", zoneNameVi: "Vùng biển Vịnh Bắc Bộ", zoneNameEn: "Gulf of Tonkin", zoneId: "bach-long-vi" },
  "vịnh thái lan": { latVi: "9°45' B", lngVi: "103°15' Đ", latEn: "9°45' N", lngEn: "103°15' E", zoneNameVi: "Vùng biển Vịnh Thái Lan", zoneNameEn: "Gulf of Thailand", zoneId: "phu-quoc" },
  "ranh sâu manila": { latVi: "14°30' B", lngVi: "117°30' Đ", latEn: "14°30' N", lngEn: "117°30' E", zoneNameVi: "Vực thẳm Manila Biển Đông", zoneNameEn: "Manila Trench (East Sea)", zoneId: "ranh-manila" },
  "manila": { latVi: "14°30' B", lngVi: "117°30' Đ", latEn: "14°30' N", lngEn: "117°30' E", zoneNameVi: "Vực thẳm Manila Biển Đông", zoneNameEn: "Manila Trench (East Sea)", zoneId: "ranh-manila" },
};

function resolveZoneCoordinates(species) {
  const text = `${species?.east_sea_zone || species?.eastSeaZone || ""} ${species?.local_distribution || ""} ${species?.descVi || ""} ${species?.nameVi || ""}`.toLowerCase();

  for (const [key, val] of Object.entries(ZONE_COORDINATES_MAP)) {
    if (text.includes(key)) {
      return val;
    }
  }

  // Fallback tọa độ trung tâm thềm lục địa Biển Đông
  return {
    latVi: "12°00' – 16°00' B",
    lngVi: "110°00' – 114°00' Đ",
    latEn: "12°00' – 16°00' N",
    lngEn: "110°00' – 114°00' E",
    zoneNameVi: species?.east_sea_zone || species?.eastSeaZone || "Thềm lục địa Biển Đông",
    zoneNameEn: localizeEastSeaZone(species?.east_sea_zone || species?.eastSeaZone || "Thềm lục địa Biển Đông", "en"),
    zoneId: "hoang-sa",
  };
}

export function SpeciesDistributionSpecs({ species, language = "vi" }) {
  const isEn = language === "en";
  const zoneInfo = useMemo(() => resolveZoneCoordinates(species), [species]);

  const rawZone = species?.east_sea_zone || species?.eastSeaZone;
  const zoneName = isEn
    ? (rawZone ? localizeEastSeaZone(rawZone, "en") : zoneInfo.zoneNameEn)
    : (rawZone || zoneInfo.zoneNameVi);
  const coordsLabel = isEn
    ? `${zoneInfo.latEn}, ${zoneInfo.lngEn}`
    : `${zoneInfo.latVi}, ${zoneInfo.lngVi}`;
  const rawDist = species?.local_distribution;
  const habitatText = isEn
    ? (rawDist ? localizeEastSeaZone(rawDist, "en") : "Coral reefs, continental shelf")
    : (rawDist || "Rạn san hô, thềm lục địa ven biển");
  const slugOrId = species?.slug || species?.id || "";

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-3 max-w-5xl mx-auto">
      <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-[#0f172a]/10 hover:border-[#0f172a]/10 transition-colors">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Thông số tọa độ & phân vùng */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm">
            {/* Vùng biển */}
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-[#0284c7] shrink-0" />
              <div>
                <span className="text-[#475569] text-xs block">
                  {isEn ? "Distribution Zone" : "Vùng phân bố"}
                </span>
                <span className="text-[#0f172a] font-semibold">
                  {zoneName}
                </span>
              </div>
            </div>

            {/* Tọa độ */}
            <div className="flex items-center gap-2 border-l border-[#0f172a]/10 pl-4 sm:pl-6">
              <Compass size={16} className="text-teal-400 shrink-0" />
              <div>
                <span className="text-[#475569] text-xs block">
                  {isEn ? "Coordinates" : "Tọa độ"}
                </span>
                <span className="text-[#0284c7] font-mono font-medium text-xs">
                  {coordsLabel}
                </span>
              </div>
            </div>

            {/* Môi trường sống */}
            {habitatText && (
              <div className="flex items-center gap-2 border-l border-[#0f172a]/10 pl-4 sm:pl-6 hidden lg:flex">
                <Waves size={16} className="text-[#475569] shrink-0" />
                <div>
                  <span className="text-[#475569] text-xs block">
                    {isEn ? "Habitat" : "Môi trường sống"}
                  </span>
                  <span className="text-[#334155]">
                    {habitatText}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Nút xem trên bản đồ tương tác lớn */}
          <Link
            to={`/map?zone=${encodeURIComponent(zoneInfo.zoneId || "hoang-sa")}&species=${encodeURIComponent(slugOrId)}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 transition-colors shadow-sm shrink-0 self-start md:self-auto cursor-pointer"
          >
            <Compass size={15} />
            <span>{isEn ? "View on East Sea Map" : "Xem trên Bản đồ Biển Đông"}</span>
            <ArrowUpRight size={14} className="opacity-70" />
          </Link>
        </div>
      </div>
    </section>
  );
}
