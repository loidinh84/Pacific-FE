import { useState, useMemo } from "react";
import {
  Heart,
  Brain,
  Activity,
  Waves,
  Shield,
  Box,
  Sparkles,
  Compass,
  Info,
} from "lucide-react";
import { useLanguage } from "../../hooks/useLanguage";
import { Interactive3DAnatomyViewer } from "../../components/species/Interactive3DAnatomyViewer";

// Hồ sơ sinh lý học & cấu trúc giải phẫu học thuật tự nhiên, tinh gọn, không lạm dụng chữ hoa và từ trong ngoặc
function getSpeciesAnatomyProfile(species, isEn = false) {
  const L = (vi, en) => (isEn ? en : vi);
  const displayName = isEn
    ? species?.nameEn || species?.commonName || "Marine Creature"
    : species?.nameVi || species?.commonName || "Sinh vật biển";
  const name = (species?.nameVi || species?.commonName || "").toLowerCase();
  const cat = `${species?.category || ""} ${species?.categoryVi || ""} ${
    species?.taxonomy?.phylum || ""
  } ${species?.taxonomy?.class || ""} ${species?.taxonomy?.order || ""} ${
    species?.taxonomy?.family || ""
  }`.toLowerCase();
  const sciName = (species?.sciName || species?.scientificName || "").toLowerCase();

  // 1. Sinh vật đơn bào đáy thẳm & chuyên biệt vùng tối sâu
  if (
    name.includes("trùng") ||
    sciName.includes("syringammina") ||
    sciName.includes("foram") ||
    name.includes("đơn bào") ||
    cat.includes("foraminifera") ||
    cat.includes("xenophyophorea") ||
    cat.includes("biển sâu") ||
    cat.includes("sinh-vat-bien-sau") ||
    cat.includes("phát quang")
  ) {
    return {
      groupLabel: L("Sinh vật đơn bào & Đáy thẳm", "Unicellular & Abyssal Fauna"),
      metrics: [
        { label: L("Cấu trúc vỏ", "Test Structure"), value: L("Xi măng sinh học", "Biogenic Cement"), sub: L("Kết dính trầm tích đáy thẳm", "Agglutinated abyssal sediments"), color: "text-amber-400" },
        { label: L("Kích thước tế bào", "Cell Size"), value: L("Lên tới 20cm", "Up to 20 cm"), sub: L("Tế bào đơn khổng lồ đa nhân", "Giant multinucleate single cell"), color: "text-cyan-400" },
        { label: L("Áp suất chịu đựng", "Pressure Tolerance"), value: L("Hơn 600 atm", "Over 600 atm"), sub: L("Thích nghi đáy biển 3000-6000m", "Adapted to 3,000–6,000m depths"), color: "text-emerald-400" },
        { label: L("Phương thức ăn", "Feeding Mode"), value: L("Lọc tuyết biển", "Marine Snow Filter"), sub: L("Hấp thụ cặn hữu cơ chìm lắng", "Absorbs sinking organic detritus"), color: "text-indigo-400" },
      ],
      systems: [
        {
          id: "cellular",
          nameVi: "Cấu trúc tế bào đa nhân khổng lồ",
          nameEn: "Syncytial Giant Single Cell",
          icon: Activity,
          color: "cyan",
          headline: L(
            `${displayName} sở hữu mạng lưới tế bào chất phân nhánh và phát quang/chống áp suất đặc thù tầng sâu`,
            `${displayName} features a branching cytoplasmic network specialized for deep-sea pressure resistance and bioluminescence`
          ),
          details: [
            {
              title: L("Thích nghi áp suất thủy tĩnh", "Hydrostatic Pressure Adaptation"),
              desc: L(
                "Màng tế bào chứa tỷ lệ axit béo không bão hòa cao giúp giữ độ linh động của lớp kép lipid dưới áp suất hàng trăm atmosphere.",
                "Cell membranes contain high levels of unsaturated fatty acids to keep lipid bilayers fluid under hundreds of atmospheres of pressure."
              ),
            },
            {
              title: L("Cấu trúc vỏ & mô nâng đỡ", "Test & Support Matrix"),
              desc: L(
                "Tiết hợp chất hữu cơ kết dính khoáng vật đáy biển hoặc phát triển mô gelatin trong suốt để cân bằng lực ép từ cột nước sâu.",
                "Secretes organic cement binding seafloor minerals or forms translucent gelatinous tissues that equalize deep-water hydrostatic force."
              ),
            },
          ],
        },
        {
          id: "nutrition",
          nameVi: "Cơ chế bắt mồi tầng sâu",
          nameEn: "Abyssal Feeding Strategy",
          icon: Brain,
          color: "indigo",
          headline: L(
            "Tối ưu hóa tiêu hao năng lượng để săn mồi và lọc tuyết biển trong bóng tối vĩnh cửu",
            "Optimizes metabolic energy to ambush prey and capture marine snow in perpetual darkness"
          ),
          details: [
            {
              title: L("Lọc vụn hữu cơ hoặc bẫy phát quang", "Detritus Filtration & Bioluminescent Lures"),
              desc: L(
                "Tận dụng hạt cặn hữu cơ rơi từ tầng mặt (marine snow) hoặc ánh sáng sinh học luciferin để thu hút con mồi ít ỏi dưới đáy thẳm.",
                "Captures organic particles drifting from sunlit waters (marine snow) or uses luciferin bioluminescence to attract scarce deep-sea prey."
              ),
            },
            {
              title: L("Trao đổi chất chậm tiết kiệm năng lượng", "Ultra-Low Metabolic Rate"),
              desc: L(
                "Nhịp tim và tốc độ tiêu hóa duy trì ở mức cực thấp nhằm kéo dài thời gian tồn tại giữa những lần tìm thấy nguồn thức ăn.",
                "Maintains an extremely slow metabolic and digestive rate to survive long intervals between scarce feeding events."
              ),
            },
          ],
        },
      ],
    };
  }

  // 2. Sinh vật phù du, tảo & cỏ biển (Phù du / Thực vật thủy sinh)
  if (
    sciName.includes("plankton") ||
    name.includes("phù du") ||
    name.includes("cỏ biển") ||
    name.includes("rong ") ||
    name.includes("tảo") ||
    cat.includes("copepoda") ||
    cat.includes("halophila")
  ) {
    return {
      groupLabel: L("Sinh vật phù du & Thực vật biển", "Plankton & Marine Flora"),
      metrics: [
        { label: L("Tầng hoạt động", "Active Zone"), value: species?.depth || "0 - 100m", sub: L("Vùng ngập nắng giàu ánh sáng", "Sunlit photic layer"), color: "text-cyan-400" },
        { label: L("Giọt dầu nổi", "Buoyancy Lipids"), value: L("Lipid sinh học", "Biogenic Lipids"), sub: L("Giữ cơ thể lơ lửng theo hải lưu", "Maintains suspension in currents"), color: "text-amber-400" },
        { label: L("Vai trò oxy", "Primary Role"), value: L("Quang hợp & Sơ cấp", "Photosynthetic Base"), sub: L("Nền tảng lưới thức ăn đại dương", "Foundation of marine food webs"), color: "text-emerald-400" },
        { label: L("Chu kỳ sinh học", "Diel Cycle"), value: L("Di cư ngày - đêm", "Diel Vertical Migration"), sub: L("Trồi lên mặt nước vào ban đêm", "Ascends toward surface at night"), color: "text-indigo-400" },
      ],
      systems: [
        {
          id: "buoyancy-oil",
          nameVi: "Cấu trúc nổi & lơ lửng theo dòng",
          nameEn: "Planktonic Buoyancy & Drifting",
          icon: Waves,
          color: "cyan",
          headline: L(
            `${displayName} tích trữ giọt lipid và tăng diện tích tiếp xúc vi mô để hạn chế chìm xuống đáy biển`,
            `${displayName} stores lipid droplets and maximizes microscopic surface area to resist sinking`
          ),
          details: [
            {
              title: L("Gai phụ & bề mặt giảm tốc chìm", "Drag-Increasing Spines & Appendages"),
              desc: L(
                "Các nhánh râu hoặc gai vỏ vi mô tạo lực cản nhớt trong nước biển, giữ cơ thể lơ lửng ổn định ở tầng mặt giàu ánh sáng.",
                "Microscopic spines and antennae increase viscous drag in seawater, keeping organisms suspended within sunlit surface layers."
              ),
            },
            {
              title: L("Tích trữ giọt dầu năng lượng", "Energy-Rich Lipid Droplets"),
              desc: L(
                "Giọt lipid nhẹ hơn nước vừa giúp điều chỉnh độ nổi vừa đóng vai trò nguồn dự trữ dinh dưỡng cho mắt xích cá nhỏ phía trên.",
                "Low-density lipid droplets both regulate buoyancy and serve as high-energy nutrition for small planktivorous fish."
              ),
            },
          ],
        },
        {
          id: "primary-chain",
          nameVi: "Trao đổi khí & chuỗi thức ăn sơ cấp",
          nameEn: "Primary Production & Trophic Transfer",
          icon: Sparkles,
          color: "emerald",
          headline: L(
            "Hấp thụ trực tiếp khoáng chất và truyền năng lượng mặt trời vào toàn bộ hệ sinh thái biển",
            "Directly absorbs dissolved nutrients and channels solar energy into the entire marine ecosystem"
          ),
          details: [
            {
              title: L("Trao đổi chất qua bề mặt cơ thể", "Direct Surface Diffusion"),
              desc: L(
                "Kích thước siêu nhỏ cho phép oxy và chất dinh dưỡng khuếch tán trực tiếp qua thành tế bào/vỏ mỏng mà không cần hệ hô hấp phức tạp.",
                "Microscopic scale allows oxygen and dissolved nutrients to diffuse directly across thin walls without specialized lungs or gills."
              ),
            },
            {
              title: L("Bơm sinh học carbon (Biological Pump)", "Ocean Biological Carbon Pump"),
              desc: L(
                "Chuyển hóa CO2 hòa tan thành sinh khối hữu cơ và lắng đọng carbon xuống tầng đáy khi hoàn tất vòng đời ngắn ngủi.",
                "Converts dissolved CO2 into organic biomass and sequesters carbon toward the seafloor at the end of its rapid life cycle."
              ),
            },
          ],
        },
      ],
    };
  }

  // 3. Ngành Da gai (Echinodermata: Sao biển, Cầu gai, Hải sâm)
  if (
    cat.includes("echinodermata") ||
    cat.includes("asteroidea") ||
    cat.includes("echinoidea") ||
    cat.includes("holothuroidea") ||
    cat.includes("valvatida") ||
    name.includes("sao biển") ||
    name.includes("cầu gai") ||
    name.includes("nhum") ||
    name.includes("hải sâm") ||
    sciName.includes("acanthaster")
  ) {
    return {
      groupLabel: L("Động vật Da gai", "Echinoderms"),
      metrics: [
        { label: L("Hệ vận động", "Locomotion"), value: L("Ống nước thủy lực", "Hydraulic Tube Feet"), sub: L("Hàng trăm chân ống co giãn nhịp nhàng", "Hundreds of synchronized hydraulic podia"), color: "text-cyan-400" },
        { label: L("Đối xứng cơ thể", "Body Symmetry"), value: L("Ngũ tia (5+ cánh)", "Pentaradial (5+ arms)"), sub: L("Cấu trúc tỏa tròn thích nghi đáy biển", "Radial architecture adapted to reefs"), color: "text-indigo-400" },
        { label: L("Tái sinh mô", "Regeneration"), value: L("Phục hồi hoàn chỉnh", "Full Limb Recovery"), sub: L("Tái tạo cánh tay bị tổn thương", "Regenerates damaged arms and tissues"), color: "text-emerald-400" },
        { label: L("Tự vệ hóa học", "Chemical Defense"), value: L("Gai canxi & Saponin", "Spines & Saponins"), sub: L("Xua đuổi kẻ săn mồi trên rạn đá", "Deters reef predators effectively"), color: "text-rose-400" },
      ],
      systems: [
        {
          id: "water-vascular",
          nameVi: "Hệ mạch nước & chân ống thủy lực",
          nameEn: "Water Vascular System & Tube Feet",
          icon: Waves,
          color: "cyan",
          headline: L(
            `${displayName} không dùng máu mà bơm nước biển qua hệ thống ống dẫn thủy lực để di chuyển và bám chặt vào đá ngầm`,
            `${displayName} pumps seawater through a hydraulic canal network to crawl and anchor firmly onto rocky reefs`
          ),
          details: [
            {
              title: L("Tấm sàng hút nước (Madreporite)", "Sieve Plate (Madreporite)"),
              desc: L(
                "Nước biển được lọc qua tấm sàng đá vôi trên mặt lưng, đi vào vòng ống trung tâm và phân nhánh ra từng cánh tay.",
                "Seawater enters through a porous calcareous dorsal plate, flowing into the ring canal and branching radial canals in each arm."
              ),
            },
            {
              title: L("Hàng trăm chân ống giác bám", "Hydraulic Tube Feet"),
              desc: L(
                "Mỗi chân ống hoạt động nhờ thay đổi áp suất nước trong bầu cơ, vừa giúp bám chắc trước sóng mạnh vừa mở vỏ con mồi.",
                "Each tube foot extends and grips via muscular ampulla water pressure, resisting wave surge and prying open shelled prey."
              ),
            },
          ],
        },
        {
          id: "feeding-regen",
          nameVi: "Cơ chế tiêu hóa & tái sinh mô",
          nameEn: "External Digestion & Tissue Regeneration",
          icon: Activity,
          color: "emerald",
          headline: L(
            "Khả năng lộn dạ dày tiêu hóa ngoài cơ thể và tự tái tạo các phần chi bị mất",
            "Capable of everting its stomach for external digestion and fully regenerating lost limbs"
          ),
          details: [
            {
              title: L("Tiêu hóa ngoài trực tiếp", "Eversible Stomach Digestion"),
              desc: L(
                "Một số loài da gai có thể lộn túi dạ dày mỏng ra ngoài miệng, tiết enzyme phân hủy mô mềm của san hô hoặc thân mềm rồi mới hấp thụ.",
                "Many echinoderms evert a thin cardiac stomach to secrete digestive enzymes directly onto coral polyps or bivalve tissues before absorption."
              ),
            },
            {
              title: L("Tái sinh tế bào gốc mạnh mẽ", "Stem-Cell Tissue Regeneration"),
              desc: L(
                "Nếu mất một cánh tay khi tự vệ, vòng thần kinh trung tâm kích hoạt phân chia tế bào để mọc lại hoàn chỉnh phần cơ thể đã mất.",
                "When an arm is severed in defense, the central nerve ring triggers rapid cellular proliferation to regrow the complete limb."
              ),
            },
          ],
        },
        {
          id: "armor-defense",
          nameVi: "Bộ xương đá vôi & gai độc tự vệ",
          nameEn: "Calcareous Ossicles & Saponin Defense",
          icon: Shield,
          color: "rose",
          headline: L(
            "Các mảnh xương canxi dưới lớp biểu bì kết hợp hợp chất saponin chống kẻ săn mồi",
            "Subdermal calcium carbonate ossicles paired with toxic saponins deter marine predators"
          ),
          details: [
            {
              title: L("Khung mảnh đá vôi linh hoạt", "Mutable Calcareous Endoskeleton"),
              desc: L(
                "Bên dưới lớp da là hàng ngàn mảnh CaCO3 đan xen bằng sợi collagen đặc biệt có thể chuyển từ mềm dẻo sang cứng cáp tức thì.",
                "Beneath the dermis lie thousands of CaCO3 ossicles linked by catch-collagen fibers that switch rapidly from flexible to rigid."
              ),
            },
            {
              title: L("Gai sắc và hợp chất saponin", "Venomous Spines & Saponins"),
              desc: L(
                "Ở các loài như sao biển gai hay cầu gai, gai canxi phủ chất nhầy chứa saponin gây sưng đau và răn đe cá săn mồi rạn san hô.",
                "In species like crown-of-thorns starfish and urchins, calcareous spines carry saponin-rich mucus that painfully deters reef predators."
              ),
            },
          ],
        },
      ],
    };
  }

  // 4. Giáp xác & Chân khớp biển (Crustacea: Tôm, Cua, Ghẹ, Bọ biển, Sam biển)
  if (
    cat.includes("malacostraca") ||
    cat.includes("arthropoda") ||
    cat.includes("decapoda") ||
    cat.includes("stomatopoda") ||
    cat.includes("xiphosura") ||
    name.includes("tôm") ||
    name.includes("cua") ||
    name.includes("ghẹ") ||
    name.includes("bọ biển") ||
    name.includes("sam biển") ||
    name.includes("so biển") ||
    sciName.includes("portunus") ||
    sciName.includes("panulirus") ||
    sciName.includes("charybdis")
  ) {
    return {
      groupLabel: L("Giáp xác & Chân khớp biển", "Crustaceans & Marine Arthropods"),
      metrics: [
        { label: L("Bộ xương ngoài", "Exoskeleton"), value: L("Chitin khoáng hóa", "Calcified Chitin"), sub: L("Giáp canxi cứng bảo vệ nội quan", "Rigid mineralized armor shielding organs"), color: "text-amber-400" },
        { label: L("Tăng trưởng", "Growth Cycle"), value: L("Lột xác định kỳ", "Periodic Molting"), sub: L("Thay lớp vỏ cũ để lớn lên theo chu kỳ", "Sheds rigid shell to expand body size"), color: "text-cyan-400" },
        { label: L("Hô hấp dưới nước", "Respiration"), value: L("Mang lá trong khoang", "Branchial Chamber Gills"), sub: L("Luân chuyển dòng nước giàu oxy", "Pumps oxygenated seawater across gills"), color: "text-emerald-400" },
        { label: L("Thị giác & râu", "Vision & Antennae"), value: L("Mắt kép & Thụ thể mùi", "Compound Eyes & Feelers"), sub: L("Nhận diện hóa chất và chuyển động 360°", "Detects chemical cues and 360° motion"), color: "text-indigo-400" },
      ],
      systems: [
        {
          id: "exoskeleton",
          nameVi: "Giáp ngoài kitin & chu kỳ lột xác",
          nameEn: "Calcified Chitin Exoskeleton & Molting",
          icon: Shield,
          color: "amber",
          headline: L(
            `${displayName} được bao bọc bởi bộ giáp kitin tẩm muối canxi vừa chống áp lực vừa bảo vệ trước kẻ săn mồi`,
            `${displayName} is armored in calcified chitin that resists hydrostatic pressure and shields against predators`
          ),
          details: [
            {
              title: L("Lột xác để tăng kích thước", "Hormonal Ecdysis (Molting)"),
              desc: L(
                "Do lớp giáp ngoài không tự giãn nở, cá thể tiết hormone ecdysteroid tách bỏ vỏ cũ, hút nước làm phồng mô mềm rồi kết cứng vỏ mới trong vài ngày.",
                "Because the rigid cuticle cannot expand, ecdysteroid hormones trigger shedding of the old shell before absorbing water and hardening a larger carapace."
              ),
            },
            {
              title: L("Khớp chi & càng chuyên hóa", "Articulated Limbs & Chelipeds"),
              desc: L(
                "Các đốt chân có khớp bản lề cơ học tối ưu lực kẹp của đôi càng, giúp nghiền vỏ hai mảnh vỏ hoặc đào hang trú ẩn.",
                "Hinged appendage joints maximize claw leverage for crushing bivalve shells, foraging, or excavating seabed burrows."
              ),
            },
          ],
        },
        {
          id: "gills-sensory",
          nameVi: "Mang lá kép & râu cảm giác hóa học",
          nameEn: "Branchial Gills & Chemosensory Antennae",
          icon: Activity,
          color: "cyan",
          headline: L(
            "Hệ mang ẩn dưới mai ngực kết hợp râu dài dò tín hiệu hóa học trong bùn cát",
            "Protected branchial gills paired with long chemosensory antennae scan seabed sediments"
          ),
          details: [
            {
              title: L("Tuần hoàn hở với hemocyanin", "Open Hemocyanin Circulation"),
              desc: L(
                "Tim nằm ở mặt lưng đẩy huyết tương chứa đồng đi qua khoang mang dưới giáp ngực để trao đổi oxy liên tục.",
                "A dorsal heart circulates copper-based hemocyanin hemolymph through gill chambers tucked safely beneath the carapace."
              ),
            },
            {
              title: L("Mắt kép trên cuống di động", "Stalked Compound Eyes"),
              desc: L(
                "Hàng trăm ống kính nhỏ (ommatidia) gắn trên cuống xoay giúp phát hiện chuyển động của con mồi hoặc kẻ thù ở nhiều góc khuất.",
                "Hundreds of ommatidia mounted on mobile eyestalks provide wide-angle motion detection across reef crevices."
              ),
            },
          ],
        },
      ],
    };
  }

  // 5. Phân loại thân mềm (Mollusca: Bạch tuộc, Mực, Ốc, Sò, Trai, Điệp)
  if (
    cat.includes("mollusca") ||
    cat.includes("cephalopoda") ||
    cat.includes("bivalvia") ||
    cat.includes("gastropoda") ||
    name.includes("bạch tuộc") ||
    name.includes("mực") ||
    name.includes("ốc") ||
    name.includes("trai") ||
    name.includes("sò") ||
    name.includes("điệp") ||
    name.includes("tu hài") ||
    sciName.includes("octopus") ||
    sciName.includes("enteroctopus") ||
    sciName.includes("loligo")
  ) {
    const isShelled =
      cat.includes("bivalvia") ||
      cat.includes("gastropoda") ||
      name.includes("ốc") ||
      name.includes("sò") ||
      name.includes("trai") ||
      name.includes("điệp") ||
      name.includes("tu hài");

    if (isShelled) {
      return {
        groupLabel: L("Thân mềm có vỏ (Ốc & Hai mảnh vỏ)", "Shelled Mollusks (Gastropods & Bivalves)"),
        metrics: [
          { label: L("Áo & Lớp vỏ", "Mantle & Shell"), value: "Aragonite CaCO3", sub: L("Màng áo tiết khoáng tạo vỏ xoắn hoặc hai mảnh", "Mantle secretes spiral or bivalve shell"), color: "text-amber-400" },
          { label: L("Lớp xà cừ", "Nacre Layer"), value: L("Phản xạ ngọc", "Iridescent Nacre"), sub: L("Bảo vệ mô mềm trước dị vật và ký sinh", "Shields soft tissues from irritants"), color: "text-cyan-400" },
          { label: L("Cơ khép / Chân cơ", "Adductor & Foot"), value: L("Áp lực thủy lực", "Hydraulic Muscle"), sub: L("Đào cát vùi thân hoặc bám chắc vào đá", "Burrows into sand or clings to rock"), color: "text-emerald-400" },
          { label: L("Dinh dưỡng", "Feeding"), value: L("Lọc phù du / Lưỡi gai", "Filter / Radula"), sub: L("Tùy biến theo tập tính ăn lọc hay gặm tảo", "Adapted to filter-feeding or algal grazing"), color: "text-indigo-400" },
        ],
        systems: [
          {
            id: "mantle-shell",
            nameVi: "Màng áo & cấu trúc vỏ đá vôi",
            nameEn: "Mantle & Calcareous Shell",
            icon: Shield,
            color: "amber",
            headline: L(
              `${displayName} sở hữu màng áo chuyên biệt liên tục bồi đắp tinh thể canxi cacbonat theo độ tuổi`,
              `${displayName} features a specialized mantle that continuously deposits layered calcium carbonate crystals as it grows`
            ),
            details: [
              {
                title: L("Hai hoặc một mảnh vỏ bảo vệ", "Multi-Layer Protective Shell"),
                desc: L(
                  "Cấu trúc nhiều lớp gồm màng sừng chống ăn mòn axit nhẹ bên ngoài, lớp lăng trụ chịu lực ở giữa và lớp xà cừ mịn bên trong.",
                  "Combines an acid-resistant outer periostracum, a load-bearing prismatic core, and a smooth inner nacreous layer."
                ),
              },
              {
                title: L("Ống hút siphon & chân rìu đào cát", "Siphon & Burrowing Muscular Foot"),
                desc: L(
                  "Chân cơ bơm máu trương nở giúp vùi sâu xuống nền cát triều cường, để lộ ống siphon hút nước lọc phù du và hô hấp.",
                  "A blood-inflated muscular foot anchors deep into tidal sand while siphons draw oxygenated, plankton-rich water."
                ),
              },
            ],
          },
          {
            id: "filter-gills",
            nameVi: "Lọc sinh học & làm sạch vùng nước",
            nameEn: "Bio-Filtration & Ctenidia Gills",
            icon: Waves,
            color: "emerald",
            headline: L(
              "Hệ mang có lông rung tạo dòng chảy vừa trao đổi oxy vừa giữ lại vi tảo dinh dưỡng",
              "Ciliated gill filaments pump water simultaneously for gas exchange and microalgae capture"
            ),
            details: [
              {
                title: L("Lọc hàng chục lít nước mỗi ngày", "Natural Coastal Bio-Filter"),
                desc: L(
                  "Đóng góp vai trò bộ lọc tự nhiên giúp cải thiện độ trong và cân bằng phù du tại các vùng đầm phá ven biển.",
                  "Filters dozens of liters daily, improving coastal water clarity and stabilizing lagoon plankton communities."
                ),
              },
              {
                title: L("Phản xạ đóng kín khi gặp hiểm nguy", "Rapid Closure Reflex"),
                desc: L(
                  "Cơ khép vỏ hoặc nắp sừng (operculum) đóng chặt tức thời khi phát hiện dao động ánh sáng hoặc hóa chất từ kẻ săn mồi.",
                  "Adductor muscles or a tough operculum seal shut instantly upon sensing shadows or predator chemical cues."
                ),
              },
            ],
          },
        ],
      };
    }

    return {
      groupLabel: L("Động vật thân mềm Chân đầu", "Cephalopods"),
      metrics: [
        { label: L("Số lượng tim", "Hearts"), value: L("3 trái tim", "3 Hearts"), sub: L("2 tim mang và 1 tim chính", "2 branchial + 1 systemic heart"), color: "text-rose-400" },
        { label: L("Mạng lưới nơ-ron", "Neural Network"), value: L("500 triệu", "500 Million"), sub: L("2/3 phân bố ở 8 xúc tu", "Two-thirds distributed across arms"), color: "text-cyan-400" },
        { label: L("Sắc tố da", "Camouflage"), value: L("0.2 giây", "0.2 Seconds"), sub: L("Tốc độ biến hình ngụy trang", "Instant chromatophore shift"), color: "text-amber-400" },
        { label: L("Áp suất chịu đựng", "Pressure Limit"), value: L("Hơn 150 atm", "Over 150 atm"), sub: L("Cơ thể hoàn toàn không xương", "Completely boneless flexible body"), color: "text-emerald-400" },
      ],
      systems: [
        {
          id: "circulatory",
          nameVi: "Hệ tuần hoàn & 3 trái tim",
          nameEn: "Circulatory System & 3 Hearts",
          icon: Heart,
          color: "rose",
          headline: L(
            "Hệ thống bơm máu áp lực kép với máu màu xanh lam chứa sắc tố đồng hemocyanin",
            "Dual-pressure circulation powered by copper-rich blue hemocyanin blood"
          ),
          details: [
            {
              title: L("Cấu trúc 3 quả tim riêng biệt", "Three Specialized Hearts"),
              desc: L(
                "Hai quả tim mang chuyên trách bơm máu nghèo oxy qua các lá mang để hấp thụ oxy hòa tan; sau đó quả tim chính sẽ đẩy máu giàu oxy nuôi toàn bộ mô cơ thể.",
                "Two branchial hearts drive deoxygenated blood across the gills while one systemic heart delivers oxygenated blood throughout the body."
              ),
            },
            {
              title: L("Máu xanh lam chứa hemocyanin", "Copper-Based Blue Hemocyanin"),
              desc: L(
                "Khác với huyết sắc tố sắt màu đỏ ở động vật có xương sống, máu loài này chứa protein gốc đồng hemocyanin với hiệu suất vận chuyển oxy vượt trội trong môi trường nước lạnh và áp suất cao dưới đáy biển sâu.",
                "Unlike iron-based hemoglobin in vertebrates, copper-based hemocyanin transports oxygen far more efficiently in cold, low-oxygen deep waters."
              ),
            },
            {
              title: L("Ngừng tim khi bơi nhanh", "Jet-Swimming Cardiac Pause"),
              desc: L(
                "Khi bơi phản lực tốc độ cao, quả tim chính tạm ngừng co bóp để tối ưu áp suất, khiến loài này dễ kiệt sức nếu phải duy trì tốc độ cao liên tục trong thời gian dài.",
                "During high-speed jet propulsion, the systemic heart briefly pauses, explaining why cephalopods prefer crawling over prolonged sprints."
              ),
            },
          ],
        },
        {
          id: "nervous",
          nameVi: "Hệ thần kinh & 9 bộ não",
          nameEn: "Nervous System & Distributed Ganglia",
          icon: Brain,
          color: "cyan",
          headline: L(
            "Mạng lưới trí tuệ phân tán linh hoạt với khả năng phối hợp độc lập từng cánh tay",
            "Decentralized neural architecture enabling autonomous coordination across every arm"
          ),
          details: [
            {
              title: L("Não bộ trung tâm bao quanh thực quản", "Central Donut-Shaped Brain"),
              desc: L(
                "Bộ não chính chịu trách nhiệm xử lý thông tin cấp cao, trí nhớ dài hạn và quyết định các hành vi phức tạp như giải mê cung và sử dụng công cụ.",
                "The central brain governs learning, long-term memory, spatial navigation, puzzle solving, and strategic tool use."
              ),
            },
            {
              title: L("8 hạch thần kinh độc lập ở xúc tu", "Autonomous Arm Ganglia"),
              desc: L(
                "Mỗi cánh tay sở hữu một cụm hạch thần kinh riêng biệt, cho phép xúc tu tự do luồn lách, nếm mùi vị và kiểm tra con mồi mà không cần chờ lệnh từ não trung ương.",
                "Each arm contains its own nerve cluster, allowing it to explore crevices, taste chemicals, and manipulate prey semi-independently."
              ),
            },
            {
              title: L("Hàng ngàn giác hút đa cảm giác", "Multisensory Suction Cups"),
              desc: L(
                "Hơn 2.000 giác hút trên cánh tay được trang bị hàng triệu thụ thể hóa học để nếm và thụ thể cơ học để cảm nhận bề mặt, giúp nhận biết con mồi ngay trong bóng tối tuyệt đối.",
                "Over 2,000 suckers packed with chemoreceptors and mechanoreceptors taste and feel hidden prey even in pitch darkness."
              ),
            },
          ],
        },
        {
          id: "camouflage",
          nameVi: "Ngụy trang & tế bào sắc tố",
          nameEn: "Camouflage & Chromatophores",
          icon: Sparkles,
          color: "amber",
          headline: L(
            "Kỹ thuật tàng hình sinh học tức thời thông qua điều khiển xung thần kinh trực tiếp",
            "Instant biological stealth controlled directly by rapid neuromuscular nerve impulses"
          ),
          details: [
            {
              title: L("Tế bào sắc tố chromatophore", "Neurally Controlled Chromatophores"),
              desc: L(
                "Hàng triệu túi sắc tố co giãn dưới da được kết nối trực tiếp với các bó cơ vi mô do não bộ điều khiển, có thể giãn nở hoặc co rút trong tích tắc để tái hiện màu sắc môi trường xung quanh.",
                "Millions of elastic pigment sacs wired directly to radial micro-muscles expand or contract within milliseconds to match nearby reef patterns."
              ),
            },
            {
              title: L("Lớp phản xạ ánh sáng chuyên sâu", "Iridophores & Leucophores"),
              desc: L(
                "Các tầng tế bào nằm sâu dưới lớp da phản chiếu ánh sáng và tán xạ ánh sáng trắng ngọc trai, giúp hòa trộn hoàn hảo với rạn san hô, sỏi đá hoặc rong biển.",
                "Deeper reflective skin layers scatter ambient light and iridescent tones to blend seamlessly against coral, gravel, or kelp."
              ),
            },
            {
              title: L("Túi mực phòng thủ chứa enzyme tyrosinase", "Defensive Ink Sac & Tyrosinase"),
              desc: L(
                "Túi mực chứa melanin đậm đặc kết hợp enzyme làm tê liệt khứu giác của kẻ săn mồi, tạo ra đám mây đen đánh lạc hướng để đào thoát an toàn.",
                "Melanin-rich ink laced with tyrosinase temporarily disrupts predator olfaction while creating a visual decoy cloud for escape."
              ),
            },
          ],
        },
        {
          id: "locomotion",
          nameVi: "Áp suất & vận động siphon",
          nameEn: "Hydrodynamics & Siphon Jet Propulsion",
          icon: Waves,
          color: "emerald",
          headline: L(
            "Cơ thể hoàn toàn không xương cho phép biến dạng linh hoạt và phản lực nước cực mạnh",
            "A completely boneless hydrostatic body allows extreme flexibility and explosive jet propulsion"
          ),
          details: [
            {
              title: L("Thân mềm không có khung xương", "Boneless Hydrostatic Body"),
              desc: L(
                "Bộ phận cứng duy nhất là chiếc mỏ chitin sắc bén như mỏ vẹt. Nhờ đó, sinh vật có thể luồn lách qua bất kỳ khe nứt đá ngầm nào có kích thước lớn hơn nhãn cầu mắt.",
                "With only a parrot-like chitinous beak as a rigid structure, it can squeeze through any reef crevice wider than its beak."
              ),
            },
            {
              title: L("Cơ chế phản lực qua ống siphon", "Directional Siphon Jetting"),
              desc: L(
                "Hút nước biển vào khoang áo rồi co bóp cơ bắp cực mạnh tống nước ra qua ống siphon định hướng, tạo lực đẩy đưa cơ thể lao vút về phía trước với gia tốc lớn.",
                "Draws seawater into the mantle cavity and expels it forcefully through a steerable siphon for rapid burst acceleration."
              ),
            },
            {
              title: L("Khả năng chống chịu áp suất biển sâu", "Deep-Sea Pressure Equilibrium"),
              desc: L(
                "Không sở hữu bóng khí hay xoang kín chứa khí, các mô tế bào lỏng cân bằng áp suất tự nhiên với nước biển xung quanh, giúp sinh vật lặn sâu mà không gặp chấn thương áp lực.",
                "Lacking air-filled swim bladders or gas cavities, fluid-filled tissues equalize pressure naturally during deep descents."
              ),
            },
          ],
        },
      ],
    };
  }

  // 6. Phân loại động vật có vú biển
  if (
    cat.includes("mammal") ||
    cat.includes("mammalia") ||
    cat.includes("dong-vat-co-vu-bien") ||
    cat.includes("vú") ||
    cat.includes("cetacea") ||
    cat.includes("delphinidae") ||
    cat.includes("sirenia") ||
    name.includes("cá voi") ||
    name.includes("cá heo") ||
    name.includes("dugong") ||
    name.includes("bò biển") ||
    name.includes("dolphin") ||
    name.includes("whale") ||
    sciName.includes("delphinus") ||
    sciName.includes("lagenodelphis") ||
    sciName.includes("stenella") ||
    sciName.includes("tursiops") ||
    sciName.includes("sousa") ||
    sciName.includes("orca") ||
    sciName.includes("balaenoptera") ||
    sciName.includes("megaptera")
  ) {
    return {
      groupLabel: isEn ? "Marine Mammals" : "Động vật có vú biển",
      metrics: [
        { label: isEn ? "Max Breath-Hold" : "Nín thở tối đa", value: isEn ? "60 - 90 mins" : "60 - 90 phút", sub: isEn ? "Muscle myoglobin oxygen load" : "Dung tích nạp oxy trong cơ bắp", color: "text-cyan-400" },
        { label: isEn ? "Blubber Layer" : "Lớp mỡ dưới da", value: "15 - 30 cm", sub: isEn ? "Thermal insulation & energy store" : "Cách nhiệt và tích trữ năng lượng", color: "text-amber-400" },
        { label: isEn ? "Biosonar Frequency" : "Định vị âm thanh", value: isEn ? "Over 150 kHz" : "Hơn 150 kHz", sub: isEn ? "Ultrasonic echolocation beam" : "Sóng siêu âm qua khối mỡ trán", color: "text-indigo-400" },
        { label: isEn ? "Lung Exchange" : "Dung tích phổi", value: isEn ? "90% capacity" : "90% dung tích", sub: isEn ? "Gas exchange efficiency per breath" : "Hiệu suất trao đổi khí mỗi lần thở", color: "text-emerald-400" },
      ],
      systems: [
        {
          id: "respiratory",
          nameVi: "Hệ hô hấp & cơ chế lặn sâu",
          nameEn: "Respiratory & Deep-Dive Adaptation",
          icon: Activity,
          color: "cyan",
          headline: L(
            "Khả năng tích trữ oxy cực đại trong cơ bắp nhờ myoglobin và cơ chế co xẹp phổi an toàn",
            "Maximizes muscle oxygen storage via myoglobin and safely collapses lungs during deep dives"
          ),
          details: [
            {
              title: L("Hàm lượng myoglobin kỷ lục", "Record Muscle Myoglobin"),
              desc: L(
                "Động vật có vú biển nén lượng lớn oxy trực tiếp vào các sợi cơ sẫm màu nhờ nồng độ myoglobin cao, giúp duy trì hoạt động trong thời gian dài dưới nước sâu.",
                "Marine mammals pack massive oxygen reserves directly into dark muscle fibers using dense myoglobin for prolonged underwater endurance."
              ),
            },
            {
              title: L("Cơ chế co xẹp lồng ngực tự nhiên", "Collapsible Thoracic Cage"),
              desc: L(
                "Khi lặn xuống độ sâu lớn, xương sườn mềm uốn cong giúp phổi co xẹp tự nhiên để đẩy khí nitơ ra đường dẫn khí cứng, ngăn ngừa hội chứng giảm áp khi trồi lên mặt nước.",
                "Flexible ribs let lungs safely collapse at depth, pushing nitrogen into rigid airways to prevent decompression sickness on ascent."
              ),
            },
            {
              title: L("Phản xạ làm chậm nhịp tim", "Mammalian Dive Reflex (Bradycardia)"),
              desc: L(
                "Khi lặn xuống nước lạnh, nhịp tim lập tức giảm từ 60 nhịp mỗi phút xuống chỉ còn 4 đến 8 nhịp mỗi phút, dồn máu nuôi não và tim để tiết kiệm năng lượng tối đa.",
                "Heart rate drops sharply from 60 bpm to 4–8 bpm during cold dives, prioritizing oxygen delivery to the brain and heart."
              ),
            },
          ],
        },
        {
          id: "echolocation",
          nameVi: "Định vị sóng âm sinh học",
          nameEn: "Biosonar & Sensory Navigation",
          icon: Brain,
          color: "indigo",
          headline: L(
            "Hệ thống định vị âm thanh độ phân giải cao xuyên thấu bóng tối đại dương",
            "High-resolution acoustic echolocation piercing dark or turbid ocean waters"
          ),
          details: [
            {
              title: L("Khối mỡ hội tụ âm trên trán", "Acoustic Melon Lens"),
              desc: L(
                "Khối mỡ chuyên biệt nằm ở trán đóng vai trò như thấu kính âm học, tập trung và hội tụ các chùm sóng siêu âm phát ra từ các nếp gấp thanh quản.",
                "A specialized fatty melon in the forehead acts as an acoustic lens focusing ultrasonic clicks generated by nasal phonic lips."
              ),
            },
            {
              title: L("Thu nhận sóng dội qua xương hàm dưới", "Mandibular Echo Reception"),
              desc: L(
                "Sóng âm phản xạ từ con mồi hoặc địa hình đáy biển được truyền qua khoang mỡ trong xương hàm dưới về tai trong, giúp não bộ dựng bản đồ không gian chuẩn xác.",
                "Returning echoes travel through fat-filled channels in the lower jaw directly to the inner ear, mapping prey and seafloor terrain in 3D."
              ),
            },
          ],
        },
        {
          id: "thermal",
          nameVi: "Lớp mỡ cách nhiệt & điều nhiệt",
          nameEn: "Insulation Layer & Thermoregulation",
          icon: Shield,
          color: "amber",
          headline: L(
            "Lớp mỡ dày giữ ấm cốt lõi cơ thể trong làn nước biển băng giá",
            "Thick vascularized blubber maintains core body warmth across frigid pelagic waters"
          ),
          details: [
            {
              title: L("Lớp mỡ cách nhiệt dày hàng chục centimet", "Dense Insulating Blubber"),
              desc: L(
                "Mạng lưới sợi collagen đan xen tế bào mỡ bão hòa tạo thành lớp chắn nhiệt, đồng thời đóng vai trò là kho dự trữ năng lượng cho các chuyến di cư xa.",
                "Collagen-reinforced adipose tissue forms an effective thermal shield while storing energy for transoceanic migrations."
              ),
            },
            {
              title: L("Mạch máu trao đổi nhiệt ngược dòng", "Counter-Current Heat Exchangers"),
              desc: L(
                "Máu ấm từ tim truyền nhiệt trực tiếp cho máu lạnh quay về từ vây bơi, ngăn ngừa hiện tượng mất nhiệt cốt lõi khi bơi qua các vùng nước lạnh.",
                "Warm arterial blood transfers heat directly to returning cold venous blood near flippers, minimizing core thermal loss."
              ),
            },
          ],
        },
      ],
    };
  }

  // 7. Phân loại cá sụn (Cá mập, Cá đuối, Cá nhám — đặt TRƯỚC cá xương)
  if (
    cat.includes("sụn") ||
    cat.includes("elasmobranchii") ||
    cat.includes("chondrichthyes") ||
    name.includes("cá mập") ||
    name.includes("cá đuối") ||
    name.includes("cá nhám") ||
    sciName.includes("carcharodon") ||
    sciName.includes("rhincodon") ||
    sciName.includes("taeniura") ||
    sciName.includes("mobula")
  ) {
    return {
      groupLabel: L("Cá sụn biển", "Cartilaginous Fishes (Elasmobranchii)"),
      metrics: [
        { label: L("Cảm ứng điện trường", "Electroreception"), value: "Ampullae of Lorenzini", sub: L("Phát hiện nhịp tim con mồi dưới cát", "Detects prey heartbeats beneath sand"), color: "text-amber-400" },
        { label: L("Khung xương sụn", "Skeleton"), value: L("100% sụn mềm", "100% Cartilage"), sub: L("Nhẹ và linh hoạt hơn xương cứng", "Lighter and more flexible than bone"), color: "text-cyan-400" },
        { label: L("Kiểm soát độ nổi", "Buoyancy Control"), value: L("Gan giàu dầu squalene", "Squalene-Rich Liver"), sub: L("Không có bóng khí như cá xương", "No gas swim bladder needed"), color: "text-emerald-400" },
        { label: L("Lớp vảy bì", "Dermal Scales"), value: L("Vảy tấm răng cưa", "Dermal Denticles"), sub: L("Triệt tiêu xoáy nước tăng tốc", "Reduces hydrodynamic drag"), color: "text-indigo-400" },
      ],
      systems: [
        {
          id: "electro",
          nameVi: "Giác quan thụ cảm điện trường",
          nameEn: "Ampullae of Lorenzini",
          icon: Brain,
          color: "amber",
          headline: L(
            `${displayName} sở hữu mạng lưới lỗ thụ cảm chứa gel dẫn điện cảm nhận điện thế nano-volt từ cơ bắp con mồi`,
            `${displayName} uses conductive gel-filled sensory pores to detect nanovolt bioelectric pulses from hidden prey`
          ),
          details: [
            {
              title: L("Bầu cảm giác Ampullae of Lorenzini", "Ampullae of Lorenzini Network"),
              desc: L(
                "Hàng ngàn lỗ nhỏ tập trung quanh đầu và mõm chứa gel glycoprotein dẫn điện cao, giúp định vị chính xác vị trí con mồi ẩn mình dưới đáy cát.",
                "Thousands of snout pores filled with conductive glycoprotein gel pinpoint buried prey by sensing faint muscular electric fields."
              ),
            },
            {
              title: L("Định vị từ trường trái đất", "Geomagnetic Navigation"),
              desc: L(
                "Cảm nhận từ trường đại dương để định hướng bơi xuyên qua các vùng biển rộng trong những hành trình di cư hàng ngàn kilômét.",
                "Senses Earth's magnetic field lines across open ocean basins during migrations spanning thousands of kilometers."
              ),
            },
          ],
        },
        {
          id: "buoyancy",
          nameVi: "Cơ chế độ nổi & gan chứa dầu squalene",
          nameEn: "Buoyancy & Squalene Liver",
          icon: Activity,
          color: "emerald",
          headline: L(
            "Gan lớn giàu lipid tỷ trọng thấp giúp duy trì độ nổi trung tính mà không cần bóng khí",
            "An oversized low-density lipid liver provides natural buoyancy without a gas swim bladder"
          ),
          details: [
            {
              title: L("Không sở hữu bóng khí", "No Gas Swim Bladder"),
              desc: L(
                "Khác với cá xương, cá sụn không có bóng khí nên có thể thay đổi độ sâu nhanh chóng mà không gặp chấn thương áp suất.",
                "Without a gas-filled swim bladder, sharks and rays can rapidly ascend or dive across depth layers without barotrauma."
              ),
            },
            {
              title: L("Dầu squalene nhẹ hơn nước", "Low-Density Squalene Oil"),
              desc: L(
                "Dầu squalene trong gan tạo lực nâng tự nhiên, kết hợp đôi vây ngực như cánh nâng giúp giữ thăng bằng khi lướt nước.",
                "Abundant hepatic squalene oil generates static lift, working alongside wing-like pectoral fins for effortless gliding."
              ),
            },
          ],
        },
      ],
    };
  }

  // 8. Phân loại rắn biển (Tách riêng khỏi rùa biển)
  if (
    name.includes("rắn biển") ||
    name.includes("đẻn") ||
    sciName.includes("hydrophis") ||
    sciName.includes("laticauda") ||
    sciName.includes("microcephalophis") ||
    cat.includes("elapidae")
  ) {
    return {
      groupLabel: L("Rắn biển (Bò sát thích nghi hoàn toàn)", "Sea Snakes (Fully Marine Reptiles)"),
      metrics: [
        { label: L("Vây bơi", "Swimming Tail"), value: L("Đuôi dẹt dạng mái chèo", "Paddle-Shaped Tail"), sub: L("Tạo lực đẩy linh hoạt trong cột nước", "Generates agile underwater thrust"), color: "text-cyan-400" },
        { label: L("Hô hấp kép", "Dual Respiration"), value: L("Phổi dài + Qua da", "Lung + Cutaneous"), sub: L("Hấp thụ tới 20% oxy trực tiếp qua da", "Absorbs up to 20% oxygen via skin"), color: "text-emerald-400" },
        { label: L("Tuyến thải muối", "Salt Excretion"), value: L("Dưới lưỡi chuyên biệt", "Sublingual Gland"), sub: L("Loại bỏ muối NaCl giữ cân bằng dịch", "Expels excess marine NaCl"), color: "text-amber-400" },
        { label: L("Nọc sinh học", "Bio-Venom"), value: L("Neurotoxin hiệu lực cao", "Potent Neurotoxin"), sub: L("Làm bất động cá mồi rạn san hô ngay lập tức", "Rapidly immobilizes reef fish prey"), color: "text-rose-400" },
      ],
      systems: [
        {
          id: "sea-snake-respiration",
          nameVi: "Phổi kéo dài & hô hấp qua da",
          nameEn: "Elongated Lung & Cutaneous Gas Exchange",
          icon: Waves,
          color: "cyan",
          headline: L(
            `${displayName} có một lá phổi kéo dài dọc cơ thể kết hợp trao đổi khí qua da để lặn sâu hàng chục phút`,
            `${displayName} combines a body-length right lung with cutaneous oxygen uptake to stay submerged for extended hunts`
          ),
          details: [
            {
              title: L("Van đóng kín lỗ mũi khi lặn", "Valved Dorsal Nostrils"),
              desc: L(
                "Lỗ mũi nằm cao ở đỉnh mõm và có van cơ đóng chặt tự động ngay khi rắn chìm xuống nước, ngăn nước biển tràn vào đường thở.",
                "Nostrils positioned atop the snout automatically seal with muscular valves upon submersion to keep seawater out."
              ),
            },
            {
              title: L("Đuôi dẹt bên chuyên hóa bơi lội", "Laterally Compressed Paddle Tail"),
              desc: L(
                "Đoạn đuôi ép dẹt như mái chèo cùng thân thuôn giúp uốn lượn nhẹ nhàng len lỏi vào các hốc đá ngầm tìm cá nhỏ và lươn biển.",
                "A flattened oar-like tail and streamlined body allow effortless undulation into narrow reef crevices hunting eels and reef fish."
              ),
            },
          ],
        },
        {
          id: "sea-snake-salt",
          nameVi: "Tuyến muối dưới lưỡi & nọc độc",
          nameEn: "Sublingual Salt Gland & Venom Apparatus",
          icon: Shield,
          color: "rose",
          headline: L(
            "Đào thải lượng muối hấp thụ từ nước biển và săn mồi nhanh gọn bằng nọc thần kinh",
            "Excretes excess marine salt and subdues swift reef prey with fast-acting neurotoxic venom"
          ),
          details: [
            {
              title: L("Tuyến muối dưới lưỡi", "Sublingual Salt Gland"),
              desc: L(
                "Khác với rùa biển thải muối qua hốc mắt, rắn biển bài tiết muối cô đặc qua tuyến dưới lưỡi mỗi khi thè lưỡi ra ngoài.",
                "Unlike sea turtles' orbital salt glands, sea snakes expel concentrated brine via a sublingual gland each time they flick their tongue."
              ),
            },
            {
              title: L("Răng nanh cố định phía trước", "Fixed Front Venom Fangs"),
              desc: L(
                "Tiết nọc độc tác động nhanh lên hệ thần kinh cá mồi để con mồi không kịp vùng vẫy làm tổn thương lớp vảy mềm.",
                "Short fixed front fangs inject neurotoxins that rapidly immobilize fish prey before struggling can damage delicate scales."
              ),
            },
          ],
        },
      ],
    };
  }

  // 9. Phân loại rùa biển (Bò sát có mai)
  if (
    cat.includes("reptile") ||
    cat.includes("bo-sat-bien") ||
    cat.includes("bò sát") ||
    name.includes("rùa") ||
    name.includes("vích") ||
    name.includes("đồi mồi") ||
    sciName.includes("chelonia") ||
    sciName.includes("eretmochelys") ||
    sciName.includes("dermochelys")
  ) {
    return {
      groupLabel: L("Rùa biển (Bò sát có mai)", "Sea Turtles (Marine Chelonians)"),
      metrics: [
        { label: L("Tuyến bài tiết muối", "Salt Glands"), value: L("Sau hốc mắt", "Post-Orbital"), sub: L("Thải lượng muối dư thừa hiệu quả", "Excretes excess seawater salt"), color: "text-amber-400" },
        { label: L("Mai sừng bảo vệ", "Carapace Armor"), value: L("Khung xương sọ & sườn", "Fused Rib Carapace"), sub: L("Chống chịu va chạm và áp lực", "Resists impact and predator bites"), color: "text-emerald-400" },
        { label: L("Thời gian lặn sâu", "Resting Dive"), value: L("4 - 7 giờ", "4 - 7 Hours"), sub: L("Trạng thái nghỉ ngơi dưới rạn đá", "Low-metabolism rest beneath ledges"), color: "text-cyan-400" },
        { label: L("Định vị địa từ", "Navigation"), value: L("Từ trường trái đất", "Geomagnetic Map"), sub: L("Định hướng trở về bãi đẻ tự nhiên", "Homing instinct to natal beaches"), color: "text-indigo-400" },
      ],
      systems: [
        {
          id: "salt-gland",
          nameVi: "Tuyến muối sau hốc mắt",
          nameEn: "Salt Glands",
          icon: Activity,
          color: "amber",
          headline: L(
            `${displayName} duy trì cân bằng điện giải nhờ tuyến muối sau hốc mắt liên tục lọc muối dư ra khỏi máu`,
            `${displayName} maintains electrolyte balance via specialized post-orbital salt glands filtering excess brine from the bloodstream`
          ),
          details: [
            {
              title: L("Hiện tượng rùa đào thải muối", "Concentrated Salt Tears"),
              desc: L(
                "Tuyến muối sau hốc mắt bơm lượng muối dư thừa ra ngoài dưới dạng dịch mặn đậm đặc, đảm bảo cơ thể không bị mất nước nội bào.",
                "Large lachrymal salt glands behind the eyes secrete thick saline tears, preventing cellular dehydration from seawater ingestion."
              ),
            },
          ],
        },
        {
          id: "shell",
          nameVi: "Cấu trúc mai xương lướt nước",
          nameEn: "Hydrodynamic Shell & Skeleton",
          icon: Shield,
          color: "emerald",
          headline: L(
            "Bộ giáp sinh học tiến hóa thành hình dạng thuôn dẹt giúp lướt sóng ít tốn sức",
            "Biological armor sculpted into a low-drag teardrop profile for efficient oceanic gliding"
          ),
          details: [
            {
              title: L("Mai dẹt hình giọt nước", "Streamlined Teardrop Carapace"),
              desc: L(
                "Giảm lực cản thủy động lực khi bơi qua các dòng hải lưu dài hàng ngàn kilômét.",
                "Minimizes hydrodynamic drag across open-ocean migrations spanning thousands of kilometers."
              ),
            },
            {
              title: L("Chi trước biến đổi thành mái chèo", "Wing-Like Foreflippers"),
              desc: L(
                "Các xương bàn kéo dài liên kết cơ ngực khỏe tạo lực nâng như đôi cánh dưới nước.",
                "Elongated phalanges powered by strong pectoral muscles generate underwater lift like avian wings."
              ),
            },
          ],
        },
      ],
    };
  }

  // 10. San hô, sứa, hải quỳ & bọt biển (Cnidaria / Porifera)
  if (
    cat.includes("cnidaria") ||
    cat.includes("porifera") ||
    cat.includes("san-ho-thuc-vat-bien") ||
    cat.includes("san hô") ||
    cat.includes("thực vật") ||
    name.includes("san hô") ||
    name.includes("hải quỳ") ||
    name.includes("sứa") ||
    name.includes("bọt biển") ||
    name.includes("hải miên") ||
    sciName.includes("acropora") ||
    sciName.includes("euplectella")
  ) {
    const isCoralReef =
      name.includes("san hô") || cat.includes("anthozoa") || sciName.includes("acropora");
    if (!isCoralReef) {
      return {
        groupLabel: L("Thích ty bào & Hải miên", "Cnidarians & Marine Sponges"),
        metrics: [
          { label: L("Tỉ lệ nước", "Water Content"), value: L("90 - 95% nước", "90 - 95% Water"), sub: L("Cơ thể keo nhẹ nổi trôi hoặc lọc dòng", "Buoyant mesoglea or porous filter body"), color: "text-cyan-400" },
          { label: L("Tế bào phòng vệ", "Defense Units"), value: L("Nematocyst / Gai", "Nematocysts / Spicules"), sub: L("Tế bào châm hoặc khung gai silica", "Stinging cells or silica spicules"), color: "text-rose-400" },
          { label: L("Hô hấp trực tiếp", "Gas Exchange"), value: L("Khuếch tán bề mặt", "Surface Diffusion"), sub: L("Trao đổi khí trực tiếp với nước biển", "Direct oxygen exchange with seawater"), color: "text-emerald-400" },
          { label: L("Hệ thần kinh", "Neural Control"), value: L("Mạng lưới phân tán", "Diffuse Nerve Net"), sub: L("Phản xạ co bóp nhịp nhàng không cần não", "Rhythmic pulsation without a brain"), color: "text-indigo-400" },
        ],
        systems: [
          {
            id: "gel-cnida",
            nameVi: "Cấu trúc keo sinh học & tế bào châm",
            nameEn: "Mesoglea & Cnidocytes",
            icon: Waves,
            color: "cyan",
            headline: L(
              `${displayName} sở hữu cơ thể đối xứng tỏa tròn với tầng keo đàn hồi hoặc khung mạng lọc dòng nước biển`,
              `${displayName} features radial symmetry with elastic mesoglea or a porous skeletal network filtering seawater`
            ),
            details: [
              {
                title: L("Động lực co bóp dù / Lọc lỗ xốp", "Bell Pulsation & Choanocyte Pumping"),
                desc: L(
                  "Cơ vòng dưới dù tạo xung đẩy nước giúp sứa trôi nhịp nhàng; với hải miên, tế bào cổ áo (choanocyte) quạt nước liên tục qua hàng triệu lỗ nhỏ.",
                  "Subumbrellar muscles pulse water for rhythmic propulsion in jellyfish, while sponge choanocytes continuously pump seawater through micro-pores."
                ),
              },
              {
                title: L("Cơ chế tự vệ bằng tế bào gai", "Stinging Cnidocyte Defense"),
                desc: L(
                  "Xúc tu mang tế bào châm phóng sợi gai chứa độc tố tức thời khi chạm vào con mồi phù du hoặc kẻ săn mồi.",
                  "Tentacles armed with nematocysts fire microscopic venomous harpoons instantaneously upon contact with prey or predators."
                ),
              },
            ],
          },
        ],
      };
    }

    return {
      groupLabel: L("San hô kiến tạo rạn", "Reef-Building Corals"),
      metrics: [
        { label: L("Quần thể polyp", "Polyp Colony"), value: L("Hàng triệu cá thể", "Millions of Polyps"), sub: L("Cấu trúc khuẩn lạc liên kết", "Interconnected colonial superorganism"), color: "text-rose-400" },
        { label: L("Cộng sinh tảo", "Algal Symbiosis"), value: "Zooxanthellae", sub: L("Cung cấp tới 90% năng lượng quang hợp", "Supplies up to 90% solar energy"), color: "text-emerald-400" },
        { label: L("Bộ khung đá vôi", "Reef Skeleton"), value: L("Canxi cacbonat", "Calcium Carbonate"), sub: L("Kiến tạo rạn san hô đại dương", "Builds oceanic reef architecture"), color: "text-amber-400" },
        { label: L("Tế bào thích ty", "Stinging Cells"), value: "Nematocyst", sub: L("Phóng nọc độc bắt phù du về đêm", "Captures zooplankton at night"), color: "text-cyan-400" },
      ],
      systems: [
        {
          id: "symbiosis",
          nameVi: "Cộng sinh tảo & quang hợp",
          nameEn: "Zooxanthellae Symbiosis",
          icon: Activity,
          color: "emerald",
          headline: L(
            `${displayName} cộng sinh chặt chẽ với vi tảo quang hợp Zooxanthellae bên trong tế bào nội bì`,
            `${displayName} lives in tight mutualism with photosynthetic Zooxanthellae microalgae inside its endodermal tissues`
          ),
          details: [
            {
              title: L("Trao đổi chất nội bào", "Intracellular Nutrient Exchange"),
              desc: L(
                "Tảo đơn bào hấp thụ ánh sáng mặt trời tạo đường glucose và oxy nuôi sống polyp, đổi lại nhận nitơ và nơi trú ẩn an toàn.",
                "Microalgae harness sunlight to supply glucose and oxygen to coral polyps in exchange for nitrogen compounds and physical shelter."
              ),
            },
            {
              title: L("Nhạy cảm với nhiệt độ nước", "Thermal Bleaching Sensitivity"),
              desc: L(
                "Khi nhiệt độ nước biển tăng bất thường kéo dài, polyp bị stress và đẩy tảo cộng sinh ra ngoài, gây hiện tượng tẩy trắng san hô.",
                "Prolonged sea-surface warming stresses polyps into expelling their algal partners, triggering coral bleaching events."
              ),
            },
          ],
        },
        {
          id: "calcification",
          nameVi: "Lắng đọng khung xương đá vôi",
          nameEn: "CaCO3 Skeleton Calcification",
          icon: Shield,
          color: "amber",
          headline: L(
            "Quá trình sinh hóa kết tủa Canxi cacbonat kiến tạo cấu trúc rạn vững chắc",
            "Biochemical precipitation of calcium carbonate constructs resilient 3D coral reef habitats"
          ),
          details: [
            {
              title: L("Xây dựng khung xương aragonite", "Aragonite Reef Architecture"),
              desc: L(
                "Các tế bào đáy chiết xuất ion canxi và cacbonat từ nước biển tạo chén đá vôi làm nền móng trú ẩn cho hàng ngàn loài sinh vật rạn.",
                "Basal calicoblastic cells precipitate calcium and carbonate ions into aragonite corallites sheltering thousands of reef species."
              ),
            },
          ],
        },
      ],
    };
  }

  // 11. Phân loại cá xương (Cá vây tia: Cá Chim Trắng, Cá Ngừ, Cá Hề, Cá Ngựa...)
  if (
    cat.includes("fish") ||
    cat.includes("actinopter") ||
    cat.includes("teleost") ||
    cat.includes("perciformes") ||
    cat.includes("ca-bien") ||
    cat.includes("cá") ||
    name.includes("cá ")
  ) {
    return {
      groupLabel: L("Cá xương biển (Actinopterygii)", "Marine Ray-Finned Fishes (Actinopterygii)"),
      metrics: [
        { label: L("Hiệu suất lọc mang", "Gill Efficiency"), value: "80 - 85%", sub: L("Dòng chảy đối lưu ngược dòng", "Counter-current oxygen extraction"), color: "text-cyan-400" },
        { label: L("Bóng khí điều phù", "Swim Bladder"), value: L("Tự cân bằng", "Neutral Buoyancy"), sub: L(`Giữ ổn định ở tầng ${species?.depth || "sống"}`, `Stabilizes depth at ${species?.depth || "habitat range"}`), color: "text-emerald-400" },
        { label: L("Đường bên cảm nhận", "Lateral Line"), value: L("360 độ", "360° Array"), sub: L("Cảm ứng vi rung động nước", "Detects micro pressure vibrations"), color: "text-indigo-400" },
        { label: L("Kích thước ghi nhận", "Recorded Size"), value: species?.size || L("Đang cập nhật", "Updating"), sub: L("Cơ thân dẹt/thoi lướt dòng hải lưu", "Streamlined musculature for currents"), color: "text-rose-400" },
      ],
      systems: [
        {
          id: "gills",
          nameVi: "Hô hấp mang & trao đổi khí",
          nameEn: "Gills & Gas Exchange",
          icon: Activity,
          color: "cyan",
          headline: L(
            `${displayName} trích xuất oxy hòa tan hiệu suất cao nhờ cấu trúc phiến mang chảy ngược dòng`,
            `${displayName} extracts dissolved oxygen at high efficiency through counter-current gill lamellae`
          ),
          details: [
            {
              title: L("Nguyên lý dòng chảy ngược dòng", "Counter-Current Exchange"),
              desc: L(
                "Nước biển đi qua phiến mang ngược chiều dòng máu mao mạch, duy trì chênh lệch áp suất giúp oxy khuếch tán liên tục vào hệ tuần hoàn.",
                "Seawater flows across gill lamellae opposite to capillary blood flow, maintaining a constant gradient for continuous oxygen diffusion."
              ),
            },
            {
              title: L("Bóng khí kiểm soát độ nổi", "Hydrostatic Swim Bladder"),
              desc: L(
                "Túi khí co giãn tự nhiên giúp cá lơ lửng giữ thăng bằng ở độ sâu mong muốn mà không tốn nhiều năng lượng quẫy vây.",
                "An adjustable gas-filled swim bladder maintains effortless neutral buoyancy at target depths without constant swimming."
              ),
            },
          ],
        },
        {
          id: "lateral-line",
          nameVi: "Hệ thống cảm nhận đường bên",
          nameEn: "Lateral Line Sensory System",
          icon: Brain,
          color: "indigo",
          headline: L(
            "Cơ quan thụ cảm áp suất chạy dọc thân giúp di chuyển theo đàn và né tránh kẻ săn mồi",
            "Mechanosensory pressure canals running along both flanks coordinate schooling and predator evasion"
          ),
          details: [
            {
              title: L("Chuỗi tế bào lông cảm ứng rung động", "Neuromast Hair-Cell Array"),
              desc: L(
                "Ống đường bên dọc hai bên sườn nhận biết vi dao động áp suất nước, cho phép đàn cá đổi hướng đồng loạt trong nháy mắt.",
                "Lateral line neuromasts sense minute hydrodynamic pressure ripples, allowing entire schools to pivot in unison instantaneously."
              ),
            },
            {
              title: L("Định hướng trong vùng nước đục", "Low-Visibility Navigation"),
              desc: L(
                "Khi tầm nhìn hạn chế gần đáy bùn cát hoặc ban đêm, cá vẫn định vị được chướng ngại và dòng chảy xung quanh.",
                "Enables accurate detection of nearby reefs, currents, and prey even in turbid waters or nighttime darkness."
              ),
            },
          ],
        },
        {
          id: "hydrodynamics",
          nameVi: "Thủy động lực & lớp nhầy giảm ma sát",
          nameEn: "Hydrodynamics & Skin Mucus",
          icon: Waves,
          color: "emerald",
          headline: L(
            "Cấu trúc vây và vảy xếp lợp giảm thiểu lực cản của nước và chống ký sinh trùng",
            "Overlapping scales and mucous coatings minimize hydrodynamic drag while deterring parasites"
          ),
          details: [
            {
              title: L("Lớp nhầy biểu bì bảo vệ", "Protective Epidermal Mucus"),
              desc: L(
                "Chất nhầy trơn trên lớp vảy vừa làm giảm ma sát thủy động lực vừa chứa kháng thể tự nhiên ngăn vi khuẩn và nấm biển.",
                "A slick mucous layer reduces drag across overlapping scales while providing antimicrobial defense against marine pathogens."
              ),
            },
            {
              title: L("Vây ngực & vây đuôi định hướng", "Precision Fin Control"),
              desc: L(
                "Hệ xương tia vây linh hoạt giúp phanh gấp, xoay trở hẹp hoặc bứt tốc tức thì trước nguy hiểm.",
                "Flexible ray-supported pectoral and caudal fins deliver sharp braking, tight turning, and explosive escape bursts."
              ),
            },
          ],
        },
      ],
    };
  }

  // Fallback tối giản, gắn trực tiếp dữ liệu loài nếu chưa khớp nhóm nào ở trên
  const updatingLabel = isEn ? "Updating" : "Đang cập nhật";
  return {
    groupLabel: isEn
      ? species?.categoryEn || "Marine Biological Traits"
      : species?.categoryVi || "Đặc điểm sinh học biển",
    metrics: [
      {
        label: isEn ? "Body Size" : "Kích thước cơ thể",
        value: species?.size || updatingLabel,
        sub: isEn ? "Adult size range" : "Biên độ phát triển trưởng thành",
        color: "text-cyan-400",
      },
      {
        label: isEn ? "Depth Range" : "Tầng phân bố",
        value: species?.depth || updatingLabel,
        sub: isEn ? "Observed depth zone" : "Dải độ sâu sinh sống thực tế",
        color: "text-indigo-400",
      },
      {
        label: isEn ? "Taxonomy Group" : "Nhóm phân loại",
        value:
          (isEn
            ? species?.taxonomy?.family || species?.categoryEn
            : species?.taxonomy?.family || species?.categoryVi) || updatingLabel,
        sub: isEn ? "Identification profile" : "Hồ sơ định danh sinh học",
        color: "text-emerald-400",
      },
      {
        label: isEn ? "Diet Strategy" : "Dinh dưỡng",
        value: species?.diet ? (isEn ? "Specialized" : "Tập tính riêng") : updatingLabel,
        sub:
          species?.diet || (isEn ? "Supplementary data" : "Đang bổ sung dữ liệu"),
        color: "text-amber-400",
      },
    ],
    systems: [
      {
        id: "habitat-adaptation",
        nameVi: "Thích nghi sinh cảnh tự nhiên",
        nameEn: "Natural Habitat Adaptation",
        icon: Compass,
        color: "cyan",
        headline: isEn
          ? `${displayName} evolved specialized morphological traits adapted to depth range of ${species?.depth || "natural marine waters"}`
          : `${displayName} phát triển các đặc điểm hình thái phù hợp với dải độ sâu ${species?.depth || "biển tự nhiên"}`,
        details: [
          {
            title: isEn ? "Osmoregulation & Pressure" : "Cân bằng áp suất và độ mặn",
            desc: isEn
              ? `Physiological osmoregulation adapted to ${species?.eastSeaZone || "marine environment"}.`
              : `Cơ thể điều hòa áp suất thẩm thấu phù hợp với môi trường ${species?.eastSeaZone || "nước mặn đại dương"}.`,
          },
          {
            title: isEn ? "Foraging Behavior" : "Chiến lược kiếm ăn",
            desc: species?.diet
              ? (isEn ? `Recorded nutrition: ${species.diet}.` : `Nguồn dinh dưỡng ghi nhận: ${species.diet}.`)
              : (isEn ? "Energy optimization tuned with marine currents." : "Tối ưu hóa tiêu thụ năng lượng theo chu kỳ thủy triều và dòng chảy."),
          },
        ],
      },
    ],
  };
}

export function AnatomySection({ species }) {
  const { language, t } = useLanguage();
  const isEn = language === "en";
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [tabSelection, setTabSelection] = useState({ speciesId: null, idx: 0 });
  const currentSpeciesId = species?.id ?? null;
  const activeSystemTab =
    tabSelection.speciesId === currentSpeciesId ? tabSelection.idx : 0;
  const setActiveSystemTab = (idx) => {
    setTabSelection({ speciesId: currentSpeciesId, idx });
  };

  // Kiểm tra mô hình 3D bóc tách của loài
  const isShark = useMemo(() => {
    if (!species) return false;
    const slug = (species?.slug || "").toLowerCase();
    const id = (species?.id || "").toString().toLowerCase();
    const nameVi = (species?.nameVi || species?.commonName || "").toLowerCase();
    const nameEn = (species?.nameEn || "").toLowerCase();
    const sciName = (species?.sciName || species?.scientificName || "").toLowerCase();

    return (
      slug.includes("shark") ||
      slug.includes("ca-map-trang") ||
      id === "great-white-shark-1" ||
      id === "1" ||
      nameVi.includes("cá mập trắng") ||
      nameVi.includes("ca map trang") ||
      nameEn.includes("great white shark") ||
      sciName.includes("carcharodon")
    );
  }, [species]);

  const hasDedicated3D = Boolean(species?.model3dUrl || species?.model3D || isShark);
  const resolvedModel3dUrl = species?.model3dUrl || species?.model3D || (isShark ? "/models/shark.glb" : null);

  const anatomyProfile = useMemo(() => {
    return getSpeciesAnatomyProfile(species, isEn);
  }, [species, isEn]);

  if (!species) {
    return null;
  }

  // Hiển thị mô hình 3D tương tác
  if (hasDedicated3D && resolvedModel3dUrl) {
    return (
      <section className="py-12 px-4 md:px-8 max-w-6xl mx-auto border-t border-[#0f172a]/10 font-sans">
        {/* Top Header */}
        <div className="mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-[#0f172a] font-heading">
            {t("speciesDetail.anatomyTitle") || "Phân tích và giải phẫu"}
          </h2>
        </div>

        {/* 3D INTERACTIVE ANATOMY VIEWER */}
        <div className="w-full flex flex-col items-center">
          <Interactive3DAnatomyViewer
            species={species}
            language={language}
            onSelectPart={setActiveHotspot}
            selectedPartId={activeHotspot?.id}
            model3dUrl={resolvedModel3dUrl}
          />
        </div>
      </section>
    );
  }

  // Hiển thị sơ đồ giải phẫu minh họa
  const currentSystem = anatomyProfile.systems[activeSystemTab] || anatomyProfile.systems[0];
  const SystemIcon = currentSystem?.icon || Activity;

  return (
    <section className="py-10 px-4 md:px-8 max-w-6xl mx-auto border-t border-[#0f172a]/10 font-sans">
      {/* ── Tiêu đề & Điều hướng mô hình 3D mẫu ── */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-xl md:text-2xl font-bold text-[#0f172a] font-heading">
              {t("speciesDetail.anatomyTitle") || (isEn ? "Anatomy & Physiology" : "Cấu trúc giải phẫu & sinh lý học")}
            </h2>
            <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-sky-600/10 text-[#0284c7] border border-sky-600/25">
              {anatomyProfile.groupLabel}
            </span>
          </div>
        </div>

        {/* Trạng thái mô hình 3D */}
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl liquid-glass-subtle border border-[#0f172a]/10 text-[#334155] text-xs font-medium shrink-0">
          <Box size={14} className="text-[#0284c7]" />
          <span>
            {t(
              "speciesDetail.model3dUpdating",
              isEn ? "3D Model: Updating" : "Mô hình 3D: Đang cập nhật"
            )}
          </span>
        </span>
      </div>

      {/* ── 4 Chỉ số sinh lý nổi bật ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {anatomyProfile.metrics.map((m, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl liquid-glass border border-[#0f172a]/10 shadow-sm"
          >
            <p className="text-xs text-[#334155]">
              {m.label}
            </p>
            <p className={`text-base md:text-lg font-bold mt-1 ${m.color || "text-[#0f172a]"}`}>
              {m.value}
            </p>
            <p className="text-[11px] text-[#334155] mt-0.5">
              {m.sub}
            </p>
          </div>
        ))}
      </div>

      {/* ── Các tab chọn hệ cơ quan ── */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-5 scrollbar-none border-b border-[#0f172a]/10">
        {anatomyProfile.systems.map((sys, idx) => {
          const Icon = sys.icon || Activity;
          const isActive = activeSystemTab === idx;
          return (
            <button
              key={sys.id}
              type="button"
              onClick={() => setActiveSystemTab(idx)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? "bg-sky-500 text-white font-bold shadow-sm"
                  : "liquid-glass-subtle hover:bg-white/90 border border-[#0f172a]/10 text-[#334155] hover:text-[#0f172a]"
              }`}
            >
              <Icon size={14} className={isActive ? "text-[#0f172a]" : "text-slate-400"} />
              <span>{language === "en" ? sys.nameEn : sys.nameVi}</span>
            </button>
          );
        })}
      </div>

      {/* ── Nội dung chi tiết của hệ cơ quan được chọn ── */}
      <div className="space-y-4">
        {/* Khối tóm tắt cơ chế chính */}
        <div className="p-4 rounded-xl liquid-glass-strong border border-sky-600/25 flex items-center gap-3 shadow-sm">
          <div className="p-2.5 rounded-lg bg-sky-600/10 border border-sky-600/25 text-[#0284c7] shrink-0">
            <SystemIcon size={20} />
          </div>
          <p className="text-xs md:text-sm text-[#334155] leading-relaxed font-medium">
            {isEn ? (currentSystem.headlineEn || currentSystem.headline) : (currentSystem.headlineVi || currentSystem.headline)}
          </p>
        </div>

        {/* 3 Khối phân tích giải phẫu chi tiết */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {currentSystem.details.map((detail, idx) => (
            <div
              key={idx}
              className="p-4 md:p-5 rounded-xl liquid-glass border border-[#0f172a]/10 flex flex-col shadow-sm"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="w-5 h-5 rounded-md bg-sky-600/10 border border-sky-600/25 text-[#0284c7] flex items-center justify-center text-xs font-mono font-bold shrink-0">
                  {idx + 1}
                </span>
                <h4 className="text-sm font-semibold text-[#0f172a] leading-snug">
                  {isEn ? (detail.titleEn || detail.title) : (detail.titleVi || detail.title)}
                </h4>
              </div>
              <p className="text-xs text-[#334155] leading-relaxed pl-7 flex-1">
                {isEn ? (detail.descEn || detail.desc) : (detail.descVi || detail.desc)}
              </p>
            </div>
          ))}
        </div>

        {/* Ghi chú đặc trưng sinh học */}
        {species?.fullBioHighlightsVi && species.fullBioHighlightsVi.length > 0 && (
          <div className="p-3.5 rounded-xl bg-sky-500/10 border border-sky-600/20 flex items-start gap-2.5 text-xs text-[#334155]">
            <Info size={15} className="text-[#0284c7] shrink-0 mt-0.5" />
            <p className="leading-relaxed text-[#334155]">
              <span className="font-semibold text-[#0284c7] mr-1.5">
                {isEn ? "Biological Note:" : "Ghi nhận sinh học:"}
              </span>
              "{isEn
                ? (species.fullBioHighlightsEn?.[activeSystemTab % (species.fullBioHighlightsEn?.length || 1)]?.content || species.descEn || species.description)
                : (species.fullBioHighlightsVi[activeSystemTab % species.fullBioHighlightsVi.length]?.content || species.descVi || species.description)}"
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
