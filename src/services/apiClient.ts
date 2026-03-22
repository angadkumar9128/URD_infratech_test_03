import { auth } from "../firebase";
import type {
  BlogPost,
  ConstructionCostRequest,
  ConstructionCostResult,
  Project,
} from "../types/app";

const resolveApiBase = () => {
  const configured = (import.meta.env.VITE_API_BASE_URL || "").trim();
  if (!configured) return "";

  try {
    const parsed = new URL(configured, window.location.origin);
    const isLocalhostTarget =
      parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
    const isLanClient =
      window.location.hostname !== "localhost" &&
      window.location.hostname !== "127.0.0.1";

    if (isLanClient && isLocalhostTarget) {
      const port = parsed.port || "4000";
      return `${window.location.protocol}//${window.location.hostname}:${port}`;
    }

    return parsed.origin;
  } catch {
    return configured;
  }
};

const API_BASE = resolveApiBase();

const getToken = async () => {
  if (!auth.currentUser) return "";
  return auth.currentUser.getIdToken();
};

const request = async <T>(
  path: string,
  init: RequestInit = {},
  requireAuth = false,
): Promise<T> => {
  const headers = new Headers(init.headers || {});
  if (!headers.has("Content-Type") && !(init.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  if (requireAuth) {
    const token = await getToken();
    if (!token) throw new Error("Authentication required.");
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data as T;
};

export type UsersApiItem = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
  createdAt: string;
  firebase_uid: string;
};

export type DashboardSummary = {
  totalUsers: number;
  totalProjects: number;
  totalBlogs: number;
};

export const upsertCurrentUser = async (payload: {
  name?: string;
  email?: string;
  uid?: string;
}) =>
  request<{ role: "admin" | "user"; user: UsersApiItem }>(
    "/api/users",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
    true,
  );

export const getCurrentUserRole = async () =>
  request<{ role: "admin" | "user"; email: string; name?: string }>(
    "/api/me",
    { method: "GET" },
    true,
  );

export const getDashboardSummary = async () =>
  request<DashboardSummary>("/api/dashboard", { method: "GET" }, true);

export const listUsers = async () =>
  request<{ users: UsersApiItem[] }>("/api/users", { method: "GET" }, true);

export const listProjects = async (params?: {
  status?: "ongoing" | "completed";
  page?: number;
  limit?: number;
}) => {
  const search = new URLSearchParams();
  if (params?.status) search.set("status", params.status);
  if (params?.page) search.set("page", String(params.page));
  if (params?.limit) search.set("limit", String(params.limit));
  const suffix = search.toString() ? `?${search.toString()}` : "";
  return request<{ items: Project[]; total: number; page: number; limit: number }>(
    `/api/projects${suffix}`,
  );
};

export const getProject = async (id: string) =>
  request<{ item: Project }>(`/api/projects/${id}`);

export const createProject = async (payload: Partial<Project>) =>
  request<{ item: Project }>(
    "/api/projects",
    { method: "POST", body: JSON.stringify(payload) },
    true,
  );

export const updateProject = async (id: string, payload: Partial<Project>) =>
  request<{ item: Project }>(
    `/api/projects/${id}`,
    { method: "PUT", body: JSON.stringify(payload) },
    true,
  );

export const deleteProject = async (id: string) =>
  request<{ ok: true }>(`/api/projects/${id}`, { method: "DELETE" }, true);

export const listBlogs = async (params?: { page?: number; limit?: number }) => {
  const search = new URLSearchParams();
  if (params?.page) search.set("page", String(params.page));
  if (params?.limit) search.set("limit", String(params.limit));
  const suffix = search.toString() ? `?${search.toString()}` : "";

  return request<{ items: BlogPost[]; total: number; page: number; limit: number }>(
    `/api/blogs${suffix}`,
  );
};

export const getBlog = async (id: string) => request<{ item: BlogPost }>(`/api/blogs/${id}`);

export const createBlog = async (payload: Partial<BlogPost>) =>
  request<{ item: BlogPost }>(
    "/api/blogs",
    { method: "POST", body: JSON.stringify(payload) },
    true,
  );

export const updateBlog = async (id: string, payload: Partial<BlogPost>) =>
  request<{ item: BlogPost }>(
    `/api/blogs/${id}`,
    { method: "PUT", body: JSON.stringify(payload) },
    true,
  );

export const deleteBlog = async (id: string) =>
  request<{ ok: true }>(`/api/blogs/${id}`, { method: "DELETE" }, true);

export const uploadProjectOrBlogImages = async (
  files: File[],
  urls: string[],
) => {
  const formData = new FormData();

  files.forEach((file) => formData.append("files", file));
  urls.forEach((url) => formData.append("urls", url));

  return request<{ urls: string[] }>(
    "/api/upload",
    {
      method: "POST",
      body: formData,
      headers: {},
    },
    true,
  );
};

export const calculateConstructionCost = async (
  payload: ConstructionCostRequest,
) =>
  request<ConstructionCostResult>("/api/calculate-cost", {
    method: "POST",
    body: JSON.stringify(payload),
  });
