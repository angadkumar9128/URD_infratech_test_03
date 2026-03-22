import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Globe, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ensureLanguageTranslations } from "../i18n";
import { User as FirebaseUser } from "firebase/auth";
import { COMPANY } from "../config/company";

const Navbar = ({
  user,
  isAdmin,
  onLogout,
}: {
  user: FirebaseUser | null;
  isAdmin: boolean;
  onLogout: () => Promise<void>;
}) => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [showLangs, setShowLangs] = useState(false);

  const languages = [
    { code: "en", name: "English" },
    { code: "hi", name: "Hindi" },
    { code: "bn", name: "Bengali" },
    { code: "mr", name: "Marathi" },
    { code: "te", name: "Telugu" },
    { code: "ta", name: "Tamil" },
    { code: "gu", name: "Gujarati" },
    { code: "ur", name: "Urdu" },
    { code: "kn", name: "Kannada" },
    { code: "or", name: "Odia" },
    { code: "ml", name: "Malayalam" },
    { code: "pa", name: "Punjabi" },
  ];

  const navLinks = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.about"), path: "/about" },
    { name: t("nav.services"), path: "/services" },
    { name: t("nav.projects"), path: "/projects" },
    { name: t("nav.blog"), path: "/blog" },
    { name: t("nav.contact"), path: "/contact" },
  ];

  const handleLanguageChange = (langCode: string) => {
    localStorage.setItem("preferredLang", langCode);
    i18n.changeLanguage(langCode);
    setShowLangs(false);
    ensureLanguageTranslations(langCode).then(() => i18n.changeLanguage(langCode));
  };

  useEffect(() => {
    setIsOpen(false);
    setShowLangs(false);
  }, [location.pathname]);

  return (
    <nav className="fixed top-0 w-full bg-white/92 backdrop-blur-md z-50 border-b border-gray-100/90">
      <div className="ui-container">
        <div className="flex justify-between h-16 sm:h-20 items-center">
          <Link to="/" className="flex items-center gap-2">
            <img
              src={COMPANY.logoPath}
              className="h-10 sm:h-12 w-auto object-contain"
              alt="URD Infratech Logo"
            />
            <span className="text-lg sm:text-xl font-bold tracking-tight text-gray-900 hidden sm:block">
              URD <span className="text-emerald-600">Infratech</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-2 lg:gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-gray-600 hover:text-emerald-600 hover:bg-emerald-50/60"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            {isAdmin && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `text-sm font-medium border px-3 py-1.5 rounded-full transition-colors ${
                    isActive
                      ? "border-emerald-700 text-emerald-700 bg-emerald-50"
                      : "text-emerald-600 border-emerald-600 hover:bg-emerald-50"
                  }`
                }
              >
                {t("nav.admin")}
              </NavLink>
            )}

            <div className="relative">
              <button
                onClick={() => setShowLangs((prev) => !prev)}
                className="h-10 w-10 inline-flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Change language"
              >
                <Globe className="w-5 h-5 text-gray-600" />
              </button>
              <AnimatePresence>
                {showLangs && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 overflow-hidden"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                          i18n.language === lang.code
                            ? "bg-emerald-50 text-emerald-700"
                            : "text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
                        }`}
                      >
                        {lang.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {user || isAdmin ? (
              <div className="flex items-center gap-3">
                {user ? (
                  <img
                    src={user.photoURL || ""}
                    className="w-8 h-8 rounded-full border border-gray-200"
                    alt="Avatar"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 text-xs font-bold flex items-center justify-center">
                    AD
                  </div>
                )}
                <button
                  onClick={() => void onLogout()}
                  className="text-sm font-medium text-gray-600 hover:text-red-600 rounded-full px-2 py-1.5"
                >
                  {t("common.logout")}
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 bg-gray-900 text-white px-5 min-h-[44px] rounded-full text-sm font-medium hover:bg-gray-800 transition-all"
              >
                <User className="w-4 h-4" />
                <span>{t("common.signIn")}</span>
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center gap-1.5">
            <button
              onClick={() => {
                setIsOpen(false);
                setShowLangs((prev) => !prev);
              }}
              className="h-11 w-11 inline-flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Change language"
            >
              <Globe className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={() => {
                setShowLangs(false);
                setIsOpen((prev) => !prev);
              }}
              className="h-11 w-11 inline-flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showLangs && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden bg-white/98 backdrop-blur border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-3">
              <p className="text-[11px] uppercase tracking-wide text-gray-400 mb-2">
                Language
              </p>
              <div className="grid grid-cols-2 gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`px-2 py-2 rounded-lg text-xs font-medium border transition-colors ${
                      i18n.language === lang.code
                        ? "text-emerald-700 bg-white border-emerald-200"
                        : "text-gray-600 hover:bg-white hover:text-emerald-600 border-transparent hover:border-gray-200"
                    }`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/98 backdrop-blur border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1.5 max-h-[calc(100vh-4rem)] overflow-y-auto">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-3.5 min-h-[44px] text-base font-medium rounded-xl transition-colors ${
                      isActive
                        ? "bg-emerald-50 text-emerald-700"
                        : "text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              {isAdmin && (
                <NavLink
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-3.5 min-h-[44px] text-base font-medium rounded-xl ${
                      isActive
                        ? "bg-emerald-50 text-emerald-700"
                        : "text-emerald-600 hover:bg-emerald-50"
                    }`
                  }
                >
                  {t("nav.admin")}
                </NavLink>
              )}

              <div className="pt-2">
                {user || isAdmin ? (
                  <div className="rounded-xl border border-gray-200 bg-gray-50 p-3.5">
                    <div className="flex items-center gap-3 mb-3">
                      {user ? (
                        <img
                          src={user.photoURL || ""}
                          className="w-9 h-9 rounded-full border border-gray-200"
                          alt="Avatar"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 text-xs font-bold flex items-center justify-center">
                          AD
                        </div>
                      )}
                      <p className="text-sm text-gray-700 font-medium truncate">
                        {user?.displayName || user?.email || "Admin"}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        void onLogout();
                      }}
                      className="w-full min-h-[44px] rounded-lg bg-white border border-gray-200 text-sm font-semibold text-gray-700 hover:text-red-600 hover:border-red-200 transition-colors"
                    >
                      {t("common.logout")}
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center min-h-[44px] px-4 py-3 text-base font-semibold text-white bg-gray-900 hover:bg-gray-800 rounded-xl transition-colors"
                  >
                    {t("common.signIn")}
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
