/* ==========================================================================
   TEAJOY STORE - CENTRALIZED API CONFIGURATION & AUTH INTERCEPTOR
   Tự động xác định Base URL cho API Backend và gắn JWT Token cho các request /api
   ========================================================================== */
const TOKEN_STORAGE_KEY = "teajoy_access_token";
const DEV_STATIC_PORTS = new Set(["5500", "5501", "3000", "8080", "5173", "4173"]);

const APIConfig = {
  getBaseUrl() {
    if (typeof window !== "undefined" && window.location) {
      const { protocol, port } = window.location;
      if ((protocol === "http:" || protocol === "https:") && !DEV_STATIC_PORTS.has(String(port || ""))) {
        return "/api";
      }
    }
    return "http://localhost:5000/api";
  },

  getUrl(path) {
    const base = this.getBaseUrl();
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return `${base}${cleanPath}`;
  },

  getToken() {
    try {
      return localStorage.getItem(TOKEN_STORAGE_KEY) || "";
    } catch (e) {
      return "";
    }
  },

  setToken(token) {
    try {
      if (token) {
        localStorage.setItem(TOKEN_STORAGE_KEY, token);
      } else {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
      }
    } catch (e) {}
  },

  clearToken() {
    try {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch (e) {}
  },

  async request(path, options = {}) {
    const url = path.startsWith("http") ? path : this.getUrl(path);
    const headers = { ...(options.headers || {}) };
    if (!headers["Content-Type"] && options.body && !(options.body instanceof FormData)) {
      headers["Content-Type"] = "application/json";
    }
    const token = this.getToken();
    if (token && !headers.Authorization && !headers.authorization) {
      headers.Authorization = `Bearer ${token}`;
    }
    const response = await fetch(url, { ...options, headers });
    return response;
  }
};

// Interceptor nhẹ tự động chèn Authorization Bearer Token cho mọi fetch gọi tới Backend API
if (typeof window !== "undefined" && typeof window.fetch === "function" && !window.__teajoyFetchPatched) {
  const nativeFetch = window.fetch.bind(window);
  window.fetch = function patchedFetch(input, init = {}) {
    const urlStr = typeof input === "string" ? input : (input && input.url) || "";
    const apiBase = APIConfig.getBaseUrl();
    const isApiCall =
      urlStr.startsWith("/api/") ||
      urlStr === "/api" ||
      urlStr.startsWith(apiBase);

    if (isApiCall) {
      const token = APIConfig.getToken();
      if (token) {
        const nextInit = { ...init };
        if (nextInit.headers instanceof Headers) {
          if (!nextInit.headers.has("Authorization")) {
            nextInit.headers.set("Authorization", `Bearer ${token}`);
          }
        } else {
          const headersObj = { ...(nextInit.headers || {}) };
          if (!headersObj.Authorization && !headersObj.authorization) {
            headersObj.Authorization = `Bearer ${token}`;
          }
          nextInit.headers = headersObj;
        }
        return nativeFetch(input, nextInit);
      }
    }
    return nativeFetch(input, init);
  };
  window.__teajoyFetchPatched = true;
}

window.API_BASE = APIConfig.getBaseUrl();
window.APIConfig = APIConfig;
