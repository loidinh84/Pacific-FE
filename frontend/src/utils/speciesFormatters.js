export const IUCN_VI_LABELS = {
  CR: "Cực kỳ nguy cấp (CR)",
  EN: "Nguy cấp (EN)",
  VU: "Sắp nguy cấp (VU)",
  NT: "Sắp bị đe dọa (NT)",
  LC: "Ít quan tâm (LC)",
  DD: "Thiếu dữ liệu (DD)",
  NE: "Chưa đánh giá (NE)",
  EW: "Tuyệt chủng tự nhiên (EW)",
  EX: "Tuyệt chủng (EX)",
};

export const IUCN_EN_LABELS = {
  CR: "Critically Endangered (CR)",
  EN: "Endangered (EN)",
  VU: "Vulnerable (VU)",
  NT: "Near Threatened (NT)",
  LC: "Least Concern (LC)",
  DD: "Data Deficient (DD)",
  NE: "Not Evaluated (NE)",
  EW: "Extinct in the Wild (EW)",
  EX: "Extinct (EX)",
};

const VI_DIACRITIC_RE =
  /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;

const EAST_SEA_ZONE_EN_MAP = [
  ["miệng phun lạnh hải mã", "Haima Cold Seep"],
  ["miệng rỉ khí lạnh hải mã", "Haima Cold Seep"],
  ["hải mã", "Haima Cold Seep"],
  ["quần đảo hoàng sa", "Paracel Islands"],
  ["hoàng sa", "Paracel Islands"],
  ["quần đảo trường sa", "Spratly Islands"],
  ["trường sa", "Spratly Islands"],
  ["vườn quốc gia côn đảo", "Con Dao National Park"],
  ["côn đảo", "Con Dao Islands"],
  ["vườn quốc gia phú quốc", "Phu Quoc National Park"],
  ["phú quốc", "Phu Quoc Island"],
  ["vịnh nha trang", "Nha Trang Bay"],
  ["hòn mun", "Hon Mun Marine Reserve"],
  ["nha trang", "Nha Trang Bay"],
  ["cù lao chàm", "Cu Lao Cham Marine Reserve"],
  ["vịnh hạ long", "Ha Long Bay"],
  ["bái tử long", "Bai Tu Long Bay"],
  ["hạ long", "Ha Long Bay"],
  ["bạch long vĩ", "Bach Long Vi Island"],
  ["cô tô", "Co To Island"],
  ["vịnh bắc bộ", "Gulf of Tonkin"],
  ["vịnh thái lan", "Gulf of Thailand"],
  ["rãnh manila", "Manila Trench"],
  ["rãnh sâu manila", "Manila Trench"],
  ["vực thẳm manila", "Manila Trench"],
  ["bồn trũng trung tâm", "Central East Sea Basin"],
  ["bồn trũng sâu trung tâm", "Central East Sea Deep Basin"],
  ["bồn trũng biển đông", "East Sea Basin"],
  ["nam trung bộ", "South Central Vietnam Coast"],
  ["bắc trung bộ", "North Central Vietnam Coast"],
  ["trung bộ", "Central Vietnam Coast"],
  ["miền trung", "Central Vietnam Waters"],
  ["cần giờ", "Can Gio Mangrove Coast"],
  ["cà mau", "Ca Mau Cape"],
  ["nam bộ", "Southern Vietnam Coast"],
  ["bắc bộ", "Northern Vietnam Coast"],
  ["lý sơn", "Ly Son Island"],
  ["phú quý", "Phu Quy Island"],
  ["ninh thuận", "Ninh Thuan Coast"],
  ["núi chúa", "Nui Chua Marine Park"],
  ["cam ranh", "Cam Ranh Bay"],
  ["phan thiết", "Phan Thiet Bay"],
  ["quảng ninh", "Quang Ninh Coast"],
  ["quy nhơn", "Quy Nhon Offshore"],
  ["tuy hòa", "Tuy Hoa Offshore"],
  ["hòn cau", "Hon Cau Marine Reserve"],
  ["cát bà", "Cat Ba Archipelago"],
  ["thảm cỏ biển", "East Sea Seagrass Meadows"],
  ["rừng ngập mặn", "Coastal Mangrove Forests"],
  ["rạn san hô", "East Sea Coral Reefs"],
  ["rạn đá", "Coastal Rocky Reefs"],
  ["vực thẳm", "East Sea Abyssal Trench"],
  ["đáy thẳm", "East Sea Abyssal Plain"],
  ["đáy sâu", "Deep East Sea Floor"],
  ["rãnh trũng", "East Sea Deep Trench"],
  ["sườn dốc", "East Sea Continental Slope"],
  ["thềm lục địa", "East Sea Continental Shelf"],
  ["cửa sông", "Coastal Estuaries"],
  ["bãi triều", "Intertidal Flats"],
  ["bãi bồi", "Coastal Mudflats"],
  ["bãi cát", "Coastal Sandy Shores"],
  ["biển khơi", "Open East Sea Waters"],
  ["biển đông", "East Sea"],
];

export function localizeEastSeaZone(zone, language = "vi") {
  if (!zone) return language === "en" ? "East Sea" : "Biển Đông";
  if (language !== "en") return zone;
  const raw = String(zone).trim();
  const lower = raw.toLowerCase();
  const parts = raw.split(/\s*[,&/·–-]\s*/).filter(Boolean);
  if (parts.length > 1) {
    const mapped = parts
      .map((p) => {
        const pLower = p.toLowerCase();
        const found = EAST_SEA_ZONE_EN_MAP.find(([k]) => pLower.includes(k));
        if (found) return found[1];
        return VI_DIACRITIC_RE.test(p) ? null : p;
      })
      .filter(Boolean);
    if (mapped.length > 0) {
      return [...new Set(mapped)].join(" & ");
    }
  }
  const found = EAST_SEA_ZONE_EN_MAP.find(([k]) => lower.includes(k));
  if (found) return found[1];
  return VI_DIACRITIC_RE.test(raw) ? "East Sea" : raw;
}

export function localizeOceanZone(zoneName, language = "vi") {
  if (!zoneName) return language === "en" ? "Sunlight Zone (0 - 200m)" : "Tầng mặt (0 - 200m)";
  if (language !== "en") return zoneName;
  const lower = String(zoneName).toLowerCase();
  if (lower.includes("tầng mặt") || lower.includes("ánh sáng") || lower.includes("epipelagic") || lower.includes("sunlight")) {
    return "Sunlight Zone (0 - 200m)";
  }
  if (lower.includes("chạng vạng") || lower.includes("trung tầng") || lower.includes("mesopelagic") || lower.includes("twilight")) {
    return "Twilight Zone (200 - 1,000m)";
  }
  if (lower.includes("nửa đêm") || lower.includes("bóng tối") || lower.includes("bathypelagic") || lower.includes("midnight")) {
    return "Midnight Zone (1,000 - 4,000m)";
  }
  if (lower.includes("vực thẳm") || lower.includes("đáy sâu") || lower.includes("abyss")) {
    return "Abyssal Zone (4,000 - 5,016m)";
  }
  if (lower.includes("siêu thẳm") || lower.includes("rãnh") || lower.includes("hadal")) {
    return "Hadal Trench (> 5,000m)";
  }
  if (lower.includes("ven bờ") || lower.includes("rạn") || lower.includes("reef") || lower.includes("coastal")) {
    return "Coastal & Coral Reefs";
  }
  return zoneName;
}

const formatNum = (val) => {
  const n = Number(val);
  if (!Number.isFinite(n)) return null;
  return Number(n.toFixed(2));
};

export function formatSizeRange(minCm, maxCm) {
  const hasMin = minCm !== null && minCm !== undefined && minCm !== "";
  const hasMax = maxCm !== null && maxCm !== undefined && maxCm !== "";
  if (!hasMin && !hasMax) return null;

  const min = hasMin ? Number(minCm) : Number(maxCm);
  const max = hasMax ? Number(maxCm) : Number(minCm);
  if (!Number.isFinite(min) || !Number.isFinite(max)) return null;

  if (max < 100 && min < 100) {
    if (min === 0 && max > 0) return `<= ${formatNum(max)} cm`;
    if (min === max) return `${formatNum(min)} cm`;
    return `${formatNum(min)} - ${formatNum(max)} cm`;
  }

  const minM = formatNum(min / 100);
  const maxM = formatNum(max / 100);
  if (min === 0 && max > 0) return `<= ${maxM} m`;
  if (minM === maxM) return `${minM} m`;
  return `${minM} - ${maxM} m`;
}

export function formatWeightRange(minKg, maxKg, language = "vi") {
  const hasMin = minKg !== null && minKg !== undefined && minKg !== "";
  const hasMax = maxKg !== null && maxKg !== undefined && maxKg !== "";
  if (!hasMin && !hasMax) return null;

  const min = hasMin ? Number(minKg) : Number(maxKg);
  const max = hasMax ? Number(maxKg) : Number(minKg);
  if (!Number.isFinite(min) || !Number.isFinite(max)) return null;

  if (min === 0 && max === 0) {
    return language === "en" ? "Microorganism (< 1 mg)" : "Vi sinh vật (< 1 mg)";
  }
  if (max < 1 && min < 1) {
    const minG = Math.round(min * 1000);
    const maxG = Math.round(max * 1000);
    if (minG === 0 && maxG > 0) return `<= ${maxG} g`;
    if (minG === maxG) return `${minG} g`;
    return `${minG} - ${maxG} g`;
  }

  const minClean = formatNum(min);
  const maxClean = formatNum(max);
  if (min === 0 && max > 0) return `<= ${maxClean} kg`;
  if (minClean === maxClean) return `${minClean} kg`;
  return `${minClean} - ${maxClean} kg`;
}

export function formatDepthRange(minM, maxM) {
  const hasMin = minM !== null && minM !== undefined && minM !== "";
  const hasMax = maxM !== null && maxM !== undefined && maxM !== "";
  if (!hasMin && !hasMax) return null;

  const min = hasMin ? Number(minM) : Number(maxM);
  const max = hasMax ? Number(maxM) : Number(minM);
  if (!Number.isFinite(min) || !Number.isFinite(max)) return null;
  if (min === max) return `${formatNum(min)}m`;
  return `${formatNum(min)}m - ${formatNum(max)}m`;
}

export function formatConservationLabel(conservationStatus, vietnamRedListStatus, language = "vi") {
  const isEn = language === "en";
  const code = (conservationStatus?.code || vietnamRedListStatus || "").trim().toUpperCase();
  const map = isEn ? IUCN_EN_LABELS : IUCN_VI_LABELS;
  if (map[code]) return map[code];
  const rawName = conservationStatus?.name;
  if (rawName && rawName.includes(" - ")) {
    const parts = rawName.split(" - ");
    const picked = isEn ? parts[0]?.trim() : parts[parts.length - 1]?.trim();
    return code ? `${picked} (${code})` : picked;
  }
  return rawName || vietnamRedListStatus || (isEn ? "Not Evaluated (NE)" : "Chưa đánh giá (NE)");
}

export function formatConservationVi(conservationStatus, vietnamRedListStatus, language = "vi") {
  return formatConservationLabel(conservationStatus, vietnamRedListStatus, language);
}

// Ánh xạ tên tiếng Anh cho nhóm phân loại sinh vật
export function getLocalizedCategory(categoryViOrSlug, language = "vi") {
  if (!categoryViOrSlug) return language === "en" ? "Marine Life" : "Sinh vật biển";
  if (language === "vi") return categoryViOrSlug;

  const lower = String(categoryViOrSlug).toLowerCase();
  if (
    lower.includes("ca-bien") ||
    lower.includes("cá biển") ||
    (lower.includes("cá") && !lower.includes("heo") && !lower.includes("voi") && !lower.includes("sụn"))
  ) {
    return "Marine Fishes";
  }
  if (lower.includes("cá sụn") || lower.includes("cartilage") || lower.includes("ca-sun")) {
    return "Cartilaginous Fishes";
  }
  if (
    lower.includes("dong-vat-co-vu") ||
    lower.includes("có vú") ||
    lower.includes("thú biển") ||
    lower.includes("mammal")
  ) {
    return "Marine Mammals";
  }
  if (lower.includes("bo-sat") || lower.includes("bò sát") || lower.includes("reptile")) {
    return "Marine Reptiles";
  }
  if (
    lower.includes("than-mem") ||
    lower.includes("thân mềm") ||
    lower.includes("khong-xuong-song") ||
    lower.includes("không xương sống") ||
    lower.includes("mollusk") ||
    lower.includes("invertebrate")
  ) {
    return "Mollusks & Invertebrates";
  }
  if (
    lower.includes("san-ho") ||
    lower.includes("san hô") ||
    lower.includes("thich-ty") ||
    lower.includes("thích ty") ||
    lower.includes("thực vật") ||
    lower.includes("coral") ||
    lower.includes("plant")
  ) {
    return "Corals & Marine Plants";
  }
  if (
    lower.includes("bien-sau") ||
    lower.includes("biển sâu") ||
    lower.includes("phát quang") ||
    lower.includes("deep sea") ||
    lower.includes("deep-sea")
  ) {
    return "Deep Sea Life";
  }
  if (lower.includes("da gai") || lower.includes("da-gai") || lower.includes("echinoderm")) {
    return "Echinoderms";
  }
  if (lower.includes("giáp xác") || lower.includes("giap-xac") || lower.includes("crustacean")) {
    return "Crustaceans";
  }
  if (lower.includes("phù du") || lower.includes("plankton")) {
    return "Plankton & Microbes";
  }
  return categoryViOrSlug;
}

// Bảng tra cứu tên tiếng Anh theo danh pháp khoa học và tên phổ biến
export const KNOWN_SPECIES_EN_NAMES = {
  "makaira mazara": "Indo-Pacific Blue Marlin",
  "makaira nigricans": "Atlantic Blue Marlin",
  "acropora millepora": "Staghorn Cluster Coral",
  "haliotis diversicolor": "Nine-Hole Abalone",
  "haliotis asinina": "Donkey's Ear Abalone",
  "gigantocypris agassizii": "Giant Pelagic Ostracod",
  "dugong dugon": "Dugong",
  "planktonic ecosystem": "Marine Plankton",
  "amphiprion ocellaris": "Ocellaris Clownfish",
  "chelonia mydas": "Green Sea Turtle",
  "carcharodon carcharias": "Great White Shark",
  "thunnus orientalis": "Pacific Bluefin Tuna",
  "rhincodon typus": "Whale Shark",
  "enteroctopus dofleini": "Giant Pacific Octopus",
  "tursiops truncatus": "Common Bottlenose Dolphin",
  "balaenoptera musculus": "Blue Whale",
  "nautilus pompilius": "Chambered Nautilus",
  "mobula birostris": "Oceanic Manta Ray",
  "galeocerdo cuvier": "Tiger Shark",
  "taeniura lymma": "Bluespotted Ribbontail Ray",
  "plectropomus leopardus": "Leopard Coral Grouper",
  "rhinecanthus aculeatus": "Lagoon Triggerfish",
  "caranx ignobilis": "Giant Trevally",
  "glaucus atlanticus": "Blue Dragon Sea Slug",
  "odontodactylus scyllarus": "Peacock Mantis Shrimp",
  "lysmata amboinensis": "Scarlet Skunk Cleaner Shrimp",
  "lagenodelphis hosei": "Fraser's Dolphin",
  "syringammina fragilissima": "Giant Xenophyophore",
  "bathyphysa conifera": "Flying Spaghetti Monster",
};

export function getLocalizedSpeciesName(species, language = "vi") {
  if (!species) return "";
  const nameVi = species.nameVi || species.commonName || "";
  if (language === "vi") return nameVi;

  // Ưu tiên tên tiếng Anh từ bảng species_translations (commonNameEn) hoặc nameEn (không chứa dấu tiếng Việt)
  const directEn = species.commonNameEn || species.nameEn;
  if (directEn && directEn !== nameVi && !VI_DIACRITIC_RE.test(directEn)) {
    return directEn;
  }

  // Tra cứu qua danh pháp khoa học
  const sciKey = (species.sciName || species.scientificName || "").toLowerCase().trim();
  if (sciKey && KNOWN_SPECIES_EN_NAMES[sciKey]) {
    return KNOWN_SPECIES_EN_NAMES[sciKey];
  }

  // Tra cứu qua slug hoặc id
  const slugKey = String(species.slug || species.id || "").toLowerCase();
  if (slugKey.includes("ca-co-xanh") || slugKey.includes("blue-marlin")) return "Indo-Pacific Blue Marlin";
  if (slugKey.includes("san-ho-canh")) return "Staghorn Cluster Coral";
  if (slugKey.includes("bao-ngu-chin-lo")) return "Nine-Hole Abalone";
  if (slugKey.includes("bao-ngu-vanh-dai")) return "Donkey's Ear Abalone";
  if (slugKey.includes("giap-xac-boi-khong-lo") || slugKey.includes("gigantocypris")) return "Giant Pelagic Ostracod";
  if (slugKey.includes("bo-bien") || slugKey.includes("dugong")) return "Dugong";
  if (slugKey.includes("phu-du") || slugKey.includes("plankton")) return "Marine Plankton";

  return species.scientificName || species.sciName || directEn || nameVi || "";
}


