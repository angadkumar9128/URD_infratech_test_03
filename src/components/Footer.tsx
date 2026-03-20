import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import { COMPANY } from "../config/company";

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <img
                src={COMPANY.logoPath}
                className="h-10 w-auto brightness-0 invert"
                alt="URD Infratech Logo"
              />
              <span className="text-xl font-bold tracking-tight">
                URD Infratech
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {t("footer.aboutDesc")}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-6">
              {t("footer.quickLinks")}
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link
                  to="/about"
                  className="hover:text-emerald-500 transition-colors"
                >
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-emerald-500 transition-colors"
                >
                  {t("nav.services")}
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="hover:text-emerald-500 transition-colors"
                >
                  {t("nav.projects")}
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="hover:text-emerald-500 transition-colors"
                >
                  {t("nav.blog")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-6">
              {t("footer.services")}
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>{t("footer.architecture")}</li>
              <li>{t("footer.residential")}</li>
              <li>{t("footer.commercial")}</li>
              <li>{t("footer.interior")}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-6">
              {t("footer.contact")}
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>{t("footer.addressDetail")}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>{COMPANY.phoneDisplay}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>{COMPANY.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>
            Â© {new Date().getFullYear()} URD Infratech India Pvt Ltd.{" "}
            {t("footer.rights")}
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">
              {t("footer.privacy")}
            </a>
            <a href="#" className="hover:text-white">
              {t("footer.terms")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Pages ---

export default Footer;
