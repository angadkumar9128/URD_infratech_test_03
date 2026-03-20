import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Shield, Zap, Award, Leaf, Target, Eye } from "lucide-react";
import PageHero from "../components/PageHero";

const About = () => {
  const { t } = useTranslation();

  const values = [
    {
      title: t("about.integrityTitle"),
      desc: t("about.integrityDesc"),
      icon: <Shield className="w-8 h-8 text-emerald-600" />,
    },
    {
      title: t("about.innovationTitle"),
      desc: t("about.innovationDesc"),
      icon: <Zap className="w-8 h-8 text-emerald-600" />,
    },
    {
      title: t("about.excellenceTitle"),
      desc: t("about.excellenceDesc"),
      icon: <Award className="w-8 h-8 text-emerald-600" />,
    },
    {
      title: t("about.sustainabilityTitle"),
      desc: t("about.sustainabilityDesc"),
      icon: <Leaf className="w-8 h-8 text-emerald-600" />,
    },
  ];

  const team = [
    {
      name: "Er. Abhishek Raj",
      role: t("about.ceoRole"),
      image: "https://picsum.photos/seed/ceo/400/400",
    },
    {
      name: "Er. Ritesh Kumar Thakur",
      role: t("about.pmRole"),
      image: "https://picsum.photos/seed/pm/400/400",
    },
    {
      name: "Ar. Sneha Singh",
      role: t("about.archRole"),
      image: "https://picsum.photos/seed/arch/400/400",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/about-hero/1920/1080"
            className="w-full h-full object-cover brightness-50"
            alt="About Hero"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            {t("hero.aboutTitle")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl max-w-2xl mx-auto font-light"
          >
            {t("hero.aboutSubtitle")}
          </motion.p>
        </div>
      </section>

      {/* History Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4">
                {t("about.ourStory")}
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {t("about.legacyTitle")}
              </h3>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>{t("about.storyP1")}</p>
                <p>{t("about.storyP2")}</p>
                <p>{t("about.storyP3")}</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://picsum.photos/seed/history/800/800"
                  className="w-full h-full object-cover"
                  alt="Our History"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-emerald-600 text-white p-8 rounded-3xl shadow-xl hidden md:block">
                <p className="text-5xl font-bold mb-2">10+</p>
                <p className="text-sm uppercase tracking-widest">
                  {t("about.yearsExcellence")}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100"
            >
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-8">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">
                {t("about.missionTitle")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("about.missionDesc")}
              </p>
            </motion.div>
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">
                {t("about.visionTitle")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("about.visionDesc")}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4">
              {t("about.coreValues")}
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
              {t("about.principlesTitle")}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-gray-50 hover:bg-emerald-600 hover:text-white transition-all group"
              >
                <div className="mb-6 group-hover:text-white transition-colors">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold mb-4">{value.title}</h4>
                <p className="text-sm opacity-80 leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4">
              {t("about.ourTeam")}
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
              {t("about.meetExperts")}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative aspect-square rounded-3xl overflow-hidden mb-6">
                  <img
                    src={member.image}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    alt={member.name}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <div className="text-white">
                      <p className="font-bold text-lg">{member.name}</p>
                      <p className="text-sm opacity-80">{member.role}</p>
                    </div>
                  </div>
                </div>
                <div className="text-center group-hover:hidden">
                  <h4 className="text-xl font-bold text-gray-900">
                    {member.name}
                  </h4>
                  <p className="text-gray-500 text-sm">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
