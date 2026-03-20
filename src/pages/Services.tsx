import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Home as HomeIcon,
  Layers,
  FileCheck,
  Banknote,
  Compass,
  Calculator,
  Briefcase,
  Truck,
  ChevronRight,
} from "lucide-react";
import PageHero from "../components/PageHero";

const Services = () => {
  const { t } = useTranslation();
  const services = [
    {
      title: t("services.housePlanningTitle"),
      desc: t("services.housePlanningDesc"),
      icon: <HomeIcon className="w-8 h-8 text-emerald-600" />,
      features: [
        t("services.floorPlans"),
        t("services.structuralDesign"),
        t("services.walkthroughs"),
        t("services.vastu"),
      ],
    },
    {
      title: t("services.interiorTitle"),
      desc: t("services.interiorDesc"),
      icon: <Layers className="w-8 h-8 text-emerald-600" />,
      features: [
        t("services.facades"),
        t("services.kitchens"),
        t("services.lighting"),
        t("services.landscape"),
      ],
    },
    {
      title: t("services.permitsTitle"),
      desc: t("services.permitsDesc"),
      icon: <FileCheck className="w-8 h-8 text-emerald-600" />,
      features: [
        t("services.municipal"),
        t("services.noc"),
        t("services.legal"),
        t("services.sanctioning"),
      ],
    },
    {
      title: t("services.loansTitle"),
      desc: t("services.loansDesc"),
      icon: <Banknote className="w-8 h-8 text-emerald-600" />,
      features: [
        t("services.bankCoord"),
        t("services.docAssist"),
        t("services.fastProcessing"),
        t("services.lowInterest"),
      ],
    },
    {
      title: t("services.surveyingTitle"),
      desc: t("services.surveyingDesc"),
      icon: <Compass className="w-8 h-8 text-emerald-600" />,
      features: [
        t("services.topoSurvey"),
        t("services.boundary"),
        t("services.digitalMeasure"),
        t("services.leveling"),
      ],
    },
    {
      title: t("services.estimationTitle"),
      desc: t("services.estimationDesc"),
      icon: <Calculator className="w-8 h-8 text-emerald-600" />,
      features: [
        t("services.boq"),
        t("services.materialList"),
        t("services.laborCosting"),
        t("services.budgetOpt"),
      ],
    },
    {
      title: t("services.tenderTitle"),
      desc: t("services.tenderDesc"),
      icon: <Briefcase className="w-8 h-8 text-emerald-600" />,
      features: [
        t("services.roadConst"),
        t("services.publicBuild"),
        t("services.bridgeWorks"),
        t("services.contractMgmt"),
      ],
    },
    {
      title: t("services.materialTitle"),
      desc: t("services.materialDesc"),
      icon: <Truck className="w-8 h-8 text-emerald-600" />,
      features: [
        t("services.cementSteel"),
        t("services.bricksSand"),
        t("services.electrical"),
        t("services.plumbing"),
      ],
    },
  ];

  return (
    <div className="pt-20">
      <PageHero
        eyebrow={t("nav.services")}
        title={t("hero.servicesTitle")}
        subtitle={t("hero.servicesSubtitle")}
        imageUrl="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80"
        actions={[
          { label: t("hero.cta"), href: "/contact" },
          {
            label: t("hero.viewProjects"),
            href: "/projects",
            variant: "secondary",
          },
        ]}
        metrics={[
          {
            label: t("services.housePlanningTitle"),
            value: "2D + 3D",
            icon: <HomeIcon className="w-4 h-4" />,
          },
          {
            label: t("services.permitsTitle"),
            value: "Legal + NOC",
            icon: <FileCheck className="w-4 h-4" />,
          },
          {
            label: t("services.materialTitle"),
            value: "End-to-End",
            icon: <Truck className="w-4 h-4" />,
          },
        ]}
      />

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-2xl transition-all group"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  {s.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-emerald-600 transition-colors">
                  {s.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {s.desc}
                </p>
                <ul className="space-y-2">
                  {s.features.map((f, j) => (
                    <li
                      key={j}
                      className="flex items-center text-xs text-gray-500"
                    >
                      <ChevronRight className="w-3 h-3 text-emerald-500 mr-2" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            {t("common.askSomething")}
          </h2>
          <Link
            to="/contact"
            className="inline-block bg-white text-emerald-600 px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-all transform hover:scale-105"
          >
            {t("hero.cta")}
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
