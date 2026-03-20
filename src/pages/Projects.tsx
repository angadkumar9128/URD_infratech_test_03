import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Loader2, Target, Award, Zap } from "lucide-react";
import { useTranslation } from "react-i18next";
import { collection, addDoc, query, orderBy, onSnapshot } from "firebase/firestore";
import PageHero from "../components/PageHero";
import { db, handleFirestoreError, OperationType } from "../firebase";
import type { Project } from "../types/app";

const Projects = () => {
  const { t } = useTranslation();
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<"all" | "ongoing" | "completed">("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "projects"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map(
          (doc) => ({ id: doc.id, ...doc.data() }) as Project,
        );

        // Seed demo data if empty
        if (data.length === 0) {
          const demoProjects: any[] = [
            {
              title: "Luxury Residential Villa",
              description:
                "A premium 5-bedroom villa featuring modern architectural design, sustainable materials, and smart home integration. This project showcases our expertise in high-end residential construction with a focus on luxury and comfort.",
              status: "completed",
              images: [
                "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?auto=format&fit=crop&w=1200&q=80",
              ],
              location: "Bodhgaya, Gaya, Bihar",
              createdAt: new Date().toISOString(),
              authorId: "system",
            },
            {
              title: "Modern Commercial Hub",
              description:
                "An ongoing multi-storey commercial complex designed for retail outlets and corporate offices. The project features a glass facade, ample parking, and earthquake-resistant structure, setting a new benchmark for commercial spaces in Gaya.",
              status: "ongoing",
              images: [
                "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
              ],
              location: "Main Road, Gaya, Bihar",
              createdAt: new Date().toISOString(),
              authorId: "system",
            },
            {
              title: "Urban Apartment Complex",
              description:
                "A completed residential project consisting of 3BHK and 4BHK apartments. Focused on providing affordable yet high-quality living spaces with modern amenities like a gym, community hall, and 24/7 security.",
              status: "completed",
              images: [
                "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
              ],
              location: "Patna, Bihar",
              createdAt: new Date().toISOString(),
              authorId: "system",
            },
            {
              title: "Industrial Warehouse Facility",
              description:
                "A large-scale industrial warehouse project designed for efficient logistics and storage. Features high-load bearing floors, advanced fire safety systems, and sustainable lighting solutions.",
              status: "completed",
              images: [
                "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
              ],
              location: "Industrial Area, Gaya, Bihar",
              createdAt: new Date().toISOString(),
              authorId: "system",
            },
          ];
          demoProjects.forEach(async (p) => {
            await addDoc(collection(db, "projects"), p);
          });
        }

        setProjects(data);
        setLoading(false);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, "projects"),
    );
    return () => unsubscribe();
  }, []);

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.status === filter);
  const completedProjectsCount = projects.filter(
    (project) => project.status === "completed",
  ).length;
  const ongoingProjectsCount = projects.filter(
    (project) => project.status === "ongoing",
  ).length;

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <PageHero
        eyebrow={t("nav.projects")}
        title={t("hero.projectsTitle")}
        subtitle={t("hero.projectsSubtitle")}
        imageUrl="https://images.unsplash.com/photo-1503387762-592dee582a7b?auto=format&fit=crop&w=1920&q=80"
        actions={[
          { label: t("common.discussProject"), href: "/contact" },
          { label: t("nav.blog"), href: "/blog", variant: "secondary" },
        ]}
        metrics={[
          {
            label: t("common.projects"),
            value: String(projects.length),
            icon: <Target className="w-4 h-4" />,
          },
          {
            label: t("common.completed"),
            value: String(completedProjectsCount),
            icon: <Award className="w-4 h-4" />,
          },
          {
            label: t("common.ongoing"),
            value: String(ongoingProjectsCount),
            icon: <Zap className="w-4 h-4" />,
          },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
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
                        project.images[0] ||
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
                      {project.description}
                    </p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
