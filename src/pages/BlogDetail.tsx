import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useTranslation } from "react-i18next";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import type { BlogPost } from "../types/app";

const BlogDetail = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      if (!id) return;
      const docRef = doc(db, "blogs", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setPost({ id: docSnap.id, ...docSnap.data() } as BlogPost);
      }
      setLoading(false);
    };
    fetch();
  }, [id]);

  if (loading)
    return (
      <div className="pt-40 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );
  if (!post)
    return <div className="pt-40 text-center">{t("common.postNotFound")}</div>;

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <img
          src={post.coverImage}
          className="w-full h-[400px] object-cover rounded-3xl mb-12 shadow-xl"
          alt=""
        />
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          {post.title}
        </h1>
        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-12">
          <span>{t("common.byAdmin")}</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="prose prose-emerald max-w-none">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
