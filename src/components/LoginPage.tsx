import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User as FirebaseUser } from "firebase/auth";
import { COMPANY } from "../config/company";

const LoginPage = ({
  user,
  isAdmin,
  onAdminLogin,
  onGoogleLogin,
}: {
  user: FirebaseUser | null;
  isAdmin: boolean;
  onAdminLogin: (username: string, password: string) => boolean;
  onGoogleLogin: () => Promise<{ ok: boolean; errorMessage?: string }>;
}) => {
  const navigate = useNavigate();
  const [adminUsername, setAdminUsername] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");
  const [googleError, setGoogleError] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    if (user || isAdmin) {
      navigate("/", { replace: true });
    }
  }, [user, isAdmin, navigate]);

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = onAdminLogin(adminUsername.trim(), adminPassword.trim());
    if (!isValid) {
      setAdminError("Invalid admin username or password.");
      return;
    }
    setAdminError("");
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

  return (
    <div className="pt-20 min-h-screen bg-[radial-gradient(circle_at_15%_20%,#d1fae5,transparent_35%),radial-gradient(circle_at_85%_80%,#dbeafe,transparent_35%),#f8fafc]">
      <div className="min-h-[calc(100vh-5rem)] px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex items-center justify-center">
        <div className="w-full max-w-5xl rounded-3xl overflow-hidden border border-gray-200 bg-white shadow-2xl grid grid-cols-1 md:grid-cols-2">
          <div className="hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-emerald-700 to-emerald-500 text-white">
            <div className="space-y-4">
              <img src={COMPANY.logoPath} alt="URD Infratech Logo" className="h-12 w-auto" />
              <h1 className="text-3xl font-bold leading-tight">
                Welcome Back to URD Infratech
              </h1>
              <p className="text-emerald-100 text-sm leading-relaxed">
                Sign in to manage admin updates or continue with Google as a normal user.
              </p>
            </div>
            <p className="text-xs text-emerald-100/90">
              Secure access for project and content management.
            </p>
          </div>

          <div className="p-6 sm:p-8 lg:p-10 space-y-7">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">Sign In</h2>
              <p className="text-sm text-gray-500">
                Continue as admin or normal user.
              </p>
            </div>

            <form onSubmit={handleAdminSubmit} className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Admin Login (Testing)
              </p>
              <input
                value={adminUsername}
                onChange={(e) => setAdminUsername(e.target.value)}
                placeholder="Admin Username"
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
                className="w-full bg-emerald-600 text-white py-3 rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors"
              >
                Login as Admin
              </button>
            </form>

            <div className="border-t border-gray-100 pt-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Normal User Login
              </p>
              <button
                onClick={handleGoogleSubmit}
                disabled={googleLoading}
                className="w-full bg-gray-900 text-white py-3 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors disabled:opacity-60"
              >
                {googleLoading ? "Signing in..." : "Continue with Google"}
              </button>
              {googleError && <p className="text-xs text-red-600">{googleError}</p>}
              <p className="text-xs text-gray-500">
                If Google sign-in fails with unauthorized-domain, add your current domain in Firebase Authorized Domains.
              </p>
            </div>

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
