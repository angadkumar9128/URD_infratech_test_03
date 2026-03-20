import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Plus, Image as ImageIcon } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useTranslation } from "react-i18next";
import {
  collection,
  addDoc,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { auth, db, handleFirestoreError, OperationType } from "../firebase";
import { readFileAsDataUrl } from "../utils/file";
import type { BlogPost, Project } from "../types/app";
import { ADMIN_TEST_USERNAME } from "../constants/app";

const Admin = ({ isAdmin }: { isAdmin: boolean }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"projects" | "blogs">("projects");
  const [projects, setProjects] = useState<Project[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);

  // Form states
  const [pTitle, setPTitle] = useState("");
  const [pDesc, setPDesc] = useState("");
  const [pStatus, setPStatus] = useState<"ongoing" | "completed">("ongoing");
  const [pImagesInput, setPImagesInput] = useState(""); // Comma separated URLs
  const [pUploadedImages, setPUploadedImages] = useState<string[]>([]);
  const [pLoc, setPLoc] = useState("");

  const [bTitle, setBTitle] = useState("");
  const [bContent, setBContent] = useState("");
  const [bCover, setBCover] = useState("");
  const [bCoverUpload, setBCoverUpload] = useState("");

  useEffect(() => {
    if (!isAdmin) navigate("/");
  }, [isAdmin]);

  useEffect(() => {
    const unsubP = onSnapshot(collection(db, "projects"), (s) => {
      setProjects(s.docs.map((d) => ({ id: d.id, ...d.data() }) as Project));
    });
    const unsubB = onSnapshot(collection(db, "blogs"), (s) => {
      setBlogs(s.docs.map((d) => ({ id: d.id, ...d.data() }) as BlogPost));
    });
    return () => {
      unsubP();
      unsubB();
    };
  }, []);

  const handleProjectImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) {
      setPUploadedImages([]);
      return;
    }
    const uploadedImages = await Promise.all(
      files.map((file) => readFileAsDataUrl(file)),
    );
    setPUploadedImages(uploadedImages);
  };

  const handleBlogCoverUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) {
      setBCoverUpload("");
      return;
    }
    const coverDataUrl = await readFileAsDataUrl(file);
    setBCoverUpload(coverDataUrl);
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser?.uid) {
      alert(
        "You are in local admin test mode. For Firestore write access, sign in with an authorized Firebase admin account (Google) and ensure domain is authorized.",
      );
    }
    try {
      const imageUrls = pImagesInput
        .split(",")
        .map((url) => url.trim())
        .filter((url) => url !== "");
      const images = [...imageUrls, ...pUploadedImages];
      await addDoc(collection(db, "projects"), {
        title: pTitle,
        description: pDesc,
        status: pStatus,
        images:
          images.length > 0
            ? images
            : ["https://picsum.photos/seed/project/800/600"],
        location: pLoc,
        createdAt: new Date().toISOString(),
        authorId: auth.currentUser?.uid || ADMIN_TEST_USERNAME,
      });
      setPTitle("");
      setPDesc("");
      setPLoc("");
      setPImagesInput("");
      setPUploadedImages([]);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, "projects");
    }
  };

  const handleAddBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser?.uid) {
      alert(
        "You are in local admin test mode. For Firestore write access, sign in with an authorized Firebase admin account (Google) and ensure domain is authorized.",
      );
    }
    try {
      await addDoc(collection(db, "blogs"), {
        title: bTitle,
        content: bContent,
        coverImage:
          bCover || bCoverUpload || "https://picsum.photos/seed/blog/800/600",
        createdAt: new Date().toISOString(),
        authorId: auth.currentUser?.uid || ADMIN_TEST_USERNAME,
      });
      setBTitle("");
      setBContent("");
      setBCover("");
      setBCoverUpload("");
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, "blogs");
    }
  };

  const handleDelete = async (coll: string, id: string) => {
    if (!window.confirm(t("common.areYouSure"))) return;
    try {
      await deleteDoc(doc(db, coll, id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, coll);
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-3xl font-bold">{t("common.adminDashboard")}</h1>
          <div className="flex space-x-2 bg-white p-1 rounded-xl shadow-sm">
            <button
              onClick={() => setActiveTab("projects")}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === "projects" ? "bg-emerald-600 text-white" : "text-gray-500"}`}
            >
              {t("common.projects")}
            </button>
            <button
              onClick={() => setActiveTab("blogs")}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === "blogs" ? "bg-emerald-600 text-white" : "text-gray-500"}`}
            >
              {t("common.blogs")}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-32">
              <h2 className="text-xl font-bold mb-6">
                {activeTab === "projects"
                  ? t("common.addProject")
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

                  {/* Image Preview */}
                  {(pImagesInput.trim() || pUploadedImages.length > 0) && (
                    <div className="flex space-x-2 overflow-x-auto pb-2 no-scrollbar">
                      {pImagesInput.split(",").map(
                        (url, i) =>
                          url.trim() && (
                            <div
                              key={i}
                              className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-gray-200"
                            >
                              <img
                                src={url.trim()}
                                className="w-full h-full object-cover"
                                alt=""
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          ),
                      )}
                      {pUploadedImages.map((image, i) => (
                        <div
                          key={`uploaded-${i}`}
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
                    className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors"
                  >
                    {t("common.publishProject")}
                  </button>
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
                    placeholder={t("common.contentMarkdown")}
                    className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm h-64"
                    required
                  />
                  <input
                    value={bCover}
                    onChange={(e) => setBCover(e.target.value)}
                    placeholder={t("common.coverImageUrl")}
                    className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm"
                  />
                  <label className="block">
                    <span className="text-xs text-gray-500 uppercase tracking-wider">
                      Upload blog cover from file explorer
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleBlogCoverUpload}
                      className="mt-2 block w-full text-xs text-gray-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-blue-700 file:font-semibold hover:file:bg-blue-100"
                    />
                  </label>
                  {(bCover || bCoverUpload) && (
                    <div className="w-full h-32 rounded-xl overflow-hidden border border-gray-200">
                      <img
                        src={bCover || bCoverUpload}
                        className="w-full h-full object-cover"
                        alt=""
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                  <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 max-h-48 overflow-y-auto">
                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                      Markdown preview
                    </p>
                    <div className="prose prose-sm max-w-none">
                      <ReactMarkdown>{bContent || "*Preview will appear here*"}</ReactMarkdown>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors"
                  >
                    {t("common.publishBlog")}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* List */}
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
                      <button
                        onClick={() => handleDelete("projects", p.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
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
                      <button
                        onClick={() => handleDelete("blogs", b.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
