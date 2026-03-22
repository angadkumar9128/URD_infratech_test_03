import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Pencil, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useTranslation } from "react-i18next";
import {
  createBlog,
  createProject,
  deleteBlog,
  deleteProject,
  getDashboardSummary,
  listBlogs,
  listProjects,
  listUsers,
  updateBlog,
  updateProject,
  uploadProjectOrBlogImages,
  type DashboardSummary,
  type UsersApiItem,
} from "../services/apiClient";
import { readFileAsDataUrl } from "../utils/file";
import type { BlogPost, Project } from "../types/app";

const Admin = ({ isAdmin }: { isAdmin: boolean }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<"dashboard" | "projects" | "blogs" | "users">("dashboard");
  const [projects, setProjects] = useState<Project[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [users, setUsers] = useState<UsersApiItem[]>([]);
  const [dashboard, setDashboard] = useState<DashboardSummary>({
    totalUsers: 0,
    totalProjects: 0,
    totalBlogs: 0,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Project form states
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [pTitle, setPTitle] = useState("");
  const [pDesc, setPDesc] = useState("");
  const [pStatus, setPStatus] = useState<"ongoing" | "completed">("ongoing");
  const [pImagesInput, setPImagesInput] = useState("");
  const [pUploadedImages, setPUploadedImages] = useState<string[]>([]);
  const [pUploadFiles, setPUploadFiles] = useState<File[]>([]);
  const [pLoc, setPLoc] = useState("");

  // Blog form states
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [bTitle, setBTitle] = useState("");
  const [bContent, setBContent] = useState("");
  const [bCover, setBCover] = useState("");
  const [bImagesInput, setBImagesInput] = useState("");
  const [bUploadedImages, setBUploadedImages] = useState<string[]>([]);
  const [bUploadFiles, setBUploadFiles] = useState<File[]>([]);

  useEffect(() => {
    if (!isAdmin) navigate("/");
  }, [isAdmin, navigate]);

  const resetProjectForm = () => {
    setEditingProjectId(null);
    setPTitle("");
    setPDesc("");
    setPStatus("ongoing");
    setPImagesInput("");
    setPUploadedImages([]);
    setPUploadFiles([]);
    setPLoc("");
  };

  const resetBlogForm = () => {
    setEditingBlogId(null);
    setBTitle("");
    setBContent("");
    setBCover("");
    setBImagesInput("");
    setBUploadedImages([]);
    setBUploadFiles([]);
  };

  const refreshData = async () => {
    setLoading(true);
    try {
      const [projectsRes, blogsRes, usersRes, dashboardRes] = await Promise.all([
        listProjects({ limit: 200 }),
        listBlogs({ limit: 200 }),
        listUsers(),
        getDashboardSummary(),
      ]);

      setProjects(projectsRes.items || []);
      setBlogs(blogsRes.items || []);
      setUsers(usersRes.users || []);
      setDashboard(dashboardRes);
    } catch (error) {
      console.error("Admin data load failed:", error);
      alert("Failed to load admin data. Please check server and login.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      refreshData();
    }
  }, [isAdmin]);

  const handleProjectImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) {
      setPUploadedImages([]);
      setPUploadFiles([]);
      return;
    }

    setPUploadFiles(files);
    const uploadedImages = await Promise.all(
      files.map((file) => readFileAsDataUrl(file)),
    );
    setPUploadedImages(uploadedImages);
  };

  const handleBlogImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) {
      setBUploadedImages([]);
      setBUploadFiles([]);
      return;
    }

    setBUploadFiles(files);
    const previews = await Promise.all(files.map((file) => readFileAsDataUrl(file)));
    setBUploadedImages(previews);
  };

  const parseUrls = (value: string) =>
    value
      .split(",")
      .map((url) => url.trim())
      .filter((url) => url !== "");

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const imageUrls = parseUrls(pImagesInput);
      const uploadResult = await uploadProjectOrBlogImages(pUploadFiles, imageUrls);

      const payload: Partial<Project> = {
        title: pTitle,
        description: pDesc,
        status: pStatus,
        location: pLoc,
        images:
          uploadResult.urls.length > 0
            ? uploadResult.urls
            : editingProjectId
              ? projects.find((p) => p.id === editingProjectId)?.images || []
              : ["https://picsum.photos/seed/project/800/600"],
      };

      if (editingProjectId) {
        await updateProject(editingProjectId, payload);
      } else {
        await createProject(payload);
      }

      resetProjectForm();
      await refreshData();
    } catch (error) {
      console.error("Project save failed:", error);
      alert((error as Error).message || "Project save failed.");
    } finally {
      setSaving(false);
    }
  };

  const handleAddBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const imageUrls = parseUrls(bImagesInput);
      const uploadResult = await uploadProjectOrBlogImages(bUploadFiles, imageUrls);
      const existing = editingBlogId
        ? blogs.find((blog) => blog.id === editingBlogId)?.images || []
        : [];

      const mergedImages = uploadResult.urls.length > 0 ? uploadResult.urls : existing;
      const coverImage = bCover || mergedImages[0] || "https://picsum.photos/seed/blog/800/600";

      const payload: Partial<BlogPost> = {
        title: bTitle,
        content: bContent,
        coverImage,
        images: mergedImages,
      };

      if (editingBlogId) {
        await updateBlog(editingBlogId, payload);
      } else {
        await createBlog(payload);
      }

      resetBlogForm();
      await refreshData();
    } catch (error) {
      console.error("Blog save failed:", error);
      alert((error as Error).message || "Blog save failed.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!window.confirm(t("common.areYouSure"))) return;
    try {
      await deleteProject(id);
      await refreshData();
    } catch (error) {
      console.error("Delete project failed:", error);
      alert((error as Error).message || "Delete project failed.");
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!window.confirm(t("common.areYouSure"))) return;
    try {
      await deleteBlog(id);
      await refreshData();
    } catch (error) {
      console.error("Delete blog failed:", error);
      alert((error as Error).message || "Delete blog failed.");
    }
  };

  const startEditProject = (project: Project) => {
    setActiveTab("projects");
    setEditingProjectId(project.id);
    setPTitle(project.title);
    setPDesc(project.description);
    setPStatus(project.status);
    setPLoc(project.location || "");
    setPImagesInput(project.images?.join(",") || "");
    setPUploadedImages(project.images || []);
    setPUploadFiles([]);
  };

  const startEditBlog = (blog: BlogPost) => {
    setActiveTab("blogs");
    setEditingBlogId(blog.id);
    setBTitle(blog.title);
    setBContent(blog.content);
    setBCover(blog.coverImage || "");
    setBImagesInput(blog.images?.join(",") || "");
    setBUploadedImages(blog.images || []);
    setBUploadFiles([]);
  };

  if (loading) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-gray-50 flex justify-center items-start">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-3xl font-bold">{t("common.adminDashboard")}</h1>
          <div className="flex flex-wrap gap-2 bg-white p-1 rounded-xl shadow-sm">
            {[
              ["dashboard", "Dashboard"],
              ["projects", t("common.projects")],
              ["blogs", t("common.blogs")],
              ["users", "Users"],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === key ? "bg-emerald-600 text-white" : "text-gray-500"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "dashboard" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <p className="text-xs uppercase tracking-widest text-gray-500">Total Users</p>
              <p className="text-4xl font-bold text-gray-900 mt-3">{dashboard.totalUsers}</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <p className="text-xs uppercase tracking-widest text-gray-500">Total Projects</p>
              <p className="text-4xl font-bold text-gray-900 mt-3">{dashboard.totalProjects}</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <p className="text-xs uppercase tracking-widest text-gray-500">Total Blogs</p>
              <p className="text-4xl font-bold text-gray-900 mt-3">{dashboard.totalBlogs}</p>
            </div>
          </div>
        )}

        {activeTab === "users" && (
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-widest">
                  <tr>
                    <th className="text-left px-6 py-4">Name</th>
                    <th className="text-left px-6 py-4">Email</th>
                    <th className="text-left px-6 py-4">Role</th>
                    <th className="text-left px-6 py-4">Created Date</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-t border-gray-100">
                      <td className="px-6 py-4">{u.name || "-"}</td>
                      <td className="px-6 py-4">{u.email}</td>
                      <td className="px-6 py-4 capitalize">{u.role}</td>
                      <td className="px-6 py-4">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {(activeTab === "projects" || activeTab === "blogs") && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-32">
                <h2 className="text-xl font-bold mb-6">
                  {activeTab === "projects"
                    ? editingProjectId
                      ? "Edit Project"
                      : t("common.addProject")
                    : editingBlogId
                      ? "Edit Blog"
                      : t("common.addBlog")}
                </h2>

                {activeTab === "projects" ? (
                  <form onSubmit={handleAddProject} className="space-y-4">
                    <input
                      value={pTitle}
                      onChange={(e) => setPTitle(e.target.value)}
                      placeholder={t("common.projectTitle")}
                      className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm"
                      required
                    />
                    <textarea
                      value={pDesc}
                      onChange={(e) => setPDesc(e.target.value)}
                      placeholder={t("common.description")}
                      className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm h-32"
                      required
                    />
                    <select
                      value={pStatus}
                      onChange={(e) => setPStatus(e.target.value as any)}
                      className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm"
                    >
                      <option value="ongoing">{t("common.ongoing")}</option>
                      <option value="completed">{t("common.completed")}</option>
                    </select>
                    <input
                      value={pLoc}
                      onChange={(e) => setPLoc(e.target.value)}
                      placeholder={t("common.location")}
                      className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm"
                    />
                    <textarea
                      value={pImagesInput}
                      onChange={(e) => setPImagesInput(e.target.value)}
                      placeholder={t("common.imageUrls")}
                      className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm h-24"
                    />
                    <label className="block">
                      <span className="text-xs text-gray-500 uppercase tracking-wider">
                        Upload images from file explorer
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleProjectImageUpload}
                        className="mt-2 block w-full text-xs text-gray-600 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-3 file:py-2 file:text-emerald-700 file:font-semibold hover:file:bg-emerald-100"
                      />
                    </label>

                    {(pImagesInput.trim() || pUploadedImages.length > 0) && (
                      <div className="flex space-x-2 overflow-x-auto pb-2 no-scrollbar">
                        {pUploadedImages.map((image, i) => (
                          <div
                            key={`project-preview-${i}`}
                            className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-emerald-200"
                          >
                            <img
                              src={image}
                              className="w-full h-full object-cover"
                              alt=""
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={saving}
                      className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors disabled:opacity-60"
                    >
                      {saving
                        ? "Saving..."
                        : editingProjectId
                          ? "Update Project"
                          : t("common.publishProject")}
                    </button>
                    {editingProjectId && (
                      <button
                        type="button"
                        onClick={resetProjectForm}
                        className="w-full border border-gray-200 text-gray-600 py-3 rounded-xl font-semibold"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </form>
                ) : (
                  <form onSubmit={handleAddBlog} className="space-y-4">
                    <input
                      value={bTitle}
                      onChange={(e) => setBTitle(e.target.value)}
                      placeholder={t("common.blogTitle")}
                      className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm"
                      required
                    />
                    <textarea
                      value={bContent}
                      onChange={(e) => setBContent(e.target.value)}
                      placeholder="Content (HTML or rich text)"
                      className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm h-64"
                      required
                    />
                    <input
                      value={bCover}
                      onChange={(e) => setBCover(e.target.value)}
                      placeholder={t("common.coverImageUrl")}
                      className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm"
                    />
                    <textarea
                      value={bImagesInput}
                      onChange={(e) => setBImagesInput(e.target.value)}
                      placeholder={t("common.imageUrls")}
                      className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm h-20"
                    />
                    <label className="block">
                      <span className="text-xs text-gray-500 uppercase tracking-wider">
                        Upload blog images from file explorer
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleBlogImageUpload}
                        className="mt-2 block w-full text-xs text-gray-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-blue-700 file:font-semibold hover:file:bg-blue-100"
                      />
                    </label>

                    {(bCover || bUploadedImages.length > 0) && (
                      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                        {bCover && (
                          <div className="w-20 h-20 rounded-lg overflow-hidden border border-gray-200 shrink-0">
                            <img src={bCover} className="w-full h-full object-cover" alt="" />
                          </div>
                        )}
                        {bUploadedImages.map((image, i) => (
                          <div
                            key={`blog-preview-${i}`}
                            className="w-20 h-20 rounded-lg overflow-hidden border border-blue-200 shrink-0"
                          >
                            <img src={image} className="w-full h-full object-cover" alt="" />
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 max-h-48 overflow-y-auto">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                        Content preview
                      </p>
                      <div className="prose prose-sm max-w-none">
                        <ReactMarkdown>{bContent || "*Preview will appear here*"}</ReactMarkdown>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={saving}
                      className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors disabled:opacity-60"
                    >
                      {saving
                        ? "Saving..."
                        : editingBlogId
                          ? "Update Blog"
                          : t("common.publishBlog")}
                    </button>
                    {editingBlogId && (
                      <button
                        type="button"
                        onClick={resetBlogForm}
                        className="w-full border border-gray-200 text-gray-600 py-3 rounded-xl font-semibold"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </form>
                )}
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="space-y-4">
                {activeTab === "projects"
                  ? projects.map((p) => (
                      <div
                        key={p.id}
                        className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between"
                      >
                        <div className="flex items-center space-x-4">
                          <img
                            src={
                              p.images?.[0] ||
                              "https://picsum.photos/seed/project-admin/200/200"
                            }
                            className="w-16 h-16 rounded-xl object-cover"
                            alt=""
                          />
                          <div>
                            <h3 className="font-bold text-gray-900">{p.title}</h3>
                            <p className="text-xs text-gray-400 capitalize">
                              {p.status}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => startEditProject(p)}
                            className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProject(p.id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))
                  : blogs.map((b) => (
                      <div
                        key={b.id}
                        className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between"
                      >
                        <div className="flex items-center space-x-4">
                          <img
                            src={
                              b.coverImage ||
                              b.images?.[0] ||
                              "https://picsum.photos/seed/blog-admin/200/200"
                            }
                            className="w-16 h-16 rounded-xl object-cover"
                            alt=""
                          />
                          <div>
                            <h3 className="font-bold text-gray-900">{b.title}</h3>
                            <p className="text-xs text-gray-400">
                              {new Date(b.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => startEditBlog(b)}
                            className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteBlog(b.id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
