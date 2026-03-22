import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Loader2 } from "lucide-react";
import i18n, { ensureLanguageTranslations } from "./i18n";
import { auth } from "./firebase";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User as FirebaseUser,
} from "firebase/auth";
import { SeoManager } from "./hooks/useSeo";
import { sendUserLoginNotification } from "./services/emailService";
import {
  getCurrentUserRole,
  upsertCurrentUser,
} from "./services/apiClient";
import {
  ADMIN_TEST_ALIAS_EMAIL,
  ADMIN_TEST_PASSWORD,
  resolveAdminLoginEmail,
} from "./constants/app";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import RoutePageSync from "./components/RoutePageSync";
import AutoTranslatePage from "./components/AutoTranslatePage";
import Home from "./pages/Home";

const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const CostCalculator = lazy(() => import("./pages/CostCalculator"));
const Admin = lazy(() => import("./pages/Admin"));
const LoginPage = lazy(() => import("./components/LoginPage"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const preferredLang = localStorage.getItem("preferredLang");
    if (preferredLang) {
      ensureLanguageTranslations(preferredLang).then(() =>
        i18n.changeLanguage(preferredLang),
      );
    }
  }, []);

  const syncCurrentUser = async (authUser: FirebaseUser) => {
    const result = await upsertCurrentUser({
      uid: authUser.uid,
      email: authUser.email || "",
      name: authUser.displayName || "",
    });
    setIsAdmin(result.role === "admin");
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (authUser) => {
      setUser(authUser);

      if (!authUser) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      try {
        await syncCurrentUser(authUser);
      } catch (error) {
        console.error("User sync failed:", error);
        setIsAdmin(false);
      } finally {
        setLoading(false);
      }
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
      await syncCurrentUser(result.user);
      await sendUserLoginNotification({
        uid: result.user.uid,
        email: result.user.email,
        name: result.user.displayName,
      });
      return { ok: true };
    } catch (error) {
      console.error("Google login failed:", error);
      const authCode = (error as { code?: string })?.code || "";
      if (authCode === "auth/unauthorized-domain") {
        return {
          ok: false,
          errorMessage: `Google sign-in is blocked for this domain (${window.location.host}). Add this domain in Firebase Console > Authentication > Settings > Authorized domains.`,
        };
      }
      return { ok: false, errorMessage: "Google sign-in failed. Please try again." };
    }
  };

  const handleAdminLogin = async (
    email: string,
    password: string,
  ): Promise<{ ok: boolean; errorMessage?: string }> => {
    const loginEmail = resolveAdminLoginEmail(email);
    const loginPassword = password.trim();

    try {
      let credential: Awaited<ReturnType<typeof signInWithEmailAndPassword>>;

      try {
        credential = await signInWithEmailAndPassword(auth, loginEmail, loginPassword);
      } catch (error) {
        const authCode = (error as { code?: string })?.code || "";
        const shouldCreateBootstrapAdmin =
          loginEmail === ADMIN_TEST_ALIAS_EMAIL &&
          loginPassword === ADMIN_TEST_PASSWORD &&
          (authCode === "auth/invalid-credential" ||
            authCode === "auth/user-not-found" ||
            authCode === "auth/invalid-email");

        if (!shouldCreateBootstrapAdmin) {
          throw error;
        }

        credential = await createUserWithEmailAndPassword(
          auth,
          loginEmail,
          loginPassword,
        );
      }

      await syncCurrentUser(credential.user);
      const roleInfo = await getCurrentUserRole();
      if (roleInfo.role !== "admin") {
        await signOut(auth);
        setIsAdmin(false);
        return {
          ok: false,
          errorMessage:
            "This account is not an admin. Assign role=admin in MongoDB users collection for this Firebase UID.",
        };
      }

      setIsAdmin(true);
      return { ok: true };
    } catch (error) {
      console.error("Admin login failed:", error);
      const authCode = (error as { code?: string })?.code || "";
      if (
        authCode === "auth/invalid-credential" ||
        authCode === "auth/user-not-found" ||
        authCode === "auth/wrong-password"
      ) {
        return {
          ok: false,
          errorMessage: "Invalid admin email or password.",
        };
      }
      if (authCode === "auth/operation-not-allowed") {
        return {
          ok: false,
          errorMessage:
            "Email/Password sign-in is disabled in Firebase. Enable it in Firebase Console > Authentication > Sign-in method.",
        };
      }
      return { ok: false, errorMessage: "Admin sign-in failed. Please try again." };
    }
  };

  const handleUserEmailSignUp = async (
    name: string,
    email: string,
    password: string,
  ): Promise<{ ok: boolean; errorMessage?: string }> => {
    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password.trim(),
      );

      if (name.trim()) {
        await updateProfile(credential.user, { displayName: name.trim() });
      }

      await syncCurrentUser(credential.user);
      await sendUserLoginNotification({
        uid: credential.user.uid,
        email: credential.user.email,
        name: credential.user.displayName || name,
      });

      return { ok: true };
    } catch (error) {
      console.error("Email signup failed:", error);
      const authCode = (error as { code?: string })?.code || "";
      if (authCode === "auth/email-already-in-use") {
        return {
          ok: false,
          errorMessage: "This email is already registered. Please sign in instead.",
        };
      }
      if (authCode === "auth/weak-password") {
        return {
          ok: false,
          errorMessage: "Password should be at least 6 characters.",
        };
      }
      return {
        ok: false,
        errorMessage: "Email sign-up failed. Please try again.",
      };
    }
  };

  const handleLogout = async () => {
    if (user) {
      await signOut(auth);
      setIsAdmin(false);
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
        <AutoTranslatePage />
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
              <Route path="/cost-calculator" element={<CostCalculator />} />
              <Route path="/admin" element={<Admin isAdmin={isAdmin} />} />
              <Route
                path="/login"
                element={
                  <LoginPage
                    user={user}
                    isAdmin={isAdmin}
                    onAdminLogin={handleAdminLogin}
                    onGoogleLogin={handleUserGoogleLogin}
                    onUserEmailSignUp={handleUserEmailSignUp}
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
