import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Plus,
  Image as ImageIcon,
  Edit,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { COMPANY } from "../config/company";

const Home = () => {
  const { t } = useTranslation();
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/construction/1920/1080"
            className="w-full h-full object-cover brightness-50"
            alt="Hero"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              {t("hero.title")}
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 font-light">
              {t("hero.subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/contact"
                className="bg-emerald-600 text-white px-8 py-4 rounded-full font-bold text-center hover:bg-emerald-700 transition-all transform hover:scale-105"
              >
                {t("hero.cta")}
              </Link>
              <Link
                to="/projects"
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold text-center hover:bg-white/20 transition-all"
              >
                {t("hero.viewProjects")}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: t("stats.projectsCompleted"), value: "150+" },
              { label: t("stats.happyClients"), value: "200+" },
              { label: t("stats.yearsExperience"), value: "15+" },
              { label: t("stats.teamMembers"), value: "50+" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-bold text-emerald-600 mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500 uppercase tracking-widest">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t("hero.servicesTitle")}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t("hero.servicesSubtitle")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: t("services.architectureTitle"),
                desc: t("services.architectureDesc"),
                icon: <Edit className="w-6 h-6" />,
              },
              {
                title: t("services.constructionTitle"),
                desc: t("services.constructionDesc"),
                icon: <Plus className="w-6 h-6" />,
              },
              {
                title: t("services.interiorTitle"),
                desc: t("services.interiorDesc"),
                icon: <ImageIcon className="w-6 h-6" />,
              },
            ].map((s, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group"
              >
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  {s.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {s.desc}
                </p>
                <Link
                  to="/services"
                  className="text-emerald-600 font-bold text-sm flex items-center"
                >
                  {t("common.learnMore")}{" "}
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
