import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ChevronRight,
  Compass,
  Handshake,
  HardHat,
  Landmark,
  Layers3,
  MapPin,
  Phone,
  ShieldCheck,
  Timer,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { COMPANY } from "../config/company";

const Home = () => {
  const { t } = useTranslation();

  const projectFlow = [
    {
      title: "Requirements & Site Study",
      description:
        "We understand your budget, family needs, plot details, and location factors before design starts.",
      icon: <Compass className="w-5 h-5" />,
    },
    {
      title: "Design, Estimate & Approvals",
      description:
        "You get practical planning, 2D/3D clarity, budget direction, and local approval guidance.",
      icon: <Landmark className="w-5 h-5" />,
    },
    {
      title: "Execution & Quality Control",
      description:
        "Material checks, stage-wise supervision, and consistent communication keep your project on track.",
      icon: <ShieldCheck className="w-5 h-5" />,
    },
    {
      title: "Finishing & Handover Support",
      description:
        "Final finishing decisions are aligned with usability, durability, and your lifestyle expectations.",
      icon: <Handshake className="w-5 h-5" />,
    },
  ];

  const valueCards = [
    {
      title: "Design To Delivery",
      description:
        "End-to-end support from planning and approvals to execution and finishing coordination.",
      icon: <Building2 className="w-5 h-5" />,
    },
    {
      title: "Budget Clarity",
      description:
        "Structured estimation approach with practical visibility for materials, labor, and scope.",
      icon: <Wallet className="w-5 h-5" />,
    },
    {
      title: "Modern + Practical Methods",
      description:
        "Supports methods like AAC, Porotherm, and other context-friendly options based on need.",
      icon: <HardHat className="w-5 h-5" />,
    },
    {
      title: "Trusted Local Presence",
      description:
        "Strong on-ground support in Gaya and Bihar region with mobile-first customer communication.",
      icon: <MapPin className="w-5 h-5" />,
    },
  ];

  const methodTags = [
    "Interlock Brick",
    "AAC Block",
    "Porotherm Block",
    "V-Board Prefab",
    "Ferrocement",
    "GFRG",
    "Traditional RCC",
    "Eco-Friendly Planning",
  ];

  const highlightCards = [
    {
      title: "First-Home Friendly Guidance",
      description:
        "Simple planning support for families building their first home with better clarity and lower confusion.",
      icon: <BadgeCheck className="w-5 h-5" />,
    },
    {
      title: "Execution Transparency",
      description:
        "Stage-by-stage communication and practical checkpoints for better confidence during execution.",
      icon: <Layers3 className="w-5 h-5" />,
    },
    {
      title: "Long-Term Value Focus",
      description:
        "Smart design and material planning to improve durability, comfort, and future value of the property.",
      icon: <TrendingUp className="w-5 h-5" />,
    },
  ];

  return (
    <div className="pt-20">
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2000&auto=format&fit=crop"
            className="w-full h-full object-cover brightness-[0.35]"
            alt="URD Infratech Construction"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/75 to-emerald-900/70" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(16,185,129,0.35),transparent_42%),radial-gradient(circle_at_82%_78%,rgba(251,191,36,0.24),transparent_44%)]" />
          <motion.div
            initial={{ opacity: 0.4, x: -25 }}
            animate={{ opacity: 0.7, x: 20 }}
            transition={{ repeat: Infinity, repeatType: "reverse", duration: 5 }}
            className="absolute -top-16 -left-16 w-56 h-56 rounded-full bg-emerald-500/20 blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0.25, y: -15 }}
            animate={{ opacity: 0.45, y: 18 }}
            transition={{ repeat: Infinity, repeatType: "reverse", duration: 6 }}
            className="absolute bottom-8 right-0 w-64 h-64 rounded-full bg-amber-400/20 blur-3xl"
          />
        </div>

        <div className="ui-container relative z-10 text-white py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <span className="ui-eyebrow">
              Build Beautiful, Stay Marvelous
            </span>
            <h1 className="ui-hero-title md:text-7xl mb-5">
              {t("hero.title")}
            </h1>
            <p className="ui-hero-subtitle md:text-2xl max-w-3xl mb-8">
              {t("hero.subtitle")} We combine local expertise, modern planning,
              and execution discipline to deliver projects that feel premium yet practical.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
              {[
                { value: "150+", label: t("stats.projectsCompleted") },
                { value: "100+", label: t("stats.teamMembers") },
                { value: "10+", label: t("stats.yearsExperience") },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md px-4 py-3"
                >
                  <p className="text-2xl font-bold text-emerald-200">{item.value}</p>
                  <p className="text-xs uppercase tracking-[0.1em] text-slate-200/90">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link
                to="/contact"
                className="btn-pill-primary transition-all transform hover:scale-[1.02] shadow-lg shadow-emerald-900/30"
              >
                {t("hero.cta")}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/projects"
                className="btn-pill-secondary border-white/20"
              >
                {t("hero.viewProjects")}
              </Link>
              <Link
                to="/cost-calculator"
                className="btn-pill-accent border-amber-300/40"
              >
                Calculate Cost
              </Link>
            </div>

            <div className="mt-8 inline-flex items-center gap-2 text-sm text-slate-200/90">
              <Phone className="w-4 h-4 text-emerald-300" />
              Quick Consultation: {COMPANY.phoneDisplay}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="ui-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { label: t("stats.projectsCompleted"), value: "150+" },
              { label: t("stats.happyClients"), value: "200+" },
              { label: t("stats.yearsExperience"), value: "10+" },
              { label: t("stats.teamMembers"), value: "100+" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="text-center rounded-2xl border border-slate-100 bg-slate-50/80 p-4 sm:p-6"
              >
                <p className="text-3xl sm:text-4xl font-bold text-emerald-700 mb-1.5">
                  {stat.value}
                </p>
                <p className="text-[11px] sm:text-xs text-slate-500 uppercase tracking-[0.14em]">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[linear-gradient(180deg,#fff7ed_0%,#ffffff_100%)]">
        <div className="ui-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {highlightCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-3xl border border-amber-200/70 bg-white p-6 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
                  {card.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{card.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)]">
        <div className="ui-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              Why Families Choose URD Infratech
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Built around practical execution, transparent communication, and reliable delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {valueCards.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4 group-hover:bg-amber-400 group-hover:text-slate-900 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-900 text-white">
        <div className="ui-container">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
            <div>
              <p className="text-emerald-300 text-xs uppercase tracking-[0.16em] mb-2">
                Construction Approach
              </p>
              <h2 className="text-3xl md:text-4xl font-bold">
                Modern Methods + Practical Site Execution
              </h2>
            </div>
            <p className="text-slate-300 max-w-xl text-sm sm:text-base leading-relaxed">
              We align method selection with your budget, site conditions, and long-term use,
              so your project stays functional and cost-aware.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {methodTags.map((tag, idx) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-100"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
                {tag}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="ui-container">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.16em] text-emerald-700 mb-2">
              Project Journey
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              How We Build Your Project Step By Step
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {projectFlow.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="rounded-3xl border border-slate-200 p-6 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    {step.icon}
                  </span>
                  <span className="text-xs font-bold tracking-[0.14em] text-slate-400">
                    STEP {i + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[linear-gradient(180deg,#f8fafc_0%,#f1f5f9_100%)]">
        <div className="ui-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 rounded-3xl border border-emerald-200 bg-white p-7 sm:p-10 shadow-sm">
              <p className="text-xs uppercase tracking-[0.14em] text-emerald-700 mb-2">
                Get Started
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                Plan Smarter With Dedicated Cost Calculator
              </h3>
              <p className="text-slate-600 leading-relaxed mb-6 max-w-2xl">
                Check structured estimates by house type, area, and pincode. It is designed to
                help families in Bihar and Northern India plan more confidently.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/cost-calculator"
                  className="btn-pill-primary bg-emerald-600 px-6 py-3 hover:bg-emerald-700"
                >
                  Calculate Cost
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-900 text-white p-7 sm:p-8">
              <p className="text-emerald-300 text-xs uppercase tracking-[0.14em] mb-2">
                Quick Connect
              </p>
              <h4 className="text-xl font-bold mb-4">Talk To Our Team</h4>
              <div className="space-y-3 text-sm text-slate-200">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-300" />
                  {COMPANY.phoneDisplay}
                </div>
                <div className="flex items-start gap-2">
                  <Timer className="w-4 h-4 text-emerald-300 mt-0.5" />
                  Fast guidance for planning, cost, and execution flow.
                </div>
              </div>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 text-emerald-300 hover:text-emerald-200 font-semibold"
              >
                Contact Now
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
