import { useState, useEffect, useMemo, useRef } from "react";
import { Plus, RefreshCw, AlertTriangle, LogIn, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AddEditSpeciesModal from "./AddEditSpeciesModal";
import ApiSyncModal from "./ApiSyncModal";
import SpeciesFilterSidebar from "./SpeciesFilterSidebar";
import SpeciesTable from "./SpeciesTable";
import SpeciesBulkActionsBar from "./SpeciesBulkActionsBar";
import ConfirmModal from "./ConfirmModal";
import { useTheme } from "../../../hooks/useTheme";
import { useLanguage } from "../../../hooks/useLanguage";
import { useToast } from "../../../hooks/useToast";
import ToastContainer from "../../../hooks/ToastContainer";
import { clearStoredAuth } from "../../../utils/auth";
import {
  fetchAdminSpeciesList,
  toggleSpeciesVisibility,
  deleteAdminSpecies,
  createAdminSpecies,
  updateAdminSpecies,
  bulkDeleteAdminSpecies,
  bulkToggleSpeciesVisibility,
} from "../../../services/speciesApi";
import { fetchAdminSpeciesGroups } from "../../../services/speciesGroupApi";

// Helper to remove redundant text in parentheses
const cleanLabel = (text) => {
  if (!text) return "";
  return text.replace(/\s*\([^)]*\)/g, "").trim();
};

const CONSERVATION_VI_MAP = {
  LC: "Ít lo ngại",
  NT: "Gần bị đe dọa",
  VU: "Sắp nguy cấp",
  EN: "Nguy cấp",
  CR: "Cực kỳ nguy cấp",
  EW: "Tuyệt chủng tự nhiên",
  EX: "Tuyệt chủng",
  DD: "Thiếu dữ liệu",
  NE: "Chưa đánh giá",
};

const CONSERVATION_EN_MAP = {
  LC: "Least Concern",
  NT: "Near Threatened",
  VU: "Vulnerable",
  EN: "Endangered",
  CR: "Critically Endangered",
  EW: "Extinct in the Wild",
  EX: "Extinct",
  DD: "Data Deficient",
  NE: "Not Evaluated",
};

// Helper map backend item to base row item
function mapSpeciesFromApi(item) {
  const cCode =
    item.conservation_statuses?.code ||
    item.vietnam_red_list_status ||
    "LC";

  return {
    id: String(item.id),
    code: item.code || `SV${String(item.id).padStart(6, "0")}`,
    rawName:
      cleanLabel(item.common_name) ||
      cleanLabel(item.name) ||
      item.scientificName ||
      "",
    gbifId: item.slug || String(item.id),
    slug: item.slug || "",
    sourceApiId: item.source_api_id || "",
    rawLocation: cleanLabel(item.ocean_zones?.name) || "",
    oceanZone: cleanLabel(item.ocean_zones?.name) || item.oceanZone || "Tầng mặt",
    rawConservationName: cleanLabel(item.conservation_statuses?.name) || "",
    conservationCode: cCode,
    views: Number(item.view_count) || 0,
    is_visible: Boolean(item.is_visible),
    rawScientificName: item.scientificName || item.scientific_name || "",
    rawClassification: cleanLabel(item.species_groups?.name) || "",
    rawGroupName: cleanLabel(item.species_groups?.name) || "",
    groupId:
      item.group_id != null
        ? String(item.group_id)
        : item.species_groups?.id != null
          ? String(item.species_groups.id)
          : "",
    depthMin:
      item.depth_min_m != null
        ? String(item.depth_min_m)
        : item.depthMin != null
          ? String(item.depthMin)
          : "",
    depthMax:
      item.depth_max_m != null
        ? String(item.depth_max_m)
        : item.depthMax != null
          ? String(item.depthMax)
          : "",
    sizeMinCm:
      item.size_min_cm != null
        ? String(item.size_min_cm)
        : item.sizeMinCm != null
          ? String(item.sizeMinCm)
          : "",
    sizeMaxCm:
      item.size_max_cm != null
        ? String(item.size_max_cm)
        : item.sizeMaxCm != null
          ? String(item.sizeMaxCm)
          : "",
    weightMinKg:
      item.weight_min_kg != null
        ? String(item.weight_min_kg)
        : item.weightMinKg != null
          ? String(item.weightMinKg)
          : "",
    weightMaxKg:
      item.weight_max_kg != null
        ? String(item.weight_max_kg)
        : item.weightMaxKg != null
          ? String(item.weightMaxKg)
          : "",
    lifespanYears:
      item.lifespan_years != null
        ? String(item.lifespan_years)
        : item.lifespanYears != null
          ? String(item.lifespanYears)
          : "",
    tempMinC:
      item.temperature_min_c != null
        ? String(item.temperature_min_c)
        : item.tempMinC != null
          ? String(item.tempMinC)
          : "",
    tempMaxC:
      item.temperature_max_c != null
        ? String(item.temperature_max_c)
        : item.tempMaxC != null
          ? String(item.tempMaxC)
          : "",
    rawGeoZone: item.east_sea_zone || item.ocean_zones?.name || "",
    rawDiet: item.diet || "",
    createdAtTimestamp: item.created_at || new Date().toISOString(),
    created_at: item.created_at,
    updated_at: item.updated_at,
    rawDescription: item.description || "",
    model3dUrl: item.model_3d_url || item.model3dUrl || "",
    soundUrl: item.sound_url || item.soundUrl || "",
    images:
      Array.isArray(item.species_media) && item.species_media.length > 0
        ? item.species_media.map((m) => m.url)
        : Array.isArray(item.images)
          ? item.images
          : [],
  };
}

function localizeSpecies(sp, isEn) {
  const notUpdated = isEn ? "Not updated" : "Chưa cập nhật";
  const conservationMap = isEn ? CONSERVATION_EN_MAP : CONSERVATION_VI_MAP;

  return {
    ...sp,
    name: sp.rawName || (isEn ? "Marine species" : "Sinh vật biển"),
    source:
      sp.sourceApiId || (isEn ? "Internal database" : "Cơ sở dữ liệu nội bộ"),
    location: sp.rawLocation || (isEn ? "Surface zone" : "Tầng mặt"),
    conservation:
      conservationMap[sp.conservationCode] ||
      sp.rawConservationName ||
      (isEn ? "Least Concern" : "Ít lo ngại"),
    status: sp.is_visible
      ? isEn
        ? "Visible"
        : "Hiển thị"
      : isEn
        ? "Hidden"
        : "Ẩn",
    scientificName: sp.rawScientificName || notUpdated,
    classification:
      sp.rawClassification || (isEn ? "Marine animal" : "Động vật biển"),
    groupName: sp.rawGroupName || (isEn ? "Marine species" : "Sinh vật biển"),
    size:
      sp.sizeMinCm !== "" && sp.sizeMaxCm !== ""
        ? `${sp.sizeMinCm} - ${sp.sizeMaxCm} cm`
        : sp.sizeMinCm !== ""
          ? `${sp.sizeMinCm} cm`
          : notUpdated,
    depth:
      sp.depthMin !== "" && sp.depthMax !== ""
        ? `${sp.depthMin} - ${sp.depthMax}m`
        : sp.depthMin !== ""
          ? `${sp.depthMin}m`
          : notUpdated,
    waterTemp:
      sp.tempMinC !== ""
        ? sp.tempMaxC !== ""
          ? `${sp.tempMinC} - ${sp.tempMaxC}°C`
          : `${sp.tempMinC}°C`
        : notUpdated,
    geoZone: sp.rawGeoZone || (isEn ? "East Sea" : "Biển Đông"),
    diet: sp.rawDiet || notUpdated,
    lifespan:
      sp.lifespanYears && sp.lifespanYears !== "0"
        ? isEn
          ? `${sp.lifespanYears} years`
          : `${sp.lifespanYears} năm`
        : notUpdated,
    dateAdded: new Date(sp.createdAtTimestamp).toLocaleDateString(
      isEn ? "en-US" : "vi-VN",
    ),
    description:
      sp.rawDescription ||
      (isEn ? "No detailed description yet." : "Chưa có mô tả chi tiết."),
  };
}

export default function SpeciesManagement() {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const isEn = language === "en";
  const isEnRef = useRef(isEn);
  useEffect(() => {
    isEnRef.current = isEn;
  }, [isEn]);

  const { toasts, showToast, removeToast } = useToast();
  const [speciesList, setSpeciesList] = useState([]);
  const [selectedRowId, setSelectedRowId] = useState(null);
  const [checkedIds, setCheckedIds] = useState([]);
  const [activeDetailTab, setActiveDetailTab] = useState("info");
  const [authError, setAuthError] = useState(false);

  // Pagination State
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(20);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1 });

  // Sorting State
  const [sortBy, setSortBy] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");

  // Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [selectedConservation, setSelectedConservation] = useState("all");
  const [groups, setGroups] = useState([]);
  const [selectedGroupId, setSelectedGroupId] = useState("all");

  // Modal States
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [editingSpecies, setEditingSpecies] = useState(null);
  const [isApiSyncOpen, setIsApiSyncOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isBulkProcessing, setIsBulkProcessing] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // Debounce search input by 300ms
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // Load groups for filter sidebar
  useEffect(() => {
    let ignore = false;
    async function loadGroups() {
      try {
        const res = await fetchAdminSpeciesGroups();
        if (!ignore && res?.success && Array.isArray(res.groups)) {
          setGroups(res.groups);
        }
      } catch (err) {
        console.warn("Lỗi khi tải danh sách nhóm cho sidebar:", err.message);
      }
    }
    loadGroups();
    return () => {
      ignore = true;
    };
  }, [refreshKey]);

  // Confirm Modal State
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    type: null, // "single" | "bulk"
    title: "",
    message: "",
    targetSpecies: null,
    targetId: null,
    ids: [],
    isLoading: false,
  });

  // Load from Backend API
  useEffect(() => {
    let ignore = false;

    const startFetching = async () => {
      try {
        setAuthError(false);
        setIsLoading(true);
        const params = {
          page,
          limit: perPage,
        };
        if (sortBy) {
          params.sortBy = sortBy;
          params.order = sortOrder;
        }
        if (selectedGroupId && selectedGroupId !== "all") {
          params.group_id = selectedGroupId;
        }

        const res = await fetchAdminSpeciesList(params);
        if (!ignore && res?.success && Array.isArray(res.data)) {
          const mapped = res.data.map(mapSpeciesFromApi);
          setSpeciesList(mapped);
          setPagination({
            total: res.pagination?.total ?? mapped.length,
            totalPages: res.pagination?.totalPages ?? 1,
          });
        }
      } catch (err) {
        if (!ignore) {
          console.warn("Lỗi khi tải danh sách sinh vật:", err.message);
          if (err.response?.status === 401 || err.response?.status === 403) {
            setAuthError(true);
          } else if (!err.response) {
            showToast(
              isEnRef.current
                ? "Unable to connect to the server (Port 3000). Please make sure the backend is running."
                : "Không thể kết nối đến máy chủ (Port 3000). Vui lòng đảm bảo backend đang chạy.",
              "error",
            );
          }
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    startFetching();

    return () => {
      ignore = true;
    };
  }, [refreshKey, page, perPage, sortBy, sortOrder, selectedGroupId, showToast]);

  const localizedSpeciesList = useMemo(
    () => (speciesList || []).map((sp) => localizeSpecies(sp, isEn)),
    [speciesList, isEn],
  );

  // Filtered & Client-Sorted Species
  const filteredList = useMemo(() => {
    const list = (localizedSpeciesList || []).filter((sp) => {
      if (!sp) return false;
      const nameStr = (sp.name || "").toLowerCase();
      const codeStr = (sp.code || "").toLowerCase();
      const sciStr = (
        sp.scientificName ||
        sp.scientific_name ||
        ""
      ).toLowerCase();
      const term = (debouncedSearchTerm || "").toLowerCase();

      const matchSearch =
        !term ||
        nameStr.includes(term) ||
        codeStr.includes(term) ||
        sciStr.includes(term);
      const matchCons =
        selectedConservation === "all" ||
        sp.conservationCode === selectedConservation;
      const matchGroup =
        selectedGroupId === "all" ||
        String(sp.groupId) === String(selectedGroupId);

      return matchSearch && matchCons && matchGroup;
    });

    // Client-side instant sort
    if (sortBy) {
      return [...list].sort((a, b) => {
        let valA = a[sortBy];
        let valB = b[sortBy];

        if (valA == null) return 1;
        if (valB == null) return -1;

        if (typeof valA === "string") valA = valA.toLowerCase();
        if (typeof valB === "string") valB = valB.toLowerCase();

        if (valA < valB) return sortOrder === "asc" ? -1 : 1;
        if (valA > valB) return sortOrder === "asc" ? 1 : -1;
        return 0;
      });
    }

    return list;
  }, [
    localizedSpeciesList,
    debouncedSearchTerm,
    selectedConservation,
    selectedGroupId,
    sortBy,
    sortOrder,
  ]);

  const selectedSpecies = selectedRowId
    ? localizedSpeciesList.find((sp) => sp.id === selectedRowId) || null
    : null;

  // Actions
  const handlePageChange = (newPage) => {
    setPage(newPage);
    setSelectedRowId(null);
    setCheckedIds([]);
  };

  const handlePerPageChange = (newPerPage) => {
    setPerPage(newPerPage);
    setPage(1);
    setSelectedRowId(null);
    setCheckedIds([]);
  };

  const handleSort = (columnKey) => {
    if (sortBy === columnKey) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(columnKey);
      setSortOrder("asc");
    }
  };

  const handleToggleCheckAll = () => {
    if (checkedIds.length === filteredList.length) {
      setCheckedIds([]);
    } else {
      setCheckedIds(filteredList.map((sp) => sp.id));
    }
  };

  const handleToggleCheckRow = (id, e) => {
    e.stopPropagation();
    if (checkedIds.includes(id)) {
      setCheckedIds(checkedIds.filter((item) => item !== id));
    } else {
      setCheckedIds([...checkedIds, id]);
    }
  };

  const handleToggleVisibility = async (id, e) => {
    if (e) e.stopPropagation();
    const target = localizedSpeciesList.find((sp) => sp.id === id);
    if (!target) return;
    const newVis = !target.is_visible;

    // Optimistic update
    setSpeciesList((prev) =>
      prev.map((sp) =>
        sp.id === id ? { ...sp, is_visible: newVis } : sp,
      ),
    );

    try {
      await toggleSpeciesVisibility(id, newVis);
      showToast(
        newVis
          ? isEn
            ? `Shown species "${target.name}"`
            : `Đã hiển thị sinh vật "${target.name}"`
          : isEn
            ? `Hidden species "${target.name}"`
            : `Đã ẩn sinh vật "${target.name}"`,
        "success",
      );
    } catch (err) {
      // Rollback on failure
      setSpeciesList((prev) =>
        prev.map((sp) =>
          sp.id === id ? { ...sp, is_visible: !newVis } : sp,
        ),
      );
      const msg =
        err?.response?.status === 401
          ? isEn
            ? "Session expired. Please log in again."
            : "Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại."
          : isEn
            ? "Unable to update status. Please try again."
            : "Không thể cập nhật trạng thái. Vui lòng thử lại.";
      showToast(msg, "error");
    }
  };

  // Bulk Actions
  const handleBulkSetVisibility = async (isVisible) => {
    if (checkedIds.length === 0) return;
    setIsBulkProcessing(true);

    // Optimistic update
    setSpeciesList((prev) =>
      prev.map((sp) =>
        checkedIds.includes(sp.id)
          ? { ...sp, is_visible: isVisible }
          : sp,
      ),
    );

    try {
      const { successful, failed } = await bulkToggleSpeciesVisibility(
        checkedIds,
        isVisible,
      );
      if (failed.length > 0) {
        showToast(
          isEn
            ? `Successfully updated ${successful.length} species, ${failed.length} item(s) failed.`
            : `Cập nhật thành công ${successful.length} sinh vật, có ${failed.length} mục gặp lỗi.`,
          "warning",
        );
      } else {
        showToast(
          isVisible
            ? isEn
              ? `Shown ${successful.length} selected species`
              : `Đã hiển thị ${successful.length} sinh vật đã chọn`
            : isEn
              ? `Hidden ${successful.length} selected species`
              : `Đã ẩn ${successful.length} sinh vật đã chọn`,
          "success",
        );
      }
    } catch (err) {
      console.error("Lỗi cập nhật trạng thái hàng loạt:", err);
      showToast(
        isEn
          ? "Unable to update status in bulk. Reloading data..."
          : "Không thể cập nhật trạng thái hàng loạt. Đang tải lại dữ liệu...",
        "error",
      );
      setRefreshKey((k) => k + 1);
    } finally {
      setIsBulkProcessing(false);
    }
  };

  const handleRequestBulkDelete = () => {
    if (checkedIds.length === 0) return;
    setConfirmModal({
      isOpen: true,
      type: "bulk",
      title: isEn
        ? "Confirm bulk species deletion"
        : "Xác nhận xóa hàng loạt sinh vật",
      message: isEn
        ? `Are you sure you want to delete ${checkedIds.length} selected species? These items will be soft-deleted.`
        : `Bạn có chắc chắn muốn xóa ${checkedIds.length} sinh vật đã chọn? Các mục này sẽ được chuyển vào trạng thái xóa mềm.`,
      targetSpecies: null,
      targetId: null,
      ids: [...checkedIds],
      isLoading: false,
    });
  };

  // Trigger single item delete with modal
  const handleDelete = (id, e) => {
    if (e) e.stopPropagation();
    const target = localizedSpeciesList.find((sp) => sp.id === id);
    setConfirmModal({
      isOpen: true,
      type: "single",
      title: isEn ? "Confirm species deletion" : "Xác nhận xóa sinh vật",
      message: isEn
        ? `Are you sure you want to delete "${target?.name || "this species"}" (${target?.code || "Code not updated"}) from the list?`
        : `Bạn có chắc chắn muốn xóa "${target?.name || "sinh vật này"}" (${target?.code || "Mã chưa cập nhật"}) khỏi danh sách?`,
      targetSpecies: target,
      targetId: id,
      ids: [id],
      isLoading: false,
    });
  };

  // Confirmed delete callback from ConfirmModal
  const handleConfirmModalAction = async () => {
    setConfirmModal((prev) => ({ ...prev, isLoading: true }));

    if (confirmModal.type === "single") {
      const id = confirmModal.targetId;
      const target = confirmModal.targetSpecies;
      try {
        await deleteAdminSpecies(id);
        setSpeciesList((prev) => prev.filter((sp) => sp.id !== id));
        setCheckedIds((prev) => prev.filter((item) => item !== id));
        if (selectedRowId === id) setSelectedRowId(null);
        showToast(
          isEn
            ? `Successfully deleted "${target?.name || "species"}".`
            : `Đã xóa "${target?.name || "sinh vật"}" thành công.`,
          "success",
        );
        setConfirmModal({
          isOpen: false,
          type: null,
          title: "",
          message: "",
          targetSpecies: null,
          targetId: null,
          ids: [],
          isLoading: false,
        });
      } catch (err) {
        const msg =
          err?.response?.status === 401
            ? isEn
              ? "Session expired. Please log in again."
              : "Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại."
            : isEn
              ? "Unable to delete species. Please try again."
              : "Không thể xóa sinh vật. Vui lòng thử lại.";
        showToast(msg, "error");
        setConfirmModal((prev) => ({ ...prev, isLoading: false }));
      }
    } else if (confirmModal.type === "bulk") {
      const idsToDelete = confirmModal.ids;
      try {
        const { successful, failed } =
          await bulkDeleteAdminSpecies(idsToDelete);
        setSpeciesList((prev) =>
          prev.filter((sp) => !successful.includes(sp.id)),
        );
        setCheckedIds((prev) => prev.filter((id) => !successful.includes(id)));
        if (selectedRowId && successful.includes(selectedRowId)) {
          setSelectedRowId(null);
        }
        if (failed.length > 0) {
          showToast(
            isEn
              ? `Deleted ${successful.length} species, ${failed.length} item(s) failed.`
              : `Đã xóa ${successful.length} sinh vật, có ${failed.length} mục gặp lỗi.`,
            "warning",
          );
        } else {
          showToast(
            isEn
              ? `Successfully deleted ${successful.length} selected species.`
              : `Đã xóa thành công ${successful.length} sinh vật đã chọn.`,
            "success",
          );
        }
        setConfirmModal({
          isOpen: false,
          type: null,
          title: "",
          message: "",
          targetSpecies: null,
          targetId: null,
          ids: [],
          isLoading: false,
        });
      } catch (err) {
        console.error("Lỗi khi xóa hàng loạt sinh vật:", err);
        showToast(
          isEn
            ? "An error occurred while bulk deleting species."
            : "Có lỗi xảy ra khi xóa hàng loạt sinh vật.",
          "error",
        );
        setConfirmModal((prev) => ({ ...prev, isLoading: false }));
      }
    }
  };

  const handleOpenAddModal = () => {
    setEditingSpecies(null);
    setIsAddEditOpen(true);
  };

  const handleOpenEditModal = (sp, e) => {
    if (e) e.stopPropagation();
    setEditingSpecies(sp);
    setIsAddEditOpen(true);
  };

  const handleSaveSpeciesModal = async (form) => {
    if (editingSpecies) {
      try {
        const res = await updateAdminSpecies(editingSpecies.id, form);
        if (res?.success && res?.data) {
          const updated = mapSpeciesFromApi(res.data);
          const localizedUpdated = localizeSpecies(updated, isEn);
          setSpeciesList((prev) =>
            prev.map((sp) => (sp.id === editingSpecies.id ? updated : sp)),
          );
          showToast(
            isEn
              ? `Successfully updated species "${localizedUpdated.name}"!`
              : `Đã cập nhật sinh vật "${localizedUpdated.name}" thành công!`,
            "success",
          );
        } else {
          setRefreshKey((k) => k + 1);
        }
      } catch (err) {
        console.warn("Backend update API fallback:", err.message);
        setRefreshKey((k) => k + 1);
      }
    } else {
      try {
        const res = await createAdminSpecies(form);
        if (res?.success && res?.data) {
          const newSp = mapSpeciesFromApi(res.data);
          const localizedNewSp = localizeSpecies(newSp, isEn);
          setSpeciesList((prev) => [newSp, ...prev]);
          setSelectedRowId(newSp.id);
          showToast(
            isEn
              ? `Successfully created species "${localizedNewSp.name}"!`
              : `Đã tạo mới sinh vật "${localizedNewSp.name}" thành công!`,
            "success",
          );
        } else {
          setRefreshKey((k) => k + 1);
        }
      } catch (err) {
        console.warn("Backend create API fallback:", err.message);
        setRefreshKey((k) => k + 1);
      }
    }
    setIsAddEditOpen(false);
  };

  const handleSelectGroup = (groupId) => {
    setSelectedGroupId(groupId);
    setPage(1);
    setSelectedRowId(null);
    setCheckedIds([]);
  };


  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedConservation("all");
    setSelectedGroupId("all");
    setSortBy(null);
    setSortOrder("asc");
    setPage(1);
  };

  const hasActiveFilters = Boolean(
    searchTerm || selectedConservation !== "all" || selectedGroupId !== "all",
  );

  const handleExportCSV = () => {
    if (!filteredList || filteredList.length === 0) {
      showToast(
        isEn
          ? "No species data available to export CSV"
          : "Không có dữ liệu sinh vật để xuất CSV",
        "warning",
      );
      return;
    }
    const headers = isEn
      ? [
          "Species Code",
          "Species Name",
          "Scientific Name",
          "Group",
          "Habitat Zone",
          "Conservation Status",
          "Views",
          "Status",
          "Date Added",
        ]
      : [
          "Mã SV",
          "Tên sinh vật",
          "Tên khoa học",
          "Nhóm",
          "Vùng sinh sống",
          "Tình trạng bảo tồn",
          "Lượt xem",
          "Trạng thái",
          "Ngày thêm",
        ];

    const rows = filteredList.map((sp) => [
      `"${sp.code || ""}"`,
      `"${(sp.name || "").replace(/"/g, '""')}"`,
      `"${(sp.scientificName || "").replace(/"/g, '""')}"`,
      `"${(sp.groupName || "").replace(/"/g, '""')}"`,
      `"${(sp.location || "").replace(/"/g, '""')}"`,
      `"${(sp.conservation || "").replace(/"/g, '""')}"`,
      sp.views || 0,
      `"${sp.status || ""}"`,
      `"${sp.dateAdded || ""}"`,
    ]);

    const csvContent =
      "\uFEFF" +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `${isEn ? "species_list" : "danh_sach_sinh_vat"}_${new Date().toISOString().slice(0, 10)}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(
      isEn
        ? `Successfully exported ${filteredList.length} species to CSV!`
        : `Đã xuất thành công ${filteredList.length} sinh vật ra file CSV!`,
      "success",
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* ── TOP HEADER TITLE & ACTION BUTTONS ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1
            className={`text-2xl md:text-3xl font-bold font-heading tracking-tight ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            {isEn ? "Species Management" : "Quản lý sinh vật"}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleExportCSV}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs md:text-sm font-bold transition-all cursor-pointer shadow-md active:scale-95 ${
              isDark
                ? "bg-white/10 hover:bg-white/15 border-white/20 text-white"
                : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700 shadow-sm"
            }`}
            title={
              isEn
                ? "Export filtered species list to Excel/CSV"
                : "Xuất danh sách sinh vật đang lọc ra file Excel/CSV"
            }
          >
            <Download size={16} />
            <span>{isEn ? "Export CSV" : "Xuất CSV"}</span>
          </button>

          <button
            onClick={() => setIsApiSyncOpen(true)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs md:text-sm font-bold transition-all cursor-pointer shadow-md active:scale-95 ${
              isDark
                ? "bg-[#284980] hover:bg-[#345ba0] border-white/20 text-white"
                : "bg-white hover:bg-slate-50 border-slate-200 text-indigo-700 shadow-sm"
            }`}
          >
            <RefreshCw size={16} />
            <span>
              {isEn
                ? `API Sync (${pagination.total || speciesList.length})`
                : `Đồng bộ API (${pagination.total || speciesList.length})`}
            </span>
          </button>

          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs md:text-sm font-semibold shadow-sm border border-sky-400/20 transition-all cursor-pointer active:scale-95"
          >
            <Plus size={16} />
            <span>{isEn ? "Add Species" : "Thêm sinh vật"}</span>
          </button>
        </div>
      </div>

      {/* ── AUTH ERROR / SESSION EXPIRED BANNER ── */}
      {authError && (
        <div
          className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all shadow-lg ${
            isDark
              ? "bg-amber-500/10 border-amber-500/30 text-amber-200"
              : "bg-amber-50 border-amber-200 text-amber-900"
          }`}
        >
          <div className="flex items-start sm:items-center gap-3">
            <AlertTriangle
              className="text-amber-400 shrink-0 mt-0.5 sm:mt-0"
              size={22}
            />
            <div className="text-xs sm:text-sm">
              {isEn ? (
                <>
                  <span className="font-bold">
                    Admin login session has expired or is invalid (401).
                  </span>{" "}
                  Please sign in again with the Admin account (
                  <strong>adminOcean@gmail.com</strong>) to load species data and
                  perform synchronization.
                </>
              ) : (
                <>
                  <span className="font-bold">
                    Phiên đăng nhập quản trị đã hết hạn hoặc không hợp lệ (401).
                  </span>{" "}
                  Vui lòng đăng nhập lại tài khoản Admin (
                  <strong>adminOcean@gmail.com</strong>) để tải dữ liệu sinh vật và
                  thực hiện đồng bộ.
                </>
              )}
            </div>
          </div>
          <button
            onClick={() => {
              clearStoredAuth();
              navigate("/login");
            }}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all shrink-0 cursor-pointer active:scale-95"
          >
            <LogIn size={15} />
            <span>{isEn ? "Sign in again" : "Đăng nhập lại"}</span>
          </button>
        </div>
      )}

      {/* Bố cục bộ lọc và bảng dữ liệu */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Filter Sidebar */}
        <div className="lg:col-span-3">
          <SpeciesFilterSidebar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedConservation={selectedConservation}
            setSelectedConservation={setSelectedConservation}
            groups={groups}
            selectedGroupId={selectedGroupId}
            setSelectedGroupId={handleSelectGroup}
          />
        </div>

        {/* Right Column: Species Bulk Actions Bar & Species Table */}
        <div className="lg:col-span-9 space-y-4">
          {/* Thanh tác vụ hàng loạt */}
          <SpeciesBulkActionsBar
            selectedCount={checkedIds.length}
            onClearSelection={() => setCheckedIds([])}
            onBulkSetVisibility={handleBulkSetVisibility}
            onBulkDelete={handleRequestBulkDelete}
            isProcessing={isBulkProcessing}
          />

          {/* Bảng sinh vật */}
          <SpeciesTable
            isLoading={isLoading}
            filteredList={filteredList}
            totalCount={pagination.total}
            selectedRowId={selectedRowId}
            setSelectedRowId={setSelectedRowId}
            checkedIds={checkedIds}
            handleToggleCheckAll={handleToggleCheckAll}
            handleToggleCheckRow={handleToggleCheckRow}
            handleToggleVisibility={handleToggleVisibility}
            handleOpenEditModal={handleOpenEditModal}
            handleDelete={handleDelete}
            selectedSpecies={selectedSpecies}
            activeDetailTab={activeDetailTab}
            setActiveDetailTab={setActiveDetailTab}
            // Sorting props
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
            // Empty state helpers
            onResetFilters={handleResetFilters}
            onOpenAddModal={handleOpenAddModal}
            hasActiveFilters={hasActiveFilters}
            // Pagination props
            page={page}
            totalPages={pagination.totalPages}
            perPage={perPage}
            onPageChange={handlePageChange}
            onPerPageChange={handlePerPageChange}
          />
        </div>
      </div>

      {/* ── MODALS ── */}
      <AddEditSpeciesModal
        isOpen={isAddEditOpen}
        onClose={() => setIsAddEditOpen(false)}
        onSave={handleSaveSpeciesModal}
        editingSpecies={editingSpecies}
      />

      <ApiSyncModal
        isOpen={isApiSyncOpen}
        onClose={() => setIsApiSyncOpen(false)}
        onSyncAll={() => {
          setRefreshKey((k) => k + 1);
          setIsApiSyncOpen(false);
        }}
      />

      {/* Modal xác nhận */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title={confirmModal.title}
        message={confirmModal.message}
        confirmText={
          confirmModal.type === "bulk"
            ? isEn
              ? "Delete all selected"
              : "Xóa tất cả đã chọn"
            : isEn
              ? "Confirm delete"
              : "Xác nhận xóa"
        }
        variant="danger"
        isLoading={confirmModal.isLoading}
        onConfirm={handleConfirmModalAction}
        onClose={() =>
          setConfirmModal({
            isOpen: false,
            type: null,
            title: "",
            message: "",
            targetSpecies: null,
            targetId: null,
            ids: [],
            isLoading: false,
          })
        }
      />

      {/* ── TOAST NOTIFICATIONS ── */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
