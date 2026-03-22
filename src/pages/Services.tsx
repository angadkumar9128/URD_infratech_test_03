import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  Banknote,
  Briefcase,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Compass,
  FileCheck,
  HardHat,
  Home as HomeIcon,
  Landmark,
  Layers,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { COMPANY } from "../config/company";

const Services = () => {
  const { t } = useTranslation();

  const services = [
    {
      title: t("services.housePlanningTitle"),
      desc: t("services.housePlanningDesc"),
      icon: <HomeIcon className="w-6 h-6" />,
      features: [
        t("services.floorPlans"),
        t("services.structuralDesign"),
        t("services.walkthroughs"),
        t("services.vastu"),
      ],
      accent: "from-emerald-100 to-emerald-50",
    },
    {
      title: t("services.interiorTitle"),
      desc: t("services.interiorDesc"),
      icon: <Layers className="w-6 h-6" />,
      features: [
        t("services.facades"),
        t("services.kitchens"),
        t("services.lighting"),
        t("services.landscape"),
      ],
      accent: "from-amber-100 to-amber-50",
    },
    {
      title: t("services.permitsTitle"),
      desc: t("services.permitsDesc"),
      icon: <FileCheck className="w-6 h-6" />,
      features: [
        t("services.municipal"),
        t("services.noc"),
        t("services.legal"),
        t("services.sanctioning"),
      ],
      accent: "from-sky-100 to-slate-50",
    },
    {
      title: t("services.loansTitle"),
      desc: t("services.loansDesc"),
      icon: <Banknote className="w-6 h-6" />,
      features: [
        t("services.bankCoord"),
        t("services.docAssist"),
        t("services.fastProcessing"),
        t("services.lowInterest"),
      ],
      accent: "from-emerald-100 to-slate-50",
    },
    {
      title: t("services.surveyingTitle"),
      desc: t("services.surveyingDesc"),
      icon: <Compass className="w-6 h-6" />,
      features: [
        t("services.topoSurvey"),
        t("services.boundary"),
        t("services.digitalMeasure"),
        t("services.leveling"),
      ],
      accent: "from-amber-100 to-slate-50",
    },
    {
      title: t("services.estimationTitle"),
      desc: t("services.estimationDesc"),
      icon: <Calculator className="w-6 h-6" />,
      features: [
        t("services.boq"),
        t("services.materialList"),
        t("services.laborCosting"),
        t("services.budgetOpt"),
      ],
      accent: "from-emerald-100 to-emerald-50",
    },
    {
      title: t("services.tenderTitle"),
      desc: t("services.tenderDesc"),
      icon: <Briefcase className="w-6 h-6" />,
      features: [
        t("services.roadConst"),
        t("services.publicBuild"),
        t("services.bridgeWorks"),
        t("services.contractMgmt"),
      ],
      accent: "from-sky-100 to-slate-50",
    },
    {
      title: t("services.materialTitle"),
      desc: t("services.materialDesc"),
      icon: <Truck className="w-6 h-6" />,
      features: [
        t("services.cementSteel"),
        t("services.bricksSand"),
        t("services.electrical"),
        t("services.plumbing"),
      ],
      accent: "from-amber-100 to-amber-50",
    },
  ];

  const trustHighlights = [
    {
      title: "One-Stop Project Delivery",
      description:
        "Inspired by leading design-build practices, we align planning, approvals, execution, and finishing in a single flow.",
      icon: <Building2 className="w-5 h-5" />,
    },
    {
      title: "Construction With Material",
      description:
        "From foundation stage to finishing stage, material planning and workmanship quality are handled together.",
      icon: <HardHat className="w-5 h-5" />,
    },
    {
      title: "Local + Practical Expertise",
      description:
        "Service workflow is tuned for Bihar and nearby regions with practical cost guidance and clear stage updates.",
      icon: <Landmark className="w-5 h-5" />,
    },
  ];

  const deliveryFlow = [
    {
      title: "Requirement Discovery",
      description:
        "We understand your plot, budget range, timeline, and family requirements before design starts.",
      icon: <Compass className="w-5 h-5" />,
    },
    {
      title: "Design + Cost Direction",
      description:
        "2D/3D planning, BOQ direction, and cost optimization are done with practical execution intent.",
      icon: <Sparkles className="w-5 h-5" />,
    },
    {
      title: "Approvals + Execution",
      description:
        "Permission support and site execution process move in a coordinated and transparent manner.",
      icon: <FileCheck className="w-5 h-5" />,
    },
    {
      title: "Quality Checks + Handover",
      description:
        "Stage-wise checks and finishing reviews ensure better durability and better client confidence.",
      icon: <ShieldCheck className="w-5 h-5" />,
    },
  ];

  return (
    <div className="pt-20">
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2000&auto=format&fit=crop"
            className="w-full h-full object-cover brightness-[0.32]"
            alt="URD Services"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/75 to-emerald-900/72" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(16,185,129,0.35),transparent_43%),radial-gradient(circle_at_82%_74%,rgba(251,191,36,0.24),transparent_45%)]" />
        </div>
        <div className="ui-container relative z-10 text-white py-16 sm:py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-7"
            >
              <span className="ui-eyebrow">
                End-To-End Construction Services
              </span>
              <h1 className="ui-hero-title">
                {t("hero.servicesTitle")}
              </h1>
              <p className="ui-hero-subtitle">
                {t("hero.servicesSubtitle")} We deliver architecture, construction with material,
                interior planning, approvals, and cost support in one streamlined ecosystem.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  to="/contact"
                  className="btn-pill-primary"
                >
                  {t("hero.cta")}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/projects"
                  className="btn-pill-secondary"
                >
                  {t("hero.viewProjects")}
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
                  Service Snapshot
                </p>
                <div className="space-y-3">
                  {[
                    "Architecture + Planning + 3D",
                    "Construction with Material",
                    "Approvals, BOQ and Cost Support",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-xl bg-slate-900/25 border border-white/10 px-3 py-2.5 text-sm text-slate-100"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  {[
                    { label: "Service Lines", value: "8+" },
                    { label: "Projects", value: "150+" },
                    { label: "Coverage", value: "Bihar" },
                    { label: "Experience", value: "10+ Yrs" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/15 bg-white/10 px-2 py-2 text-center"
                    >
                      <p className="text-sm font-bold text-emerald-200">{item.value}</p>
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
            {trustHighlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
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

      <section className="py-20 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)]">
        <div className="ui-container">
          <div className="text-center mb-12">
            <p className="ui-section-eyebrow">Service Portfolio</p>
            <h2 className="ui-title">Comprehensive Services Under One Roof</h2>
            <p className="mt-3 max-w-2xl mx-auto text-slate-600">
              From planning to material supply, each service block is designed to reduce risk, improve quality,
              and keep your project moving smoothly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, i) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.accent} text-emerald-700 flex items-center justify-center mb-4 group-hover:bg-amber-300 group-hover:text-slate-900 transition-colors`}
                >
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{service.desc}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                      <ChevronRight className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="ui-container">
          <div className="text-center mb-12">
            <p className="ui-section-eyebrow">Delivery Process</p>
            <h2 className="ui-title">How Our Service Workflow Works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {deliveryFlow.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="rounded-3xl border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    {step.icon}
                  </span>
                  <span className="text-xs font-bold tracking-[0.12em] text-slate-400">STEP {index + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-900 text-white">
        <div className="ui-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 rounded-3xl border border-emerald-300/30 bg-white/5 backdrop-blur-sm p-7 sm:p-10">
              <p className="text-xs uppercase tracking-[0.14em] text-emerald-300 mb-2">Discuss Your Requirement</p>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3">Build Smarter With Professional Service Guidance</h3>
              <p className="text-slate-300 leading-relaxed mb-6 max-w-2xl">
                Tell us what you are planning and we will suggest the best service path for design,
                approvals, construction scope, and cost direction.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact"
                  className="btn-pill-primary px-6 py-3"
                >
                  {t("hero.cta")}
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
              <p className="text-amber-300 text-xs uppercase tracking-[0.14em] mb-2">Service Support</p>
              <h4 className="text-xl font-bold mb-4">Talk To Our Team</h4>
              <div className="space-y-3 text-sm text-slate-200">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 mt-0.5 shrink-0" />
                  <span>Architecture + Construction + Interior in coordinated workflow</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 mt-0.5 shrink-0" />
                  <span>Guidance for permissions, BOQ, material and execution sequence</span>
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

export default Services;

