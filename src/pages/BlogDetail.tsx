import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CalendarDays, ChevronRight, Loader2, User2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useTranslation } from "react-i18next";
import { getBlog } from "../services/apiClient";
import type { BlogPost } from "../types/app";
import { hasHtmlMarkup, isLikelyMarkdown, normalizeRichTextInput } from "../utils/content";

const BlogDetail = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    const loadBlog = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        const response = await getBlog(id);
        setPost(response.item);
      } catch (error) {
        console.error("Failed to load blog:", error);
        setPost(null);
      } finally {
        setLoading(false);
      }
    };

    loadBlog();
  }, [id]);

  useEffect(() => {
    const onScroll = () => {
      const documentElement = document.documentElement;
      const scrollTop = window.scrollY || documentElement.scrollTop;
      const totalScrollable = documentElement.scrollHeight - window.innerHeight;
      const progress = totalScrollable > 0 ? Math.min((scrollTop / totalScrollable) * 100, 100) : 0;
      setReadingProgress(progress);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const contentInfo = useMemo(() => {
    const text = normalizeRichTextInput(post?.content || "");
    const markdownDetected = isLikelyMarkdown(text);
    const htmlDetected = !markdownDetected && hasHtmlMarkup(text);
    const plain = text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const words = plain.split(" ").filter(Boolean).length;
    const minRead = Math.max(3, Math.ceil(words / 220));

    return {
      text,
      htmlDetected,
      markdownDetected,
      minRead,
    };
  }, [post?.content]);

  if (loading)
    return (
      <div className="pt-40 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );

  if (!post)
    return (
      <div className="pt-32 pb-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-500 mb-8">{t("common.postNotFound")}</p>
          <Link
            to="/blog"
            className="inline-flex items-center rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <ChevronRight className="w-4 h-4 mr-2 rotate-180" />
            {t("nav.blog")}
          </Link>
        </div>
      </div>
    );

  return (
    <div className="pt-20 pb-24 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)]">
      <div className="fixed top-20 left-0 right-0 z-40 h-1 bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-500 transition-all duration-150"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="mb-6">
          <Link
            to="/blog"
            className="inline-flex items-center rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <ChevronRight className="w-4 h-4 mr-2 rotate-180" />
            {t("nav.blog")}
          </Link>
        </div>

        <article className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm">
          <div className="relative h-[280px] sm:h-[360px] lg:h-[440px] overflow-hidden">
            <img
              src={post.coverImage || post.images?.[0] || "https://picsum.photos/seed/blog/1200/700"}
              className="w-full h-full object-cover"
              alt={post.title}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute left-5 right-5 bottom-5 sm:left-8 sm:right-8 sm:bottom-7 text-white">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">{post.title}</h1>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-100">
                <span className="inline-flex items-center gap-1.5">
                  <User2 className="w-4 h-4" />
                  {t("common.byAdmin")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="w-4 h-4" />
                  {new Date(post.createdAt).toLocaleDateString()}
                </span>
                <span>{contentInfo.minRead} {t("common.minRead")}</span>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-7 lg:p-10">
            <div className="mb-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-emerald-700 font-semibold mb-3">
                Article Content
              </p>

              {contentInfo.htmlDetected ? (
                <div
                  className="prose prose-emerald prose-sm sm:prose-base max-w-none text-slate-700 break-words [&_img]:max-w-full [&_img]:h-auto [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto"
                  dangerouslySetInnerHTML={{ __html: contentInfo.text }}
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
                    {contentInfo.text}
                  </ReactMarkdown>
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-sm text-slate-500">Want implementation guidance for a similar topic?</p>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
              >
                {t("hero.cta")}
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogDetail;
