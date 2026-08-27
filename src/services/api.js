import axios from "axios";

const api = axios.create({
  baseURL: "http://87.248.139.224:8000/api/",
  headers: { "Content-Type": "application/json" },
});

// ---------- کش ----------
const cache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 دقیقه

// interceptor درخواست: اگر GET و کش معتبر بود، adapter رو جایگزین کن
api.interceptors.request.use((config) => {
  if (config.method === "get" && !config.bypassCache) {
    const key = config.url + JSON.stringify(config.params || {});
    const cached = cache.get(key);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      config.adapter = () =>
        Promise.resolve({
          data: cached.data,
          status: 200,
          statusText: "OK",
          headers: {},
          config,
          request: {},
        });
    }
  }
  return config;
});

// interceptor پاسخ: ذخیره‌ی خودکار پاسخ‌های GET موفق
api.interceptors.response.use((response) => {
  if (response.config.method === "get" && response.status === 200) {
    const key =
      response.config.url + JSON.stringify(response.config.params || {});
    cache.set(key, {
      data: response.data,
      timestamp: Date.now(),
    });
  }
  return response;
});

// ---------- مدیریت Refresh خودکار ----------
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

// الصاق access token (به جز لاگین)
api.interceptors.request.use(
  (config) => {
    if (config.url.includes("/accounts/login/")) return config;
    const token = localStorage.getItem("accessToken");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error),
);

// رفرش خودکار در صورت ۴۰۱
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = localStorage.getItem("refreshToken");
      if (!refreshToken) {
        window.location.href = "/LoginRegister";
        return Promise.reject(error);
      }

      try {
        const { data } = await axios.post(
          "http://87.248.139.224:80/api/accounts/refresh/",
          { refresh: refreshToken },
        );
        localStorage.setItem("accessToken", data.access);
        originalRequest.headers.Authorization = `Bearer ${data.access}`;
        processQueue(null, data.access);
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        window.location.href = "/LoginRegister";
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  },
);

export default api;
