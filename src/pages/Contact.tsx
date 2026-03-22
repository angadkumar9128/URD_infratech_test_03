import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Facebook,
  Globe2,
  Handshake,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Twitter,
  Youtube,
} from "lucide-react";
import { COMPANY } from "../config/company";
import { sendContactEmails } from "../services/emailService";
import { getOwnerWhatsAppUrl, buildFormalOwnerMessage } from "../constants/app";

const Contact = () => {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [mailStatus, setMailStatus] = useState<"idle" | "sent" | "not_configured" | "failed">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    COMPANY.mapQuery || COMPANY.address,
  )}&z=15&output=embed`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setMailStatus("idle");

    try {
      const emailResult = await sendContactEmails(formData);
      setMailStatus(emailResult.configured ? "sent" : "not_configured");
      setSent(true);
    } catch (error) {
      console.error("Contact email service failed:", error);
      setMailStatus("failed");
    }

    setIsSending(false);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 5000);
  };

  const handleInputChange =
    (field: keyof typeof formData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const branches = [
    {
      name: t("common.headOffice"),
      owner: COMPANY.ownerName,
      address: t("footer.addressDetail"),
      phone: COMPANY.phoneDisplay,
      email: COMPANY.email,
    },
    {
      name: "Champaran Sub Branch",
      owner: "Er. Ritesh Kumar Thakur",
      address: "Champaran, Bihar",
      phone: "8969374507",
      email: "riteshsct47@gmail.com",
    },
    {
      name: "Gaya Sub Branch",
      owner: COMPANY.ownerName,
      address: "Delha near Mirzagalim College, Gaya, Bihar",
      phone: "9570788317",
      email: "abhishekraj755@gmail.com",
    },
  ];

  const quickPoints = [
    {
      title: "Fast Response",
      description: "Quick first response for new project consultation requests.",
      icon: <Clock3 className="w-4 h-4" />,
    },
    {
      title: "Transparent Guidance",
      description: "Clear process, cost direction, and implementation support.",
      icon: <ShieldCheck className="w-4 h-4" />,
    },
    {
      title: "Dedicated Support",
      description: "Call, WhatsApp, and email channels for smooth coordination.",
      icon: <Handshake className="w-4 h-4" />,
    },
  ];

  const socialIconMap: Record<string, ReactNode> = {
    instagram: <Instagram className="w-4 h-4" />,
    facebook: <Facebook className="w-4 h-4" />,
    linkedin: <Linkedin className="w-4 h-4" />,
    youtube: <Youtube className="w-4 h-4" />,
    twitter: <Twitter className="w-4 h-4" />,
    website: <Globe2 className="w-4 h-4" />,
  };

  return (
    <div className="pt-20 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_100%)] min-h-screen">
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1920&q=80"
            className="w-full h-full object-cover brightness-[0.32]"
            alt="Contact URD Infratech"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-slate-900/75 to-emerald-900/68" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(16,185,129,0.34),transparent_43%),radial-gradient(circle_at_82%_78%,rgba(251,191,36,0.24),transparent_45%)]" />
          <motion.div
            initial={{ opacity: 0.35, x: -30 }}
            animate={{ opacity: 0.65, x: 20 }}
            transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }}
            className="absolute -top-12 -left-16 w-56 h-56 rounded-full bg-emerald-500/20 blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0.25, y: -12 }}
            animate={{ opacity: 0.45, y: 16 }}
            transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
            className="absolute bottom-6 right-0 w-64 h-64 rounded-full bg-amber-400/20 blur-3xl"
          />
        </div>

        <div className="ui-container relative z-10 py-16 sm:py-20 md:py-24 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-7"
            >
              <span className="ui-eyebrow">
                Let’s Build Together
              </span>
              <h1 className="ui-hero-title">
                {t("hero.contactTitle")}
              </h1>
              <p className="ui-hero-subtitle">
                {t("hero.contactSubtitle")} Share your requirements and get practical guidance for
                design, budget, execution, and next steps.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-7">
                <a
                  href={getOwnerWhatsAppUrl(
                    buildFormalOwnerMessage({
                      name: "",
                      email: "",
                      phone: "",
                      subject: "Consultation Request",
                      message: "I would like to discuss a new project with you.",
                    }),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-primary"
                >
                  {t("common.whatsappChat")}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={`tel:+${COMPANY.phoneRaw}`}
                  className="btn-pill-secondary"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </div>

              <div className="flex flex-wrap gap-2">
                {["Email Support", "WhatsApp Follow-up", "Project Consultation", "Social Support"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] text-slate-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="lg:col-span-5"
            >
              <div className="ui-glass p-5 sm:p-6">
                <p className="text-xs uppercase tracking-[0.14em] text-amber-100 font-semibold mb-4">
                  Contact Snapshot
                </p>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[
                    { label: "Branches", value: "3", icon: <MapPin className="w-4 h-4" /> },
                    { label: "Channels", value: "Call + Social", icon: <Phone className="w-4 h-4" /> },
                    { label: "Support", value: "Email", icon: <Mail className="w-4 h-4" /> },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/15 bg-white/10 px-2 py-2 text-center"
                    >
                      <div className="inline-flex items-center justify-center text-emerald-300 mb-1">
                        {item.icon}
                      </div>
                      <p className="text-sm font-bold text-emerald-200 leading-none">{item.value}</p>
                      <p className="text-[10px] uppercase tracking-[0.1em] text-slate-200/90 mt-1">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5">
                  {quickPoints.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-2 rounded-xl border border-white/10 bg-slate-900/25 px-3 py-2.5 text-sm text-slate-100"
                    >
                      <span className="text-emerald-300 mt-0.5 shrink-0">{item.icon}</span>
                      <div>
                        <p className="font-semibold text-slate-100">{item.title}</p>
                        <p className="text-slate-300 text-xs leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="ui-container py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-5 space-y-5">
            {branches.map((branch, index) => (
              <motion.div
                key={branch.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all"
              >
                <p className="text-xs uppercase tracking-[0.14em] text-emerald-700 font-semibold mb-2">
                  {branch.name}
                </p>
                <h3 className="text-lg font-bold text-slate-900 mb-4">{branch.owner}</h3>
                <div className="space-y-3 text-sm text-slate-600">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{branch.address}</span>
                  </div>
                  <a href={`tel:${branch.phone}`} className="flex items-start gap-2 hover:text-emerald-700 transition-colors">
                    <Phone className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{branch.phone}</span>
                  </a>
                  <a
                    href={`mailto:${branch.email}`}
                    className="flex items-start gap-2 hover:text-emerald-700 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span className="break-all">{branch.email}</span>
                  </a>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm"
            >
              <p className="text-xs uppercase tracking-[0.14em] text-emerald-700 font-semibold mb-2">
                Digital Presence
              </p>
              <h3 className="text-lg font-bold text-slate-900 mb-3">
                Follow URD Infratech on Social Platforms
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Connect with us for project updates, design ideas, and construction guidance.
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {COMPANY.socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span className="text-emerald-700">{socialIconMap[social.id] || <Globe2 className="w-4 h-4" />}</span>
                      <span className="text-xs sm:text-sm font-medium">{social.label}</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 lg:p-8 shadow-sm"
              id="contact-form"
            >
              {sent ? (
                <div className="text-center py-12 sm:py-16">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{t("common.success")}</h2>
                  <p className="text-sm text-slate-600">Your form was submitted and email has been sent.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-[0.12em] mb-2">
                        {t("common.name")}
                      </label>
                      <input
                        value={formData.name}
                        onChange={handleInputChange("name")}
                        type="text"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-[0.12em] mb-2">
                        {t("common.email")}
                      </label>
                      <input
                        value={formData.email}
                        onChange={handleInputChange("email")}
                        type="email"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-[0.12em] mb-2">
                      {t("common.phone")}
                    </label>
                    <input
                      value={formData.phone}
                      onChange={handleInputChange("phone")}
                      type="tel"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-[0.12em] mb-2">
                      {t("common.subject")}
                    </label>
                    <input
                      value={formData.subject}
                      onChange={handleInputChange("subject")}
                      type="text"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-[0.12em] mb-2">
                      {t("common.message")}
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={handleInputChange("message")}
                      className="w-full h-32 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-y"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white hover:bg-emerald-700 transition-colors disabled:opacity-70"
                  >
                    {isSending ? "Sending..." : t("common.send")}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="space-y-1.5">
                    <p className="text-xs text-slate-500">This form sends email directly to admin.</p>
                    {mailStatus === "sent" && (
                      <p className="text-xs text-emerald-600">Email sent successfully to admin inbox.</p>
                    )}
                    {mailStatus === "not_configured" && (
                      <p className="text-xs text-amber-600">
                        Email service keys are not configured yet. WhatsApp redirect still works.
                      </p>
                    )}
                    {mailStatus === "failed" && (
                      <p className="text-xs text-red-600">
                        Email sending failed, but WhatsApp redirect is available for direct contact.
                      </p>
                    )}
                  </div>
                </form>
              )}
            </motion.div>

            <motion.a
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              href={COMPANY.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm hover:shadow-lg transition-all h-[300px] sm:h-[360px]"
              aria-label="Open location in Google Maps"
            >
              <div className="relative h-full rounded-2xl overflow-hidden">
                <iframe
                  title="URD Infratech Location Map"
                  src={mapEmbedUrl}
                  className="w-full h-full border-0 pointer-events-none"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
                  <div className="rounded-xl bg-white/95 px-3.5 py-2 shadow-lg">
                    <p className="text-[10px] uppercase tracking-[0.15em] text-slate-500 font-bold">
                      Location Preview
                    </p>
                    <p className="text-sm font-semibold text-slate-900">Open in Google Maps</p>
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition-transform group-hover:scale-110">
                    <MapPin className="w-5 h-5" />
                  </span>
                </div>
              </div>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-emerald-700 font-semibold mb-1">
                    Legacy Presence
                  </p>
                  <h3 className="text-lg font-bold text-slate-900">
                    Visit Our Previous Website
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Explore our older web presence for additional past references.
                  </p>
                </div>
                <a
                  href={COMPANY.oldWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
                >
                  Open Old Website
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="ui-container">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="mb-6">
              <p className="ui-section-eyebrow">
                Contact Guide
              </p>
              <h2 className="ui-title text-2xl sm:text-3xl md:text-4xl mb-3">
                Best Way To Reach Us Faster
              </h2>
              <p className="text-slate-600 max-w-3xl leading-relaxed">
                Share project type, location, area, and budget intent in your first message for a
                faster and more useful response from our team.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {[
                {
                  title: "Step 1",
                  text: "Share project goal, location, and built-up area details.",
                  icon: <MessageSquare className="w-5 h-5" />,
                },
                {
                  title: "Step 2",
                  text: "Mention budget range and expected timeline for better planning.",
                  icon: <CheckCircle2 className="w-5 h-5" />,
                },
                {
                  title: "Step 3",
                  text: "Get consultation and decide next site/design action with our team.",
                  icon: <Handshake className="w-5 h-5" />,
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="rounded-2xl border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] p-5"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                    {item.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

