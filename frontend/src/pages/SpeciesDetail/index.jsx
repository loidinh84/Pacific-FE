import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { SpeciesDetailHero } from "./SpeciesDetailHero";
import { AnatomySection } from "./AnatomySection";
import { EcosystemNetworkSection } from "./EcosystemNetworkSection";
import { HabitatAndBehaviorSection } from "./HabitatAndBehaviorSection";
import { ConservationAndThreatsSection } from "./ConservationAndThreatsSection";
import { SpeciesFacts } from "./SpeciesFacts";
import { RelatedSpecies } from "./RelatedSpecies";
import { SpeciesComments } from "./SpeciesComments";
import { SpeciesDistributionSpecs } from "./SpeciesDistributionSpecs";
import { SEARCH_SPECIES_CATALOG } from "../../mocks/speciesMock";
import { CREATURE_PNGS } from "../../assets/creatures";
import { useLanguage } from "../../hooks/useLanguage";
import { recordSpeciesView } from "../../services/speciesCommentsApi";
import { fetchSpeciesDetail } from "../../services/speciesApi";
import {
  formatSizeRange,
  formatWeightRange,
  formatDepthRange,
  formatConservationLabel,
  getLocalizedSpeciesName,
  getLocalizedCategory,
} from "../../utils/speciesFormatters";

const CREATURE_SLUG_TO_PNG_KEY = {
  "bo-bien-dugong": "dugong",
  "ca-he-ocellaris-nemo": "clownfish",
  "doi-moi-rua-bien": "hawksbill-turtle",
  "muc-la-dai-duong": "bigfin-squid",
  "ca-map-voi-nham-voi": "whale-shark",
  "ca-heo-dom-nhiet-doi": "spotted-dolphin",
  "ca-co-gon": "sailfish",
  "ca-nham-bua-dau-bua": "hammerhead-shark",
  "ca-ngu-vay-vang-dai-duong": "yellowfin-tuna",
  "ca-mat-trang-mola-mola": "ocean-sunfish",
  "ca-duoi-o-hoa": "spotted-eagle-ray",
  "ca-den-long-bien-sau": "lanternfish",
  "bo-bien-khong-lo-giant-isopod": "giant-isopod",
  "ca-riu-bac-bien-sau": "hatchetfish",
  "muc-mat-choi-lac": "cockeyed-squid",
  "muc-mat-lech": "cockeyed-squid",
  "cockeyed-squid": "cockeyed-squid",
  "cua-da-bien-sau": "deepsea-crab",
  "ca-nham-ma-ghost-shark": "ghost-shark",
  "ca-rong-den-bien-sau": "black-dragonfish",
  "muc-thuy-tinh-glass-squid": "glass-squid",
  "giap-xac-boi-khong-lo-gigantocypris": "gigantocypris",
  "ca-can-cau-bien-sau-anglerfish": "anglerfish",
  "giun-ong-mieng-lanh-haima": "haima-tubeworm",
  "trai-bien-sau-haima": "haima-mussel",
  "ca-rong-bien-sau-viperfish": "viperfish",
  "muc-ma-ca-rong-bien-sau": "vampire-squid",
  "bach-tuoc-dumbo": "dumbo-octopus",
  "ca-ba-chan-tripod-fish": "tripod-fish",
  "ca-duoi-chuot-bien-sau": "grenadier-fish",
  "heo-bien-sau-sea-pig": "sea-pig",
  "sao-gion-vuc-tham": "brittle-star",
  "ca-oc-ranh-sau-hadal-snailfish": "hadal-snailfish",
  "giap-xac-chan-hai-ranh-manila": "hadal-amphipod",
};

const getCreatureFallbackImage = (key = "") => {
  const pngKey = CREATURE_SLUG_TO_PNG_KEY[key] || key;
  return CREATURE_PNGS[pngKey] || null;
};

const MOCK_SLUG_MAP = {
  // Aliases cũ
  "giant-octopus-3": "bach-tuoc-khong-lo",
  octopus: "bach-tuoc-khong-lo",
  "whale-shark": "ca-map-voi-nham-voi",
  "whale-shark-2": "ca-map-voi-nham-voi",
  "bluefin-tuna-1": "ca-ngu-vay-vang-dai-duong",
  "great-white-shark-1": "great-white-shark-1",

  // 32 loài trong Độ Sâu Đại Dương (OceanDepth)
  dugong: "bo-bien-dugong",
  clownfish: "ca-he-ocellaris-nemo",
  "hawksbill-turtle": "doi-moi-rua-bien",
  "bigfin-squid": "muc-la-dai-duong",
  "spotted-dolphin": "ca-heo-dom-nhiet-doi",
  sailfish: "ca-co-gon",
  "hammerhead-shark": "ca-nham-bua-dau-bua",
  "yellowfin-tuna": "ca-ngu-vay-vang-dai-duong",
  "ocean-sunfish": "ca-mat-trang-mola-mola",
  "spotted-eagle-ray": "ca-duoi-o-hoa",
  lanternfish: "ca-den-long-bien-sau",
  "giant-isopod": "bo-bien-khong-lo-giant-isopod",
  hatchetfish: "ca-riu-bac-bien-sau",
  "cockeyed-squid": "muc-mat-choi-lac",
  "muc-mat-lech": "muc-mat-choi-lac",
  "muc-mat-choi-lac": "muc-mat-choi-lac",
  "deepsea-crab": "cua-da-bien-sau",
  "ghost-shark": "ca-nham-ma-ghost-shark",
  "black-dragonfish": "ca-rong-den-bien-sau",
  "glass-squid": "muc-thuy-tinh-glass-squid",
  gigantocypris: "giap-xac-boi-khong-lo-gigantocypris",
  anglerfish: "ca-can-cau-bien-sau-anglerfish",
  "haima-tubeworm": "giun-ong-mieng-lanh-haima",
  "haima-mussel": "trai-bien-sau-haima",
  viperfish: "ca-rong-bien-sau-viperfish",
  "vampire-squid": "muc-ma-ca-rong-bien-sau",
  "dumbo-octopus": "bach-tuoc-dumbo",
  "tripod-fish": "ca-ba-chan-tripod-fish",
  "grenadier-fish": "ca-duoi-chuot-bien-sau",
  "sea-pig": "heo-bien-sau-sea-pig",
  "brittle-star": "sao-gion-vuc-tham",
  "hadal-snailfish": "ca-oc-ranh-sau-hadal-snailfish",
  "hadal-amphipod": "giap-xac-chan-hai-ranh-manila",
};

export default function SpeciesDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { language, t } = useLanguage();
  const searchBackUrl = location.state?.fromSearch || "/search";

  const resolvedId = MOCK_SLUG_MAP[id] || id;

  // Tự động cuộn lên đầu trang khi đổi loài
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id, resolvedId]);

  // Chuyển hướng id sang slug chuẩn
  useEffect(() => {
    if (MOCK_SLUG_MAP[id] && MOCK_SLUG_MAP[id] !== id) {
      navigate(`/species/${MOCK_SLUG_MAP[id]}`, {
        replace: true,
        state: location.state,
      });
    }
  }, [id, navigate, location.state]);

  const targetId = resolvedId || id;

  const [speciesState, setSpeciesState] = useState(() => {
    const local = SEARCH_SPECIES_CATALOG.find(
      (s) => s.id === id || s.slug === id || s.slug === resolvedId
    );
    return {
      targetId,
      data: local || null,
      isLoading: !local,
    };
  });

  const isCurrentTarget = speciesState.targetId === targetId;
  const species = isCurrentTarget ? speciesState.data : null;
  const isLoading = !isCurrentTarget || speciesState.isLoading;

  // Tải thông tin loài từ API cơ sở dữ liệu nếu có, hỗ trợ đầy đủ các loài Biển Đông
  useEffect(() => {
    let isMounted = true;
    if (targetId) {
      recordSpeciesView(targetId);

      const localSpecies = SEARCH_SPECIES_CATALOG.find(
        (s) => s.id === id || s.slug === id || s.slug === resolvedId
      );

      fetchSpeciesDetail(targetId)
        .then((apiData) => {
          if (!isMounted) return;

          if (!apiData) {
            setSpeciesState({
              targetId,
              data: localSpecies || null,
              isLoading: false,
            });
            return;
          }

          // Ưu tiên ảnh thật từ API cơ sở dữ liệu (media do thợ lặn chụp), sau đó mới tới mock cục bộ hoặc ảnh PNG chất lượng cao
          const fallbackPng = getCreatureFallbackImage(resolvedId) || getCreatureFallbackImage(id);
          const apiGallery = apiData.media?.map((m) => m.url).filter(Boolean) || [];
          const primaryImage =
            apiData.media?.find((m) => m.isPrimary)?.url ||
            apiData.media?.[0]?.url ||
            localSpecies?.image ||
            fallbackPng ||
            null;

          let gallery;
          if (apiGallery.length > 0) {
            gallery = fallbackPng && !apiGallery.includes(fallbackPng)
              ? [fallbackPng, ...apiGallery]
              : apiGallery;
          } else if (localSpecies?.gallery && localSpecies.gallery.length > 0) {
            gallery = localSpecies.gallery;
          } else if (fallbackPng) {
            gallery = [fallbackPng];
          } else if (primaryImage) {
            gallery = [primaryImage];
          } else {
            gallery = [];
          }

          const formattedSize = formatSizeRange(apiData.sizeMinCm, apiData.sizeMaxCm);
          const formattedWeightVi = formatWeightRange(apiData.weightMinKg, apiData.weightMaxKg, "vi");
          const formattedWeightEn = formatWeightRange(apiData.weightMinKg, apiData.weightMaxKg, "en");
          const formattedDepth = formatDepthRange(apiData.depthMinM, apiData.depthMaxM);
          const viCharRe = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
          const cleanEnDesc =
            localSpecies?.descEn ||
            apiData.descriptionEn ||
            (apiData.description && !viCharRe.test(apiData.description) ? apiData.description : null);

          setSpeciesState({
            targetId,
            isLoading: false,
            data: {
              id: apiData.id || id,
              slug: apiData.slug || id,
              code: apiData.code,
              sourceApiId: apiData.sourceApiId || null,
              nameVi: apiData.commonName,
              nameEn: apiData.commonNameEn || localSpecies?.nameEn || getLocalizedSpeciesName(apiData, "en"),
              sciName: apiData.scientificName,
              image: primaryImage,
              gallery: gallery,
              descVi: apiData.description,
              descEn: cleanEnDesc,
              introHeaderVi: apiData.description,
              introHeaderEn: localSpecies?.introHeaderEn || cleanEnDesc,
              depth: formattedDepth,
              size: formattedSize,
              weight: formattedWeightVi,
              weightEn: formattedWeightEn,
              temperatureMinC: apiData.temperatureMinC ?? null,
              temperatureMaxC: apiData.temperatureMaxC ?? null,
              statusVi: formatConservationLabel(apiData.conservationStatus, apiData.vietnamRedListStatus, "vi"),
              statusEn: formatConservationLabel(apiData.conservationStatus, apiData.vietnamRedListStatus, "en"),
              vietnamRedListStatus: apiData.vietnamRedListStatus,
              vietnamProtectionGroup: apiData.vietnamProtectionGroup,
              citesAppendix: apiData.citesAppendix,
              eastSeaZone: apiData.eastSeaZone,
              localDistribution: apiData.localDistribution,
              diet: apiData.diet,
              dietEn: apiData.dietEn || null,
              category: apiData.group?.slug || apiData.group?.name || "",
              categoryVi: apiData.group?.name || "",
              categoryEn: localSpecies?.categoryEn || getLocalizedCategory(apiData.group?.name, "en"),
              model3dUrl: apiData.model_3d_url || apiData.model3dUrl || null,
              soundUrl: apiData.soundUrl || null,
              fullBioHighlightsVi: localSpecies?.fullBioHighlightsVi || null,
              fullBioHighlightsEn: localSpecies?.fullBioHighlightsEn || null,
              bioFactsVi: localSpecies?.bioFactsVi || null,
              bioFactsEn: localSpecies?.bioFactsEn || null,
              facts: apiData.facts || localSpecies?.facts || [],
              taxonomy: apiData.taxonomy || localSpecies?.taxonomy || null,
            },
          });
        })
        .catch(() => {
          if (!isMounted) return;
          setSpeciesState({
            targetId,
            data: localSpecies || null,
            isLoading: false,
          });
        });
    }

    return () => {
      isMounted = false;
    };
  }, [id, resolvedId, targetId]);

  if (isLoading) {
    return (
      <div className="min-h-screen text-[#0f172a] flex flex-col justify-between selection:bg-sky-500/20">
        <Navbar />
        <main className="flex-1 max-w-6xl mx-auto px-4 md:px-8 pt-24 pb-16 w-full">
          {/* Skeleton Breadcrumbs */}
          <div className="w-48 h-4 bg-[#0f172a]/10 rounded mb-6 animate-pulse" />

          {/* Skeleton Header */}
          <div className="space-y-3 mb-8 animate-pulse">
            <div className="w-64 sm:w-80 h-10 bg-white/70 rounded-xl" />
            <div className="w-44 h-5 bg-white/60 rounded-lg" />
            <div className="w-full max-w-2xl h-14 bg-white/50 rounded-xl" />
          </div>

          {/* Skeleton Quick stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6 animate-pulse">
            <div className="h-20 liquid-glass rounded-2xl" />
            <div className="h-20 liquid-glass rounded-2xl" />
            <div className="h-20 liquid-glass rounded-2xl" />
            <div className="h-20 liquid-glass rounded-2xl" />
          </div>

          {/* Skeleton Image Coverflow */}
          <div className="w-full h-[260px] sm:h-[360px] rounded-2xl liquid-glass mb-10 flex flex-col items-center justify-center gap-3">
            <div className="w-9 h-9 border-2 border-[#0284c7]/30 border-t-[#0284c7] rounded-full animate-spin" />
            <span className="text-xs text-[#334155] font-medium">
              {t("speciesDetail.loadingSpecies", "Đang tải dữ liệu sinh vật Biển Đông...")}
            </span>
          </div>

          {/* Skeleton Taxonomy */}
          <div className="w-full h-36 liquid-glass rounded-2xl animate-pulse" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!species) {
    return (
      <div className="min-h-screen flex flex-col justify-between text-[#0f172a] selection:bg-sky-500/20">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-4 py-24">
          <div className="text-center max-w-md p-8 rounded-3xl liquid-glass-strong space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-sky-600/10 border border-sky-600/20 flex items-center justify-center text-[#0284c7]">
              <Compass size={28} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0f172a]">
                {t("speciesDetail.notFoundTitle", "Không tìm thấy sinh vật")}
              </h2>
              <p className="text-sm text-[#334155] mt-1.5 leading-relaxed">
                {t(
                  "speciesDetail.notFoundDesc",
                  "Sinh vật này không tồn tại trong danh mục hoặc đường dẫn chưa chính xác."
                )}
              </p>
            </div>
            <button
              onClick={() => navigate(searchBackUrl)}
              className="px-5 py-2.5 bg-[#0284c7] hover:bg-[#0369a1] rounded-xl text-sm font-medium cursor-pointer transition-colors inline-flex items-center gap-2 text-white shadow-sm"
            >
              <ArrowLeft size={16} />
              <span>{t("speciesDetail.backToSearch", "Quay lại tìm kiếm")}</span>
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen text-[#0f172a] flex flex-col justify-between selection:bg-sky-500/20">
      <Navbar />

      <main className="flex-1 pb-16">
        {/* 1. Hero with multi-image 3D coverflow & biological characteristics */}
        <SpeciesDetailHero species={species} language={language} />

        {/* 2. Scientific anatomy analysis illustration with interactive hotspots */}
        <AnatomySection species={species} language={language} />

        {/* Mạng lưới sinh thái và chuỗi thức ăn Biển Đông */}
        <EcosystemNetworkSection species={species} language={language} />

        {/* 4. Sinh cảnh sống, Tầng nước & Tập tính sinh học Biển Đông */}
        <HabitatAndBehaviorSection species={species} language={language} />

        {/* 4b. Thông số phân bố địa lý & Tọa độ vùng sinh sống */}
        <SpeciesDistributionSpecs species={species} language={language} />

        {/* 5. Tình trạng bảo tồn Sách Đỏ, Khung pháp lý & Các mối đe dọa */}
        <ConservationAndThreatsSection species={species} language={language} />

        {/* Thông tin thú vị về loài */}
        <SpeciesFacts species={species} language={language} />

        {/* 7. Sinh vật tương tự cùng hệ sinh thái Biển Đông */}
        <RelatedSpecies currentSpeciesId={species.id} language={language} />

        {/* 8. Đóng góp ý kiến & Thảo luận cộng đồng */}
        <SpeciesComments speciesId={resolvedId || id || species?.id} species={species} />
      </main>

      <Footer />
    </div>
  );
}
