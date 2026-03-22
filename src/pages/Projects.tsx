import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Award,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileCheck,
  Gauge,
  Layers3,
  Loader2,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { listProjects } from "../services/apiClient";
import type { Project } from "../types/app";
import { getPlainTextExcerpt } from "../utils/content";

const Projects = () => {
  const { t } = useTranslation();
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<"all" | "ongoing" | "completed">("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await listProjects({ limit: 200 });
        setProjects(response.items || []);
      } catch (error) {
        console.error("Failed to load projects:", error);
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.status === filter);
  const completedProjectsCount = projects.filter(
    (project) => project.status === "completed",
  ).length;
  const ongoingProjectsCount = projects.filter(
    (project) => project.status === "ongoing",
  ).length;
  const completionRate =
    projects.length > 0 ? Math.round((completedProjectsCount / projects.length) * 100) : 0;
  const ongoingRate =
    projects.length > 0 ? Math.round((ongoingProjectsCount / projects.length) * 100) : 0;

  const lifecycleStages = [
    {
      title: "Concept, Design & Planning",
      description:
        "Project goals, feasibility, scope, and design intent are finalized before execution.",
      icon: <Layers3 className="w-5 h-5" />,
    },
    {
      title: "Permits & Approvals",
      description:
        "Local authority permissions and statutory approvals are aligned early to reduce delays.",
      icon: <FileCheck className="w-5 h-5" />,
    },
    {
      title: "Preconstruction Setup",
      description:
        "Team setup, schedule planning, risk checks, and cost baselines are prepared in detail.",
      icon: <Target className="w-5 h-5" />,
    },
    {
      title: "Procurement",
      description:
        "Materials, labor, and vendor coordination are planned to keep quality and timeline stable.",
      icon: <PackageCheck className="w-5 h-5" />,
    },
    {
      title: "Construction Execution",
      description:
        "Stage-wise execution, safety checks, and quality control are tracked throughout the build.",
      icon: <Zap className="w-5 h-5" />,
    },
    {
      title: "Post-Construction Handover",
      description:
        "Final checks, punch-list closure, and handover documentation are completed systematically.",
      icon: <CheckCircle2 className="w-5 h-5" />,
    },
  ];

  const controlChecklist = [
    {
      title: "Scope Control",
      description:
        "Freeze requirements early and document all changes to reduce rework and cost drift.",
      icon: <Target className="w-4 h-4" />,
    },
    {
      title: "Quality Control",
      description:
        "Use stage-wise inspections for reinforcement, masonry, waterproofing, and finishing.",
      icon: <ShieldCheck className="w-4 h-4" />,
    },
    {
      title: "Schedule Control",
      description:
        "Track weekly milestones and dependencies to avoid cascading delays across teams.",
      icon: <Clock3 className="w-4 h-4" />,
    },
    {
      title: "Cost Control",
      description:
        "Monitor procurement and quantity consumption continuously against BOQ baseline.",
      icon: <Gauge className="w-4 h-4" />,
    },
  ];

  const weeklyReviewPoints = [
    "Progress against weekly target",
    "Material availability and reorder status",
    "Open quality observations and closure plan",
    "Upcoming approvals or compliance actions",
    "Budget variance and recovery actions",
    "Site safety checklist completion",
  ];

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1503387762-592dee582a7b?auto=format&fit=crop&w=1920&q=80"
            className="w-full h-full object-cover brightness-[0.32]"
            alt="URD Projects"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-slate-900/75 to-emerald-900/68" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(16,185,129,0.35),transparent_42%),radial-gradient(circle_at_84%_76%,rgba(251,191,36,0.24),transparent_45%)]" />
        </div>

        <div className="ui-container relative z-10 py-16 sm:py-20 md:py-24 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-7"
            >
              <span className="ui-eyebrow">
                Signature Project Portfolio
              </span>
              <h1 className="ui-hero-title">
                {t("hero.projectsTitle")}
              </h1>
              <p className="ui-hero-subtitle">
                {t("hero.projectsSubtitle")} Explore ongoing and completed work delivered with
                structured planning, disciplined execution, and quality-first finish.
              </p>

              <div className="flex flex-wrap gap-2 mb-7">
                {["Residential", "Commercial", "Infrastructure", "Design + Build"].map((tag) => (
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
                  to="/contact"
                  className="btn-pill-primary"
                >
                  {t("common.discussProject")}
                </Link>
                <Link
                  to="/blog"
                  className="btn-pill-secondary"
                >
                  {t("nav.blog")}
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
                  Delivery Radar
                </p>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[
                    { label: t("common.projects"), value: String(projects.length), icon: <Target className="w-4 h-4" /> },
                    { label: t("common.completed"), value: String(completedProjectsCount), icon: <Award className="w-4 h-4" /> },
                    { label: t("common.ongoing"), value: String(ongoingProjectsCount), icon: <Zap className="w-4 h-4" /> },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/15 bg-white/10 px-2 py-2 text-center"
                    >
                      <div className="inline-flex items-center justify-center text-emerald-300 mb-1">{item.icon}</div>
                      <p className="text-lg font-bold text-emerald-200 leading-none">{item.value}</p>
                      <p className="text-[10px] uppercase tracking-[0.1em] text-slate-200/90 mt-1">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 mb-4">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-slate-200 uppercase tracking-[0.1em]">Completed Ratio</span>
                      <span className="text-emerald-200 font-semibold">{completionRate}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                      <div
                        className="h-full bg-emerald-400"
                        style={{ width: `${completionRate}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-slate-200 uppercase tracking-[0.1em]">Ongoing Ratio</span>
                      <span className="text-amber-200 font-semibold">{ongoingRate}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                      <div
                        className="h-full bg-amber-300"
                        style={{ width: `${ongoingRate}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-slate-900/25 p-3 text-sm text-slate-100">
                  Filter ongoing and completed projects to review location, status, delivery phase,
                  and project summary quickly.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="ui-container py-16">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100">
            {["all", "ongoing", "completed"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === f ? "bg-emerald-600 text-white shadow-md" : "text-gray-500 hover:text-gray-900"}`}
              >
                {t(`common.${f}`)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center text-gray-500">
            No projects published yet. Please check back soon.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Link key={project.id} to={`/projects/${project.id}`} className="group">
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-100"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={
                        project.images?.[0] ||
                        "https://picsum.photos/seed/project/800/600"
                      }
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      alt={project.title}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-4 left-4">
                      <span
                        className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-md ${project.status === "completed" ? "bg-emerald-500/90 text-white" : "bg-blue-500/90 text-white"}`}
                      >
                        {t(`common.${project.status}`)}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="bg-white text-gray-900 px-6 py-2.5 rounded-full text-xs font-bold shadow-lg inline-block">
                        {t("common.viewDetails")}
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center text-emerald-600 text-[10px] font-bold uppercase tracking-widest mb-3">
                      <MapPin className="w-3 h-3 mr-1.5" />
                      <span>{project.location || "Bihar, India"}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-emerald-600 transition-colors leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">
                      {getPlainTextExcerpt(project.description, 170)}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Layers3 className="w-3.5 h-3.5" />
                        {project.images?.length || 0} images
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="w-3.5 h-3.5" />
                        {new Date(project.createdAt).getFullYear() || "Recent"}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <section className="pb-16">
        <div className="ui-container">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="mb-8">
              <p className="ui-section-eyebrow">
                Project Knowledge
              </p>
              <h2 className="ui-title text-2xl sm:text-3xl md:text-4xl mb-3">
                Standard Construction Lifecycle We Align With
              </h2>
              <p className="text-slate-600 max-w-3xl leading-relaxed">
                Our project execution approach follows globally accepted construction lifecycle
                stages so planning, approvals, procurement, execution, and handover stay organized.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {lifecycleStages.map((stage, index) => (
                <motion.div
                  key={stage.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="rounded-2xl border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] p-5"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                    {stage.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">{stage.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{stage.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4 inline-flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-700" />
                  Core Project Control Levers
                </h3>
                <div className="space-y-3">
                  {controlChecklist.map((item) => (
                    <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-3.5">
                      <p className="text-sm font-semibold text-slate-900 inline-flex items-center gap-2">
                        <span className="text-emerald-700">{item.icon}</span>
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 sm:p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Weekly Owner Review Checklist
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {weeklyReviewPoints.map((point) => (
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
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
