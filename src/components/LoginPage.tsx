import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User as FirebaseUser } from "firebase/auth";
import { COMPANY } from "../config/company";

const LoginPage = ({
  user,
  isAdmin,
  onAdminLogin,
  onGoogleLogin,
  onUserEmailSignUp,
}: {
  user: FirebaseUser | null;
  isAdmin: boolean;
  onAdminLogin: (
    email: string,
    password: string,
  ) => Promise<{ ok: boolean; errorMessage?: string }>;
  onGoogleLogin: () => Promise<{ ok: boolean; errorMessage?: string }>;
  onUserEmailSignUp: (
    name: string,
    email: string,
    password: string,
  ) => Promise<{ ok: boolean; errorMessage?: string }>;
}) => {
  const navigate = useNavigate();

  const [adminEmail, setAdminEmail] = useState("urd@admin123");
  const [adminPassword, setAdminPassword] = useState("urd@123");
  const [adminError, setAdminError] = useState("");

  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupError, setSignupError] = useState("");

  const [googleError, setGoogleError] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    if (user || isAdmin) {
      navigate("/", { replace: true });
    }
  }, [user, isAdmin, navigate]);

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError("");
    const result = await onAdminLogin(adminEmail.trim(), adminPassword.trim());
    if (!result.ok) {
      setAdminError(result.errorMessage || "Admin sign-in failed.");
      return;
    }
    navigate("/admin");
  };

  const handleGoogleSubmit = async () => {
    setGoogleLoading(true);
    setGoogleError("");
    const result = await onGoogleLogin();
    setGoogleLoading(false);
    if (!result.ok) {
      setGoogleError(result.errorMessage || "Google sign-in failed.");
      return;
    }
    navigate("/");
  };

  const handleUserSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignupError("");
    const result = await onUserEmailSignUp(
      signupName,
      signupEmail,
      signupPassword,
    );
    if (!result.ok) {
      setSignupError(result.errorMessage || "Sign-up failed.");
      return;
    }
    navigate("/");
  };

  return (
    <div className="pt-20 min-h-screen bg-[radial-gradient(circle_at_15%_20%,#d1fae5,transparent_35%),radial-gradient(circle_at_85%_80%,#dbeafe,transparent_35%),#f8fafc]">
      <div className="min-h-[calc(100vh-5rem)] px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex items-center justify-center">
        <div className="w-full max-w-6xl rounded-3xl overflow-hidden border border-gray-200 bg-white shadow-2xl grid grid-cols-1 lg:grid-cols-2">
          <div className="hidden lg:flex flex-col justify-between p-10 bg-gradient-to-br from-emerald-700 to-emerald-500 text-white">
            <div className="space-y-4">
              <img
                src={COMPANY.logoPath}
                alt="URD Infratech Logo"
                className="h-12 w-auto object-contain"
              />
              <h1 className="text-3xl font-bold leading-tight">
                Welcome Back to URD Infratech
              </h1>
              <p className="text-emerald-100 text-sm leading-relaxed">
                Secure access for users and admins with Firebase Authentication.
              </p>
            </div>
            <p className="text-xs text-emerald-100/90">
              Admin role is controlled by MongoDB and verified on backend.
            </p>
          </div>

          <div className="p-6 sm:p-8 lg:p-10 space-y-7 max-h-[calc(100vh-7rem)] overflow-y-auto">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">Sign In</h2>
              <p className="text-sm text-gray-500">
                Continue with Google, create user account, or sign in as admin.
              </p>
            </div>

            <div className="border border-gray-100 rounded-2xl p-4 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Google Sign-In
              </p>
              <button
                onClick={handleGoogleSubmit}
                disabled={googleLoading}
                className="w-full bg-gray-900 text-white py-3 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors disabled:opacity-60"
              >
                {googleLoading ? "Signing in..." : "Continue with Google"}
              </button>
              {googleError && <p className="text-xs text-red-600">{googleError}</p>}
            </div>

            <form
              onSubmit={handleUserSignUp}
              className="border border-gray-100 rounded-2xl p-4 space-y-3"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                User Sign-Up (Email/Password)
              </p>
              <input
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                placeholder="Full Name"
                className="w-full bg-gray-50 rounded-xl px-4 py-3 text-sm border border-gray-200 focus:border-emerald-400 focus:outline-none"
                required
              />
              <input
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                placeholder="Email"
                type="email"
                className="w-full bg-gray-50 rounded-xl px-4 py-3 text-sm border border-gray-200 focus:border-emerald-400 focus:outline-none"
                required
              />
              <input
                type="password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                placeholder="Password"
                className="w-full bg-gray-50 rounded-xl px-4 py-3 text-sm border border-gray-200 focus:border-emerald-400 focus:outline-none"
                required
              />
              {signupError && (
                <p className="text-xs text-red-600">{signupError}</p>
              )}
              <button
                type="submit"
                className="w-full bg-emerald-600 text-white py-3 rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors"
              >
                Create User Account
              </button>
            </form>

            <form
              onSubmit={handleAdminSubmit}
              className="border border-gray-100 rounded-2xl p-4 space-y-3"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                Admin Login (Email/Password)
              </p>
              <input
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="Admin Username or Email"
                type="text"
                className="w-full bg-gray-50 rounded-xl px-4 py-3 text-sm border border-gray-200 focus:border-emerald-400 focus:outline-none"
                required
              />
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Admin Password"
                className="w-full bg-gray-50 rounded-xl px-4 py-3 text-sm border border-gray-200 focus:border-emerald-400 focus:outline-none"
                required
              />
              {adminError && <p className="text-xs text-red-600">{adminError}</p>}
              <button
                type="submit"
                className="w-full bg-amber-600 text-white py-3 rounded-xl text-sm font-semibold hover:bg-amber-700 transition-colors"
              >
                Login as Admin
              </button>
            </form>

            <Link
              to="/"
              className="inline-flex items-center text-sm text-gray-500 hover:text-emerald-600 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
