import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Globe, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import i18n, { ensureLanguageTranslations } from "../i18n";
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

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <img
              src={COMPANY.logoPath}
              className="h-12 w-auto"
              alt="URD Infratech Logo"
            />
            <span className="text-xl font-bold tracking-tight text-gray-900 hidden sm:block">
              URD <span className="text-emerald-600">Infratech</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/admin"
                className="text-sm font-medium text-emerald-600 border border-emerald-600 px-3 py-1 rounded-full hover:bg-emerald-50 transition-colors"
              >
                {t("nav.admin")}
              </Link>
            )}

            <div className="relative">
              <button
                onClick={() => setShowLangs(!showLangs)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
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
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
                      >
                        {lang.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {user || isAdmin ? (
              <div className="flex items-center space-x-3">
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
                  onClick={onLogout}
                  className="text-sm font-medium text-gray-600 hover:text-red-600"
                >
                  {t("common.logout")}
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center space-x-2 bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all"
              >
                <User className="w-4 h-4" />
                <span>{t("common.signIn")}</span>
              </Link>
            )}
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={() => setShowLangs(!showLangs)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <Globe className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-xl transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              {showLangs && (
                <div className="mt-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <p className="text-[11px] uppercase tracking-wide text-gray-400 mb-2">
                    Language
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className="px-2 py-2 rounded-lg text-xs font-medium text-gray-600 hover:bg-white hover:text-emerald-600 border border-transparent hover:border-gray-200 transition-colors"
                      >
                        {lang.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-emerald-600 hover:bg-emerald-50 rounded-xl"
                >
                  {t("nav.admin")}
                </Link>
              )}
              {!(user || isAdmin) && (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-left px-3 py-4 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-xl"
                >
                  {t("common.signIn")}
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
