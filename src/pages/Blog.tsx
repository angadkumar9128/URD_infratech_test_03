import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  FileText,
  Loader2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { listBlogs } from "../services/apiClient";
import type { BlogPost } from "../types/app";
import { getPlainTextExcerpt, stripMarkupToPlainText } from "../utils/content";

const Blog = () => {
  const { t } = useTranslation();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [previewDepth, setPreviewDepth] = useState(62);

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const response = await listBlogs({ limit: 200 });
        setPosts(response.items || []);
      } catch (error) {
        console.error("Failed to load blogs:", error);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    loadBlogs();
  }, []);

  const postsThisMonth = posts.filter((post) => {
    const date = new Date(post.createdAt);
    const now = new Date();
    return (
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  }).length;

  const taggedPosts = posts.filter((post) => (post.tags?.length || 0) > 0).length;
  const previewChars = Math.round(90 + (previewDepth / 100) * 220);

  const blogCategories = [
    {
      title: "Planning & Preconstruction",
      description:
        "Concept validation, design decisions, feasibility checks, and scope alignment before execution.",
      icon: <Target className="w-5 h-5" />,
    },
    {
      title: "Costing & Estimation",
      description:
        "Material takeoff methods, pricing strategy, contingency handling, and cost-control playbooks.",
      icon: <TrendingUp className="w-5 h-5" />,
    },
    {
      title: "Execution & Site Management",
      description:
        "Workflow sequencing, coordination, productivity checkpoints, and day-to-day site control.",
      icon: <Zap className="w-5 h-5" />,
    },
    {
      title: "Quality, Safety & Compliance",
      description:
        "Inspection routines, risk prevention, documentation quality, and permit/compliance hygiene.",
      icon: <ShieldCheck className="w-5 h-5" />,
    },
    {
      title: "Materials & Procurement",
      description:
        "Vendor strategy, lead-time risks, cost volatility, and material decision frameworks.",
      icon: <BadgeCheck className="w-5 h-5" />,
    },
    {
      title: "Trends & Innovation",
      description:
        "Digital workflows, sustainability, process modernization, and future-ready construction practices.",
      icon: <Sparkles className="w-5 h-5" />,
    },
  ];

  const learningPath = [
    "Read planning + permits topics first before execution deep dives.",
    "Use estimation articles to build practical budget assumptions.",
    "Follow quality/safety checklists during active construction.",
    "Revisit procurement notes before each major material purchase.",
  ];

  const postsWithMeta = useMemo(
    () =>
      posts.map((post) => {
        const clean = stripMarkupToPlainText(post.content || "");
        const words = clean.split(" ").filter(Boolean).length;
        const minRead = Math.max(3, Math.ceil(words / 220));
        const excerpt = getPlainTextExcerpt(post.content || "", previewChars);

        return {
          ...post,
          clean,
          minRead,
          excerpt,
        };
      }),
    [posts, previewChars],
  );

  return (
    <div className="pt-20 min-h-screen bg-white">
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1454165833767-027ffea9e77b?auto=format&fit=crop&w=1920&q=80"
            className="w-full h-full object-cover brightness-[0.3]"
            alt="URD Blog"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-slate-900/75 to-emerald-900/68" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_22%,rgba(16,185,129,0.34),transparent_43%),radial-gradient(circle_at_84%_76%,rgba(251,191,36,0.26),transparent_45%)]" />
        </div>

        <div className="ui-container relative z-10 py-16 sm:py-20 md:py-24 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-7"
            >
              <span className="ui-eyebrow">
                Construction Knowledge Hub
              </span>
              <h1 className="ui-hero-title">
                {t("hero.blogTitle")}
              </h1>
              <p className="ui-hero-subtitle">
                {t("hero.blogSubtitle")} Practical insights on planning, costing, execution,
                safety, and modern construction workflows for smarter decisions.
              </p>

              <div className="flex flex-wrap gap-2 mb-7">
                {[
                  "Preconstruction",
                  "Cost Estimation",
                  "Site Execution",
                  "Quality & Safety",
                  "Sustainability",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] text-slate-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  to="/projects"
                  className="btn-pill-primary"
                >
                  {t("nav.projects")}
                </Link>
                <Link
                  to="/contact"
                  className="btn-pill-secondary"
                >
                  {t("hero.cta")}
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="lg:col-span-5"
            >
              <div className="ui-glass p-5 sm:p-6">
                <p className="text-xs uppercase tracking-[0.14em] text-amber-100 font-semibold mb-4">
                  Reading Radar
                </p>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[
                    { label: t("common.blogs"), value: String(posts.length), icon: <FileText className="w-4 h-4" /> },
                    { label: "This Month", value: String(postsThisMonth), icon: <Zap className="w-4 h-4" /> },
                    { label: "Tagged", value: String(taggedPosts), icon: <Target className="w-4 h-4" /> },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/15 bg-white/10 px-2 py-2 text-center"
                    >
                      <div className="inline-flex items-center justify-center text-emerald-300 mb-1">
                        {item.icon}
                      </div>
                      <p className="text-lg font-bold text-emerald-200 leading-none">{item.value}</p>
                      <p className="text-[10px] uppercase tracking-[0.1em] text-slate-200/90 mt-1">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-white/10 bg-slate-900/25 p-3.5">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-amber-100 font-semibold inline-flex items-center gap-1.5">
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      Preview Seek Bar
                    </p>
                    <p className="text-xs text-emerald-200">{previewChars} chars</p>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={previewDepth}
                    onChange={(event) => setPreviewDepth(Number(event.target.value))}
                    className="w-full accent-amber-400"
                  />
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-300">
                    <span>Quick Scan</span>
                    <span>Detailed Preview</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="ui-container py-20">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
          </div>
        ) : postsWithMeta.length === 0 ? (
          <div className="bg-gray-50 rounded-3xl border border-gray-100 p-12 text-center text-gray-500">
            No blogs published yet. Please check back soon.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {postsWithMeta.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
              >
                <Link to={`/blog/${post.id}`} className="group block rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={post.coverImage || post.images?.[0] || "https://picsum.photos/seed/blog/800/600"}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      alt={post.title}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                      <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
                      Insight
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3 text-[11px] text-slate-500 font-medium mb-3">
                      <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                      <span className="w-1 h-1 bg-slate-300 rounded-full" />
                      <span>{post.minRead} {t("common.minRead")}</span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors leading-snug mb-2.5 line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-4 min-h-[5.25rem]">
                      {post.excerpt || "Open this article to read complete insights."}
                    </p>
                    <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 group-hover:text-emerald-600">
                      Read Article
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <section className="pb-16">
        <div className="ui-container">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="mb-8">
              <p className="ui-section-eyebrow">
                Blog Knowledge
              </p>
              <h2 className="ui-title text-2xl sm:text-3xl md:text-4xl mb-3">
                What This Construction Blog Covers
              </h2>
              <p className="text-slate-600 max-w-3xl leading-relaxed">
                This section is organized around practical construction lifecycle thinking,
                cost-estimation discipline, and execution-ready guidance so readers can move from
                idea to implementation with more confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {blogCategories.map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="rounded-2xl border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] p-5"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                    {category.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">{category.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{category.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 sm:p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-3">Suggested Learning Path</h3>
                <div className="space-y-2.5">
                  {learningPath.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-2 rounded-xl border border-amber-200 bg-white px-3 py-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-3">About Our Blog Content</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  Articles are prepared to simplify construction decisions for homeowners,
                  site teams, and project stakeholders. We prioritize practical checklists,
                  field-focused guidance, and decision frameworks over generic theory.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Content direction reflects common industry focus areas such as lifecycle planning,
                  cost estimation rigor, project management workflows, technology adoption,
                  sustainability, and compliance-oriented execution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
