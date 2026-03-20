import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Loader2 } from "lucide-react";
import i18n, { ensureLanguageTranslations } from "./i18n";
import { auth, db } from "./firebase";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User as FirebaseUser,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { SeoManager } from "./hooks/useSeo";
import {
  ADMIN_TEST_PASSWORD,
  ADMIN_TEST_SESSION_KEY,
  ADMIN_TEST_USERNAME,
} from "./constants/app";
import { sendUserLoginNotification } from "./services/emailService";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import RoutePageSync from "./components/RoutePageSync";
import Home from "./pages/Home";

const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const Admin = lazy(() => import("./pages/Admin"));
const LoginPage = lazy(() => import("./components/LoginPage"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const isAdminSessionActive =
      localStorage.getItem(ADMIN_TEST_SESSION_KEY) === "true";
    setIsAdmin(isAdminSessionActive);

    const preferredLang = localStorage.getItem("preferredLang");
    if (preferredLang) {
      ensureLanguageTranslations(preferredLang).then(() =>
        i18n.changeLanguage(preferredLang),
      );
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleUserGoogleLogin = async (): Promise<{
    ok: boolean;
    errorMessage?: string;
  }> => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const userDoc = await getDoc(doc(db, "users", result.user.uid));
      if (!userDoc.exists()) {
        await setDoc(doc(db, "users", result.user.uid), {
          email: result.user.email,
          role: "user",
          displayName: result.user.displayName,
        });
      }
      await sendUserLoginNotification({
        uid: result.user.uid,
        email: result.user.email,
        name: result.user.displayName,
      });
      return { ok: true };
    } catch (error) {
      console.error("Login failed:", error);
      const authCode = (error as { code?: string })?.code || "";
      if (authCode === "auth/unauthorized-domain") {
        return {
          ok: false,
          errorMessage: `Google sign-in is blocked for this domain (${window.location.host}). Add it in Firebase Console > Authentication > Settings > Authorized domains.`,
        };
      }
      return { ok: false, errorMessage: "Google sign-in failed. Please try again." };
    }
  };

  const handleAdminLogin = (username: string, password: string) => {
    const isValidAdmin =
      username === ADMIN_TEST_USERNAME && password === ADMIN_TEST_PASSWORD;
    if (!isValidAdmin) return false;
    localStorage.setItem(ADMIN_TEST_SESSION_KEY, "true");
    setIsAdmin(true);
    return true;
  };

  const handleAdminLogout = () => {
    localStorage.removeItem(ADMIN_TEST_SESSION_KEY);
    setIsAdmin(false);
  };

  const handleLogout = async () => {
    if (user) {
      await signOut(auth);
    }
    if (isAdmin) {
      handleAdminLogout();
    }
  };

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <Loader2 className="w-10 h-10 animate-spin text-emerald-600" />
      </div>
    );

  return (
    <Router>
      <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-emerald-100 selection:text-emerald-900">
        <SeoManager />
        <RoutePageSync />
        <Navbar user={user} isAdmin={isAdmin} onLogout={handleLogout} />

        <main id="main-content">
          <Suspense
            fallback={
              <div className="h-[60vh] flex items-center justify-center bg-white">
                <Loader2 className="w-10 h-10 animate-spin text-emerald-600" />
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<Admin isAdmin={isAdmin} />} />
              <Route
                path="/login"
                element={
                  <LoginPage
                    user={user}
                    isAdmin={isAdmin}
                    onAdminLogin={handleAdminLogin}
                    onGoogleLogin={handleUserGoogleLogin}
                  />
                }
              />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
        <Chatbot />
      </div>
    </Router>
  );
}
