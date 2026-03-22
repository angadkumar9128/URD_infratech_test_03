import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  ExternalLink,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Twitter,
  Globe2,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { COMPANY } from "../config/company";

const Footer = () => {
  const { t } = useTranslation();

  const socialIconMap: Record<string, ReactNode> = {
    instagram: <Instagram className="w-4 h-4" />,
    facebook: <Facebook className="w-4 h-4" />,
    linkedin: <Linkedin className="w-4 h-4" />,
    youtube: <Youtube className="w-4 h-4" />,
    twitter: <Twitter className="w-4 h-4" />,
    website: <Globe2 className="w-4 h-4" />,
  };

  return (
    <footer className="bg-slate-950 text-white pt-14 sm:pt-20 pb-8 sm:pb-10 border-t border-white/10">
      <div className="ui-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img
                src={COMPANY.logoPath}
                className="h-10 w-auto object-contain"
                alt="URD Infratech Logo"
              />
              <span className="text-lg sm:text-xl font-bold tracking-tight">
                URD Infratech
              </span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed mb-3">
              {t("footer.aboutDesc")}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-white/10 text-sm font-semibold text-white hover:bg-emerald-500/20 transition-colors"
              >
                {t("hero.cta")}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={COMPANY.oldWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-white/15 text-sm font-semibold text-slate-200 hover:text-white hover:border-emerald-300/45 transition-colors"
              >
                Old Website
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300 mb-2">
              {t("footer.quickLinks")}
            </h4>
            <ul className="space-y-0.5 text-sm text-slate-300">
              {[
                { to: "/about", label: t("nav.about") },
                { to: "/services", label: t("nav.services") },
                { to: "/projects", label: t("nav.projects") },
                { to: "/blog", label: t("nav.blog") },
                { to: "/contact", label: t("nav.contact") },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center py-1 rounded-lg hover:text-emerald-300 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300 mb-2">
              {t("footer.services")}
            </h4>
            <ul className="space-y-1 text-sm text-slate-300">
              {[
                t("footer.architecture"),
                t("footer.residential"),
                t("footer.commercial"),
                t("footer.interior"),
              ].map((service) => (
                <li
                  key={service}
                  className="flex items-center py-1 rounded-lg hover:text-emerald-300 transition-colors"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300 mb-2">
              {t("footer.contact")}
            </h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{t("footer.addressDetail")}</span>
              </li>
              <li>
                <a
                  href={`tel:+${COMPANY.phoneRaw}`}
                  className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-white/5 hover:text-emerald-300 transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-2.5 rounded-lg px-2 py-1.5 hover:bg-white/5 hover:text-emerald-300 transition-colors"
                >
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="break-all">{COMPANY.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 sm:px-6 py-4 sm:py-5 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
            <p className="text-xs uppercase tracking-[0.16em] text-emerald-300 font-semibold">
              Connect With Us
            </p>
            <p className="text-xs text-slate-400">
              Follow for project updates, design ideas, and construction
              insights.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {COMPANY.socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] rounded-xl border border-white/10 bg-slate-900/60 text-xs font-semibold text-slate-200 hover:text-emerald-200 hover:border-emerald-300/45 hover:bg-slate-900 transition-colors"
              >
                {socialIconMap[social.id] || <Globe2 className="w-4 h-4" />}
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} URD Infratech India Pvt Ltd.{" "}
            {t("footer.rights")}
          </p>
          <div className="flex items-center gap-4 sm:gap-6">
            <a href="#" className="hover:text-white transition-colors">
              {t("footer.privacy")}
            </a>
            <a href="#" className="hover:text-white transition-colors">
              {t("footer.terms")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
