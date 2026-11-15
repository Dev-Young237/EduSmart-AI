/**
 * EduSmart AI — Backend API Integration Layer
 * 
 * Prepares clean REST interfaces for integration with:
 * - Laravel 11+ REST API (Endpoints: /api/v1/...)
 * - MySQL relational database (Tables: users, exam_papers, courses, lessons, submissions, revision_tasks)
 * - Cloud Document Storage (S3 / GCP Cloud Storage for official PDF examination papers)
 * 
 * Strict architectural rule: Secrets and private API keys are never exposed in frontend code.
 * In production, requests will carry Bearer token authentication from AuthContext.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api/v1";

class ApiService {
  constructor() {
    this.token = null;
  }

  setToken(token) {
    this.token = token;
  }

  getHeaders() {
    const headers = {
      "Content-Type": "application/json",
      "Accept": "application/json"
    };
    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`;
    }
    return headers;
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...options.headers
      }
    };

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `API Request failed with status ${response.status}`);
      }
      return await response.json();
    } catch (err) {
      // In development or when backend is unavailable, return simulated structured data
      console.warn(`[ApiService] Offline fallback active for ${endpoint}:`, err.message);
      return null;
    }
  }

  // --- Auth Endpoints ---
  async login(credentials) {
    return this.request("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials)
    });
  }

  async register(userData) {
    return this.request("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData)
    });
  }

  async verifyCode(code) {
    return this.request("/auth/verify-email", {
      method: "POST",
      body: JSON.stringify({ code })
    });
  }

  async requestPasswordReset(email) {
    return this.request("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email })
    });
  }

  // --- Past Papers Endpoints ---
  async fetchPapers(filters = {}) {
    const params = new URLSearchParams(filters).toString();
    return this.request(`/papers?${params}`);
  }

  async fetchPaperById(id) {
    return this.request(`/papers/${id}`);
  }

  // --- Examination Simulator Endpoints ---
  async fetchExamSimulation(examCode, subject, year) {
    return this.request(`/simulations/start`, {
      method: "POST",
      body: JSON.stringify({ examCode, subject, year })
    });
  }

  async submitExam(simulationId, answers) {
    return this.request(`/simulations/${simulationId}/submit`, {
      method: "POST",
      body: JSON.stringify({ answers })
    });
  }

  // --- Courses & Lessons Endpoints ---
  async fetchCourses(query = "") {
    return this.request(`/courses?q=${encodeURIComponent(query)}`);
  }

  async fetchLesson(lessonId) {
    return this.request(`/lessons/${lessonId}`);
  }

  // --- Knowledge Mastery Map Endpoints ---
  async fetchMasteryTree(system, level) {
    return this.request(`/mastery-map?system=${system}&level=${level}`);
  }

  // --- Revision Planner Endpoints ---
  async fetchTasks() {
    return this.request(`/planner/tasks`);
  }

  async createTask(task) {
    return this.request(`/planner/tasks`, {
      method: "POST",
      body: JSON.stringify(task)
    });
  }

  async updateTaskStatus(taskId, done) {
    return this.request(`/planner/tasks/${taskId}`, {
      method: "PATCH",
      body: JSON.stringify({ done })
    });
  }
}

export const api = new ApiService();
