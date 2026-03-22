import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Eye,
  Handshake,
  Leaf,
  Shield,
  Sparkles,
  Target,
  Timer,
  Zap,
} from "lucide-react";
import { COMPANY } from "../config/company";

const About = () => {
  const { t } = useTranslation();

  const values = [
    {
      title: t("about.integrityTitle"),
      desc: t("about.integrityDesc"),
      icon: <Shield className="w-6 h-6 text-emerald-600" />,
    },
    {
      title: t("about.innovationTitle"),
      desc: t("about.innovationDesc"),
      icon: <Zap className="w-6 h-6 text-emerald-600" />,
    },
    {
      title: t("about.excellenceTitle"),
      desc: t("about.excellenceDesc"),
      icon: <Award className="w-6 h-6 text-emerald-600" />,
    },
    {
      title: t("about.sustainabilityTitle"),
      desc: t("about.sustainabilityDesc"),
      icon: <Leaf className="w-6 h-6 text-emerald-600" />,
    },
  ];

  const team = [
    {
      name: "Er. Abhishek Raj",
      role: t("about.ceoRole"),
      image: "/assets/employee_image/Er.%20Abhishek%20Raj.jpg",
      bio: "Leads project strategy, quality frameworks, and client experience standards.",
    },
    {
      name: "Er. Ritesh Kumar Thakur",
      role: t("about.pmRole"),
      image: "/assets/employee_image/Er.%20Ritesh%20Kumar%20Thakur.jpg",
      bio: "Handles execution planning, site coordination, and delivery timelines.",
    },
    {
      name: "Ar. Sneha Singh",
      role: t("about.archRole"),
      image: "/assets/employee_image/Ar.%20Sneha%20Singh.jpg",
      bio: "Focuses on practical architecture, space optimization, and visual harmony.",
    },
  ];

  const milestones = [
    {
      title: "Founded With A Local-First Mission",
      description:
        "Started with a clear goal to make quality design and construction more accessible in Bihar.",
      icon: <Building2 className="w-5 h-5" />,
    },
    {
      title: "Expanded Design + Build Capability",
      description:
        "Integrated architecture, execution, and interior support under one coordinated workflow.",
      icon: <Sparkles className="w-5 h-5" />,
    },
    {
      title: "Execution Confidence At Scale",
      description:
        "Built repeatable quality checks and client communication processes for smoother handovers.",
      icon: <BadgeCheck className="w-5 h-5" />,
    },
  ];

  const trustPoints = [
    "Structured planning before execution starts",
    "Transparent communication during all key stages",
    "Material and workmanship checks at every milestone",
    "Cost-conscious recommendations for practical outcomes",
  ];

  return (
    <div className="pt-20">
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2000&auto=format&fit=crop"
            className="w-full h-full object-cover brightness-[0.35]"
            alt="About URD Infratech"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/70 to-emerald-900/70" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(16,185,129,0.34),transparent_44%),radial-gradient(circle_at_78%_74%,rgba(251,191,36,0.28),transparent_42%)]" />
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
                Trusted Construction Partner
              </span>
              <h1 className="ui-hero-title">
                {t("hero.aboutTitle")}
              </h1>
              <p className="ui-hero-subtitle">
                {t("hero.aboutSubtitle")} We focus on durable construction, transparent delivery,
                and practical engineering for families and businesses across Bihar.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  to="/contact"
                  className="btn-pill-primary"
                >
                  Start Your Project
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/cost-calculator"
                  className="btn-pill-accent"
                >
                  Calculate Cost
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md p-5 sm:p-6">
                <p className="text-xs uppercase tracking-[0.14em] text-amber-100 font-semibold mb-4">
                  Why URD Infratech
                </p>
                <div className="space-y-3">
                  {[
                    { icon: <Building2 className="w-4 h-4" />, text: "End-to-end planning and execution support" },
                    { icon: <BadgeCheck className="w-4 h-4" />, text: "Quality-first workflow with transparent updates" },
                    { icon: <CheckCircle2 className="w-4 h-4" />, text: "Strong local execution presence in Bihar" },
                  ].map((item) => (
                    <div
                      key={item.text}
                      className="flex items-start gap-2 rounded-xl bg-slate-900/25 border border-white/10 px-3 py-2.5 text-sm text-slate-100"
                    >
                      <span className="text-emerald-300 mt-0.5 shrink-0">{item.icon}</span>
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {[
                    { label: "Projects", value: "150+" },
                    { label: "Team", value: "100+" },
                    { label: "Years", value: "10+" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/15 bg-white/10 px-2 py-2 text-center"
                    >
                      <p className="text-lg font-bold text-emerald-200">{item.value}</p>
                      <p className="text-[10px] uppercase tracking-[0.1em] text-slate-200/90">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[linear-gradient(180deg,#fff7ed_0%,#ffffff_100%)]">
        <div className="ui-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {milestones.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="rounded-3xl border border-amber-200/70 bg-white p-6 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="ui-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
            >
              <h2 className="text-xs font-bold text-emerald-700 uppercase tracking-[0.16em] mb-3">
                {t("about.ourStory")}
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-5">
                {t("about.legacyTitle")}
              </h3>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>{t("about.storyP1")}</p>
                <p>{t("about.storyP2")}</p>
                <p>{t("about.storyP3")}</p>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {trustPoints.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              className="relative"
            >
              <div className="aspect-[4/4.3] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop"
                  className="w-full h-full object-cover"
                  alt="Our History"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-4 sm:-left-8 bg-emerald-600 text-white p-6 rounded-2xl shadow-xl">
                <p className="text-5xl font-bold mb-2">10+</p>
                <p className="text-sm uppercase tracking-widest">
                  {t("about.yearsExcellence")}
                </p>
              </div>
              <div className="absolute top-4 right-4 rounded-xl border border-amber-300/70 bg-amber-100/90 px-3 py-2 text-xs font-semibold text-amber-900">
                Gaya, Bihar
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)]">
        <div className="ui-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{t("about.missionTitle")}</h3>
              <p className="text-slate-600 leading-relaxed">{t("about.missionDesc")}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-amber-200/80 bg-gradient-to-br from-amber-50 to-white p-8 sm:p-10 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{t("about.visionTitle")}</h3>
              <p className="text-slate-600 leading-relaxed">{t("about.visionDesc")}</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="ui-container">
          <div className="text-center mb-12">
            <h2 className="text-xs font-bold text-emerald-700 uppercase tracking-[0.16em] mb-3">
              {t("about.coreValues")}
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">{t("about.principlesTitle")}</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-3xl border border-slate-200 bg-slate-50 p-6 hover:bg-white hover:shadow-xl transition-all"
              >
                <div className="mb-5 w-11 h-11 rounded-2xl bg-emerald-100 flex items-center justify-center group-hover:bg-amber-300 transition-colors">
                  <span className="group-hover:text-slate-900 transition-colors">{value.icon}</span>
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">{value.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)]">
        <div className="ui-container">
          <div className="text-center mb-12">
            <h2 className="text-xs font-bold text-emerald-700 uppercase tracking-[0.16em] mb-3">
              {t("about.ourTeam")}
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">{t("about.meetExperts")}</h3>
            <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
              A committed team bringing together engineering precision, practical architecture, and
              disciplined site execution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative aspect-[4/4.2] rounded-2xl overflow-hidden mb-4">
                  <img
                    src={member.image}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    alt={member.name}
                  />
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                    <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
                    URD Team
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900">{member.name}</h4>
                  <p className="text-sm text-emerald-700 font-semibold">{member.role}</p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-900 text-white">
        <div className="ui-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 rounded-3xl border border-emerald-300/30 bg-white/5 backdrop-blur-sm p-7 sm:p-10">
              <p className="text-xs uppercase tracking-[0.14em] text-emerald-300 mb-2">Ready To Build</p>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3">
                Let’s Plan Your Project With Better Clarity
              </h3>
              <p className="text-slate-300 leading-relaxed mb-6 max-w-2xl">
                Share your requirement and get practical guidance on design scope, budget direction,
                and execution strategy from our team.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact"
                  className="btn-pill-primary px-6 py-3"
                >
                  Contact Team
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/cost-calculator"
                  className="btn-pill-accent px-6 py-3"
                >
                  Open Cost Calculator
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-700 bg-slate-950 p-7 sm:p-8">
              <p className="text-amber-300 text-xs uppercase tracking-[0.14em] mb-2">Quick Support</p>
              <h4 className="text-xl font-bold mb-4">Talk To URD Team</h4>
              <div className="space-y-3 text-sm text-slate-200">
                <div className="flex items-start gap-2">
                  <Handshake className="w-4 h-4 text-emerald-300 mt-0.5 shrink-0" />
                  <span>Guidance for house planning, construction scope, and process.</span>
                </div>
                <div className="flex items-start gap-2">
                  <Timer className="w-4 h-4 text-emerald-300 mt-0.5 shrink-0" />
                  <span>Fast response on consultation for Bihar and nearby regions.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-semibold text-emerald-300 shrink-0">Phone:</span>
                  <span>{COMPANY.phoneDisplay}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

