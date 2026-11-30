import axios from "axios";
import { getStoredToken } from "../utils/auth";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

const getAuthHeaders = () => {
  const token = getStoredToken();
  return {
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
  };
};

/**
 * Fetch species anatomy data from Backend PostgreSQL database
 * @param {string|number} speciesIdOrSlug - Species ID, Code or Slug
 * @returns {Promise<Array|null>} Array of anatomy objects or null on fallback
 */
export const fetchSpeciesAnatomy = async (speciesIdOrSlug) => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/species/${speciesIdOrSlug}/anatomy`
    );
    if (response.data && response.data.success) {
      const rawAnatomy = response.data.data.anatomy || [];
      return rawAnatomy.map((item) => ({
        id: `a${item.sortOrder || item.id}`,
        labelVi: item.partName,
        labelEn: item.partName,
        latinName: item.latinName,
        system: item.system || "nervous",
        descVi: item.description,
        descEn: item.description,
        x: item.hotspotX ? Number(item.hotspotX) : 50,
        y: item.hotspotY ? Number(item.hotspotY) : 50,
        svgRx: item.svgRx ? Number(item.svgRx) : 5,
        svgRy: item.svgRy ? Number(item.svgRy) : 5,
        medicalData: item.medicalData,
        pos3D: item.pos3D,
      }));
    }
    return null;
  } catch (error) {
    console.warn("Backend Anatomy API offline/fallback:", error.message);
    return null;
  }
};

/**
 * Admin: Get species list with filters and pagination
 */
export const fetchAdminSpeciesList = async (params = {}) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/admin/species`, {
      params,
      ...getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error("Lỗi khi gọi API danh sách sinh vật admin:", error);
    throw error;
  }
};

/**
 * Admin: Get species detail by ID
 */
export const fetchAdminSpeciesById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/admin/species/${id}`, getAuthHeaders());
    return response.data;
  } catch (error) {
    console.error("Lỗi khi lấy chi tiết sinh vật admin:", error);
    throw error;
  }
};

/**
 * Admin: Create new species
 */
export const createAdminSpecies = async (speciesData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/admin/species`, speciesData, getAuthHeaders());
    return response.data;
  } catch (error) {
    console.error("Lỗi khi tạo sinh vật mới:", error);
    throw error;
  }
};

/**
 * Admin: Update existing species
 */
export const updateAdminSpecies = async (id, speciesData) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/admin/species/${id}`, speciesData, getAuthHeaders());
    return response.data;
  } catch (error) {
    console.error("Lỗi khi cập nhật sinh vật:", error);
    throw error;
  }
};

/**
 * Admin: Thay đổi trạng thái hiển thị sinh vật
 */
export const toggleSpeciesVisibility = async (id, isVisible) => {
  try {
    const response = await axios.patch(
      `${API_BASE_URL}/admin/species/${id}/visibility`,
      { is_visible: isVisible },
      getAuthHeaders()
    );
    return response.data;
  } catch (error) {
    console.error("Lỗi khi đổi trạng thái ẩn/hiển thị:", error);
    throw error;
  }
};

/**
 * Admin: Soft delete species
 */
export const deleteAdminSpecies = async (id) => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/admin/species/${id}`, getAuthHeaders());
    return response.data;
  } catch (error) {
    console.error("Lỗi khi xóa sinh vật:", error);
    throw error;
  }
};

/**
 * Admin: Bulk soft delete multiple species
 */
export const bulkDeleteAdminSpecies = async (ids = []) => {
  if (!ids.length) return { successful: [], failed: [] };
  const results = await Promise.allSettled(
    ids.map((id) => deleteAdminSpecies(id))
  );
  const successful = [];
  const failed = [];
  results.forEach((res, index) => {
    if (res.status === "fulfilled") {
      successful.push(ids[index]);
    } else {
      failed.push({ id: ids[index], reason: res.reason?.message });
    }
  });
  return { successful, failed };
};

/**
 * Admin: Bulk toggle visibility for multiple species
 */
export const bulkToggleSpeciesVisibility = async (ids = [], isVisible) => {
  if (!ids.length) return { successful: [], failed: [] };
  const results = await Promise.allSettled(
    ids.map((id) => toggleSpeciesVisibility(id, isVisible))
  );
  const successful = [];
  const failed = [];
  results.forEach((res, index) => {
    if (res.status === "fulfilled") {
      successful.push(ids[index]);
    } else {
      failed.push({ id: ids[index], reason: res.reason?.message });
    }
  });
  return { successful, failed };
};

/**
 * Admin: Đồng bộ sinh vật từ API ngoài
 */
export const syncSpeciesFromApi = async (syncData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/admin/species/sync`, syncData, getAuthHeaders());
    return response.data;
  } catch (error) {
    console.error("Lỗi khi đồng bộ API bên ngoài:", error);
    throw error;
  }
};

/**
 * Admin: Fetch live health status of GBIF, iNaturalist, OBIS APIs and incomplete species from DB
 */
export const fetchApiSyncStatus = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/admin/species/sync-status`, getAuthHeaders());
    return response.data;
  } catch (error) {
    console.error("Lỗi khi lấy trạng thái đồng bộ API:", error);
    throw error;
  }
};

/**
 * Admin: Retry sync for single species by ID
 */
export const retrySyncSpeciesItem = async (id) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/admin/species/sync-item/${id}`, {}, getAuthHeaders());
    return response.data;
  } catch (error) {
    console.error("Lỗi khi thử lại đồng bộ loài:", error);
    throw error;
  }
};

/**
 * Admin: Sync all incomplete species in bulk
 */
export const syncAllIncompleteSpecies = async () => {
  try {
    const response = await axios.post(`${API_BASE_URL}/admin/species/sync-all`, {}, getAuthHeaders());
    return response.data;
  } catch (error) {
    console.error("Lỗi khi đồng bộ hàng loạt:", error);
    throw error;
  }
};

/**
 * Tra cứu phân loại học sinh vật qua API
 */
export const searchSpeciesTaxonomy = async (query, provider = "auto") => {
  try {
    const response = await axios.get(`${API_BASE_URL}/species/taxonomy-search`, {
      params: { q: query, provider },
    });
    return response.data;
  } catch (error) {
    console.error("Lỗi khi gọi Backend Taxonomy API:", error);
    throw error;
  }
};

/**
 * Tải tệp lên hệ thống lưu trữ
 * @param {File} file Tệp từ máy tính
 * @returns {Promise<{url: string, filename: string}>}
 */
export const uploadMediaFile = async (file) => {
  try {
    const base64 = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });

    const response = await axios.post(
      `${API_BASE_URL}/upload`,
      {
        filename: file.name,
        fileData: base64,
        mimeType: file.type,
      },
      getAuthHeaders()
    );

    return response.data;
  } catch (error) {
    console.error("Lỗi khi upload tệp từ máy tính:", error);
    throw error;
  }
};

/**
 * Tra cứu danh sách âm thanh đại dương
 * @param {string} category Phân loại tab
 */
export const getOceanAudioLibrary = async (category = "Tất cả") => {
  try {
    const response = await axios.get(`${API_BASE_URL}/species/audio-library`, {
      params: { category },
    });
    return response.data;
  } catch (error) {
    console.error("Lỗi khi tải Kho âm thanh đại dương:", error);
    throw error;
  }
};

/**
 * Tìm kiếm nâng cao âm thanh đại dương trực tiếp từ Freesound.org API
 * @param {string} query Từ khóa tìm kiếm
 */
export const searchOceanAudioAdvanced = async (query = "") => {
  try {
    const response = await axios.get(`${API_BASE_URL}/species/audio-search`, {
      params: { q: query },
    });
    return response.data;
  } catch (error) {
    console.error("Lỗi khi tìm kiếm nâng cao âm thanh đại dương:", error);
    throw error;
  }
};

/**
 * Lấy danh sách nhóm sinh vật biển
 */
export const fetchSpeciesGroups = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/species/groups`);
    return response.data;
  } catch (error) {
    console.error("Lỗi khi lấy danh sách nhóm loài:", error);
    throw error;
  }
};

/**
 * Lấy danh sách tầng nước đại dương
 */
export const fetchOceanZones = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/species/zones`);
    return response.data;
  } catch (error) {
    console.error("Lỗi khi lấy danh sách tầng biển:", error);
    throw error;
  }
};

/**
 * Lấy danh sách trạng thái bảo tồn IUCN
 */
export const fetchConservationStatuses = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/species/statuses`);
    return response.data;
  } catch (error) {
    console.error("Lỗi khi lấy danh sách trạng thái bảo tồn:", error);
    throw error;
  }
};

/**
 * Lấy danh sách địa điểm thám hiểm đại dương
 */
export const fetchOceanLocations = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/species/locations`);
    return response.data;
  } catch (error) {
    console.error("Lỗi khi lấy danh sách địa điểm đại dương:", error);
    throw error;
  }
};

/**
 * Quản lý nguồn API
 */

/**
 * Lấy danh sách tất cả các nguồn API Providers
 * @param {boolean} includePing Nếu true, backend sẽ đo ping kết nối thời gian thực
 */
export const fetchAdminApiProviders = async (includePing = false) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/admin/api-providers`, {
      ...getAuthHeaders(),
      params: { ping: includePing ? "1" : "0" },
    });
    return response.data;
  } catch (error) {
    console.error("Lỗi khi lấy danh sách API Providers:", error);
    throw error;
  }
};

/**
 * Thêm nguồn API mới
 */
export const createAdminApiProvider = async (providerData) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/admin/api-providers`,
      providerData,
      getAuthHeaders()
    );
    return response.data;
  } catch (error) {
    console.error("Lỗi khi thêm nguồn API:", error);
    throw error;
  }
};

/**
 * Cập nhật nguồn API
 */
export const updateAdminApiProvider = async (id, providerData) => {
  try {
    const response = await axios.put(
      `${API_BASE_URL}/admin/api-providers/${id}`,
      providerData,
      getAuthHeaders()
    );
    return response.data;
  } catch (error) {
    console.error("Lỗi khi cập nhật nguồn API:", error);
    throw error;
  }
};

/**
 * Xóa nguồn API
 */
export const deleteAdminApiProvider = async (id) => {
  try {
    const response = await axios.delete(
      `${API_BASE_URL}/admin/api-providers/${id}`,
      getAuthHeaders()
    );
    return response.data;
  } catch (error) {
    console.error("Lỗi khi xóa nguồn API:", error);
    throw error;
  }
};

/**
 * Kiểm tra kết nối / Ping Test một nguồn API
 */
export const testAdminApiProvider = async (id, testData = null) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/admin/api-providers/${id}/test`,
      testData || {},
      getAuthHeaders()
    );
    return response.data;
  } catch (error) {
    console.error("Lỗi khi test kết nối API:", error);
    throw error;
  }
};

/**
 * Lấy chi tiết một loài sinh vật biển theo ID, Slug hoặc Code từ cơ sở dữ liệu
 * @param {string|number} idOrSlug
 * @returns {Promise<Object|null>}
 */
export const fetchSpeciesDetail = async (idOrSlug) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/species/${idOrSlug}`);
    if (response.data && response.data.success) {
      return response.data.data;
    }
    return null;
  } catch (error) {
    console.warn(`Không thể lấy chi tiết loài ${idOrSlug} từ API:`, error.message);
    return null;
  }
};

/**
 * Lấy tối đa 4 loài sinh vật tương tự từ cơ sở dữ liệu (cùng nhóm hoặc cùng tầng nước)
 * @param {string|number} idOrSlug
 * @returns {Promise<Array>}
 */
export const fetchRelatedSpecies = async (idOrSlug) => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/species/${encodeURIComponent(idOrSlug)}/related`
    );
    if (response.data && response.data.success && Array.isArray(response.data.data)) {
      return response.data.data;
    }
    return [];
  } catch (error) {
    console.warn(`Không thể lấy sinh vật tương tự cho ${idOrSlug}:`, error.message);
    return [];
  }
};

/**
 * Lấy danh sách loài sinh vật biển công khai có bộ lọc và phân trang
 * @param {Object} params
 * @returns {Promise<{ success: boolean, data: Array, pagination: Object }>}
 */
export const fetchSpeciesList = async (params = {}) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/species`, { params });
    return response.data;
  } catch (error) {
    console.error("Lỗi khi tải danh sách sinh vật:", error);
    throw error;
  }
};

/**
 * Toggle trạng thái yêu thích của loài sinh vật
 * @param {string|number} idOrSlug
 * @returns {Promise<{ success: boolean, isFavorited: boolean, message: string }>}
 */
export const toggleSpeciesFavorite = async (idOrSlug) => {
  const response = await axios.post(
    `${API_BASE_URL}/species/${encodeURIComponent(idOrSlug)}/favorite`,
    {},
    getAuthHeaders()
  );
  return response.data;
};

/**
 * Kiểm tra trạng thái yêu thích của một loài sinh vật
 * @param {string|number} idOrSlug
 * @returns {Promise<{ success: boolean, isFavorited: boolean }>}
 */
export const getSpeciesFavoriteStatus = async (idOrSlug) => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/species/${encodeURIComponent(idOrSlug)}/favorite-status`,
      getAuthHeaders()
    );
    return response.data;
  } catch {
    return { success: false, isFavorited: false };
  }
};

/**
 * Lấy danh sách phân bố sinh vật và địa điểm trên bản đồ Biển Đông từ Backend
 */
export const fetchMapDistribution = async () => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/species/map-distribution?_t=${Date.now()}`
    );
    if (response.data && response.data.success) {
      return response.data.data;
    }
    return null;
  } catch (error) {
    console.warn("Map distribution API fallback:", error.message);
    return null;
  }
};

/**
 * Lấy phân bố sinh vật theo độ sâu đại dương (Thước đo độ sâu Biển Đông)
 */
export const fetchDepthDistribution = async () => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/species/depth-distribution?_t=${Date.now()}`
    );
    if (response.data && response.data.success) {
      return response.data.data;
    }
    return null;
  } catch (error) {
    console.warn("Depth distribution API fallback:", error.message);
    return null;
  }
};



