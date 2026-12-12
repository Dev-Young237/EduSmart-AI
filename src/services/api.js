/**
 * EduSmart AI — API Service Layer
 *
 * Central axios instance for all backend communication.
 * - Base URL loaded from VITE_API_BASE_URL env variable
 * - Bearer token automatically attached to every authenticated request
 * - 401 responses trigger automatic logout + redirect to home
 * - All errors are normalized for consistent UI handling
 *
 * To switch backend URL: change VITE_API_BASE_URL in .env — no code changes needed.
 */

import axios from "axios";

// ── Axios instance ─────────────────────────────────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 30000, // 30 seconds
});

// ── Request interceptor — attach Bearer token ──────────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("edusmart_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor — normalize errors ────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    // Token expired or invalid — force logout
    if (status === 401) {
      localStorage.removeItem("edusmart_token");
      localStorage.removeItem("edusmart_user");
      localStorage.removeItem("edusmart_auth");
      window.location.href = "/";
      return Promise.reject({ message: "Session expired. Please log in again.", status: 401 });
    }

    // Extract the most useful error message
    const data = error.response?.data;
    const message =
      data?.message ||
      (data?.errors && Object.values(data.errors).flat()[0]) ||
      error.message ||
      "An unexpected error occurred. Please try again.";

    return Promise.reject({ message, status, raw: data });
  }
);

export default api;

// ─────────────────────────────────────────────────────────────────────────────
// Auth API
// ─────────────────────────────────────────────────────────────────────────────
export const authApi = {
  register: (data)             => api.post("/auth/register", data),
  login:    (email, password)  => api.post("/auth/login", { email, password }),
  logout:   ()                 => api.post("/auth/logout"),
  forgotPassword:     (email)  => api.post("/auth/forgot-password", { email }),
  resetPassword:      (data)   => api.post("/auth/reset-password", data),
  verifyEmail:        (data)   => api.post("/auth/verify-email", data),
  resendVerification: (email)  => api.post("/auth/resend-verification", { email }),
};

// ─────────────────────────────────────────────────────────────────────────────
// User / Profile API
// ─────────────────────────────────────────────────────────────────────────────
export const userApi = {
  me:     ()     => api.get("/user"),
  update: (data) => api.put("/user", data),
  delete: ()     => api.delete("/user"),
};

// ─────────────────────────────────────────────────────────────────────────────
// AI Tutor API
// ─────────────────────────────────────────────────────────────────────────────
export const aiApi = {
  chat: (message, options = {}) =>
    api.post("/ai/chat", {
      message,
      conversation_id: options.conversationId || null,
      subject:     options.subject     || null,
      topic:       options.topic       || null,
      language:    options.language    || "en",
      mode:        options.mode        || "auto",
      weak_topics: options.weakTopics  || undefined,
    }),
  conversations:      ()   => api.get("/ai/conversations"),
  conversation:       (id) => api.get(`/ai/conversations/${id}`),
  deleteConversation: (id) => api.delete(`/ai/conversations/${id}`),
};

// ─────────────────────────────────────────────────────────────────────────────
// Past Papers API
// ─────────────────────────────────────────────────────────────────────────────
export const papersApi = {
  // Student
  list:     (filters = {}) => api.get("/past-papers", { params: filters }),
  show:     (id)           => api.get(`/past-papers/${id}`),
  download: (id)           => api.get(`/past-papers/${id}/download`),

  // Academic Admin
  adminList:     (filters = {}) => api.get("/academic/past-papers", { params: filters }),
  upload: (formData) =>
    api.post("/academic/past-papers", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  update:        (id, data) => api.put(`/academic/past-papers/${id}`, data),
  togglePublish: (id)       => api.patch(`/academic/past-papers/${id}/publish`),
  remove:        (id)       => api.delete(`/academic/past-papers/${id}`),
};

// ─────────────────────────────────────────────────────────────────────────────
// Subjects API
// ─────────────────────────────────────────────────────────────────────────────
export const subjectsApi = {
  list:        ()         => api.get("/subjects"),
  show:        (id)       => api.get(`/subjects/${id}`),
  examSystems: ()         => api.get("/exam-systems"),
  adminList:   ()         => api.get("/academic/subjects"),
  create:      (data)     => api.post("/academic/subjects", data),
  update:      (id, data) => api.put(`/academic/subjects/${id}`, data),
};

// ─────────────────────────────────────────────────────────────────────────────
// Super Admin API
// ─────────────────────────────────────────────────────────────────────────────
export const adminApi = {
  users:       (filters = {}) => api.get("/admin/users", { params: filters }),
  user:        (id)           => api.get(`/admin/users/${id}`),
  suspend:     (id, reason)   => api.patch(`/admin/users/${id}/suspend`, { reason }),
  activate:    (id)           => api.patch(`/admin/users/${id}/activate`),
  deleteUser:  (id)           => api.delete(`/admin/users/${id}`),
  listAdmins:  ()             => api.get("/admin/admins"),
  createAdmin: (data)         => api.post("/admin/admins", data),
  revokeAdmin: (id)           => api.delete(`/admin/admins/${id}`),
  aiUsage:     ()             => api.get("/admin/ai/usage"),
  stats:       ()             => api.get("/admin/stats"),
};

// ─────────────────────────────────────────────────────────────────────────────
// Phase 05: Knowledge Mastery, Exam Simulator, Revision Plan & Analytics
// ─────────────────────────────────────────────────────────────────────────────
export const masteryApi = {
  list:        ()              => api.get("/mastery"),
  weakTopics:  ()              => api.get("/mastery/weak-topics"),
  updateTopic: (topicId, data) => api.post(`/mastery/${topicId}`, data),
};

export const examsApi = {
  history: ()     => api.get("/exams/history"),
  submit:  (data) => api.post("/exams/submit", data),
};

export const revisionApi = {
  list:   ()     => api.get("/revision-plan"),
  create: (data) => api.post("/revision-plan", data),
  toggle: (id)   => api.patch(`/revision-plan/${id}/toggle`),
  remove: (id)   => api.delete(`/revision-plan/${id}`),
};

export const analyticsApi = {
  dashboard: () => api.get("/analytics/dashboard"),
};
