import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MapPin, Loader2, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import ReactMarkdown from "react-markdown";
import { getProject } from "../services/apiClient";
import type { Project } from "../types/app";
import { hasHtmlMarkup, isLikelyMarkdown, normalizeRichTextInput } from "../utils/content";

const ProjectDetail = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const loadProject = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        const response = await getProject(id);
        setProject(response.item);
        setCurrentImageIndex(0);
      } catch (error) {
        console.error("Failed to load project:", error);
        setProject(null);
      } finally {
        setLoading(false);
      }
    };

    loadProject();
  }, [id]);

  if (loading)
    return (
      <div className="pt-40 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );

  if (!project)
    return (
      <div className="pt-32 pb-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 mb-8">{t("common.projectNotFound")}</p>
          <div className="text-center">
            <Link
              to="/projects"
              className="inline-flex items-center rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <ChevronRight className="w-4 h-4 mr-2 rotate-180" />
              {t("common.backToProjects")}
            </Link>
          </div>
        </div>
      </div>
    );

  const projectImages =
    Array.isArray(project.images) && project.images.length > 0
      ? project.images
      : ["https://picsum.photos/seed/project-detail/1200/800"];
  const descriptionText = normalizeRichTextInput(project.description || "");
  const descriptionIsMarkdown = isLikelyMarkdown(descriptionText);
  const descriptionHasHtml = !descriptionIsMarkdown && hasHtmlMarkup(descriptionText);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % projectImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + projectImages.length) % projectImages.length,
    );
  };

  return (
    <div className="pt-28 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            to="/projects"
            className="inline-flex items-center rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <ChevronRight className="w-4 h-4 mr-2 rotate-180" />
            {t("common.backToProjects")}
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="relative rounded-2xl overflow-hidden bg-gray-900 h-[320px] sm:h-[460px] lg:h-[560px]">
              <img
                src={projectImages[currentImageIndex]}
                className="w-full h-full object-cover"
                alt={project.title}
                referrerPolicy="no-referrer"
              />

              {projectImages.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 backdrop-blur-xl p-3 rounded-full text-white transition-all"
                  >
                    <ChevronRight className="w-6 h-6 rotate-180" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 backdrop-blur-xl p-3 rounded-full text-white transition-all"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {projectImages.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {projectImages.map((image, index) => (
                  <button
                    key={image + index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`relative h-16 w-24 sm:h-20 sm:w-32 overflow-hidden rounded-xl border-2 shrink-0 ${index === currentImageIndex ? "border-emerald-500" : "border-transparent opacity-70 hover:opacity-100"}`}
                  >
                    <img
                      src={image}
                      className="w-full h-full object-cover"
                      alt=""
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="px-6 pb-8 sm:px-8 sm:pb-10 lg:px-10 border-t border-gray-100 flex flex-col">
            <div className="pt-8">
              <span
                className={`inline-flex w-fit px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${project.status === "completed" ? "bg-emerald-100 text-emerald-600" : "bg-blue-100 text-blue-600"}`}
              >
                {t(`common.${project.status}`)}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-5 mb-4 leading-tight">
                {project.title}
              </h1>
              <div className="flex items-center text-emerald-600 text-sm font-semibold mb-8">
                <MapPin className="w-4 h-4 mr-2" />
                <span>{project.location || "Bihar, India"}</span>
              </div>

              <div className="mb-10 rounded-2xl border border-slate-200 bg-slate-50/60 p-5 sm:p-7">
                <p className="text-xs uppercase tracking-[0.14em] text-emerald-700 font-semibold mb-3">
                  Project Description
                </p>

                {descriptionHasHtml ? (
                  <div
                    className="prose prose-emerald prose-sm sm:prose-base max-w-none text-slate-700 break-words [&_img]:max-w-full [&_img]:h-auto [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto"
                    dangerouslySetInnerHTML={{ __html: descriptionText }}
                  />
                ) : (
                  <div className="prose prose-emerald prose-sm sm:prose-base max-w-none text-slate-700 break-words [&_a]:break-all [&_img]:max-w-full [&_img]:h-auto [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto">
                    <ReactMarkdown
                      components={{
                        h1: ({ ...props }) => (
                          <h2 className="text-2xl font-bold text-slate-900 mt-6 mb-3" {...props} />
                        ),
                        h2: ({ ...props }) => (
                          <h3 className="text-xl font-bold text-slate-900 mt-5 mb-2.5" {...props} />
                        ),
                        h3: ({ ...props }) => (
                          <h4 className="text-lg font-bold text-slate-900 mt-4 mb-2" {...props} />
                        ),
                        p: ({ ...props }) => <p className="text-slate-700 leading-7 mb-3" {...props} />,
                        li: ({ ...props }) => <li className="text-slate-700 leading-7" {...props} />,
                        a: ({ ...props }) => <a className="break-all" {...props} />,
                        pre: ({ ...props }) => (
                          <pre
                            className="max-w-full overflow-x-auto rounded-xl bg-slate-900 text-slate-100 p-3"
                            {...props}
                          />
                        ),
                        code: ({ ...props }) => (
                          <code className="break-words whitespace-pre-wrap" {...props} />
                        ),
                        table: ({ ...props }) => (
                          <div className="max-w-full overflow-x-auto">
                            <table className="w-full min-w-[560px]" {...props} />
                          </div>
                        ),
                        strong: ({ ...props }) => (
                          <strong className="text-slate-900 font-semibold" {...props} />
                        ),
                      }}
                    >
                      {descriptionText}
                    </ReactMarkdown>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-gray-100">
              <p className="text-xs text-gray-400 mb-4">{t("common.interestedSimilar")}</p>
              <Link
                to="/contact"
                className="block w-full sm:w-auto sm:inline-block bg-emerald-600 text-white text-center px-8 py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all"
              >
                {t("common.discussProject")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
