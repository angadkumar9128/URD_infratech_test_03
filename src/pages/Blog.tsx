import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Loader2, Zap, Target } from "lucide-react";
import { useTranslation } from "react-i18next";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import PageHero from "../components/PageHero";
import { db, handleFirestoreError, OperationType } from "../firebase";
import type { BlogPost } from "../types/app";

const Blog = () => {
  const { t } = useTranslation();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map(
          (doc) => ({ id: doc.id, ...doc.data() }) as BlogPost,
        );
        setPosts(data);
        setLoading(false);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, "blogs"),
    );
    return () => unsubscribe();
  }, []);

  const postsThisMonth = posts.filter((post) => {
    const date = new Date(post.createdAt);
    const now = new Date();
    return (
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  }).length;
  const taggedPosts = posts.filter(
    (post) => (post.tags?.length || 0) > 0,
  ).length;

  return (
    <div className="pt-20 min-h-screen bg-white">
      <PageHero
        eyebrow={t("nav.blog")}
        title={t("hero.blogTitle")}
        subtitle={t("hero.blogSubtitle")}
        imageUrl="https://images.unsplash.com/photo-1454165833767-027ffea9e77b?auto=format&fit=crop&w=1920&q=80"
        actions={[
          { label: t("nav.projects"), href: "/projects" },
          { label: t("hero.cta"), href: "/contact", variant: "secondary" },
        ]}
        metrics={[
          {
            label: t("common.blogs"),
            value: String(posts.length),
            icon: <FileText className="w-4 h-4" />,
          },
          {
            label: "Published This Month",
            value: String(postsThisMonth),
            icon: <Zap className="w-4 h-4" />,
          },
          {
            label: "Tagged Articles",
            value: String(taggedPosts),
            icon: <Target className="w-4 h-4" />,
          },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {posts.map((post) => (
              <Link key={post.id} to={`/blog/${post.id}`} className="group">
                <div className="relative h-80 rounded-3xl overflow-hidden mb-6">
                  <img
                    src={
                      post.coverImage ||
                      "https://picsum.photos/seed/blog/800/600"
                    }
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt={post.title}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-4 text-xs text-gray-400 font-medium">
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span>5 {t("common.minRead")}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-500 line-clamp-2 leading-relaxed">
                    {post.content.substring(0, 150)}...
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
