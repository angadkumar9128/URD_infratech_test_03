import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Phone, Mail, MapPin, MessageSquare, Send } from "lucide-react";
import { COMPANY } from "../config/company";
import PageHero from "../components/PageHero";
import { sendContactEmails } from "../services/emailService";
import {
  getOwnerWhatsAppUrl,
  buildFormalOwnerMessage,
} from "../constants/app";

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

  return (
    <div className="pt-20">
      <PageHero
        eyebrow={t("nav.contact")}
        title={t("hero.contactTitle")}
        subtitle={t("hero.contactSubtitle")}
        imageUrl="https://images.unsplash.com/photo-1523966211575-eb4a01e7dd51?auto=format&fit=crop&w=1920&q=80"
        actions={[
          {
            label: `${t("common.whatsappChat")} (${COMPANY.phoneDisplay})`,
            href: getOwnerWhatsAppUrl(
              buildFormalOwnerMessage({
                name: "",
                email: "",
                phone: "",
                subject: "Consultation Request",
                message: "I would like to discuss a new project with you.",
              }),
            ),
            external: true,
          },
          {
            label: `${t("common.phone")}: ${COMPANY.phoneDisplay}`,
            href: `tel:+${COMPANY.phoneRaw}`,
            variant: "secondary",
            external: true,
          },
        ]}
        metrics={[
          {
            label: "Owner WhatsApp",
            value: COMPANY.phoneDisplay,
            icon: <MessageSquare className="w-4 h-4" />,
          },
          {
            label: "Office Coverage",
            value: "3 Branches",
            icon: <MapPin className="w-4 h-4" />,
          },
          {
            label: "Support Mode",
            value: "Call + WhatsApp",
            icon: <Phone className="w-4 h-4" />,
          },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              {t("hero.contactTitle")}
            </h1>
            <p className="text-gray-600 mb-12">{t("hero.contactSubtitle")}</p>

            <div className="space-y-12">
              {branches.map((branch, i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100"
                >
                  <h3 className="text-emerald-600 font-bold text-sm uppercase tracking-widest mb-4">
                    {branch.name}
                  </h3>
                  <p className="font-bold text-gray-900 mb-4">{branch.owner}</p>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
                      <p className="text-gray-500 text-sm">{branch.address}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
                      <p className="text-gray-500 text-sm">{branch.phone}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                      <p className="text-gray-500 text-sm">{branch.email}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div
              id="contact-form"
              className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100"
            >
              {sent ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="w-10 h-10" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {t("common.success")}
                  </h2>
                  <p className="text-sm text-gray-500">
                    Your form was submitted and email has been sent.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                        {t("common.name")}
                      </label>
                      <input
                        value={formData.name}
                        onChange={handleInputChange("name")}
                        type="text"
                        className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                        {t("common.email")}
                      </label>
                      <input
                        value={formData.email}
                        onChange={handleInputChange("email")}
                        type="email"
                        className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      {t("common.phone")}
                    </label>
                    <input
                      value={formData.phone}
                      onChange={handleInputChange("phone")}
                      type="tel"
                      className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      {t("common.subject")}
                    </label>
                    <input
                      value={formData.subject}
                      onChange={handleInputChange("subject")}
                      type="text"
                      className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      {t("common.message")}
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={handleInputChange("message")}
                      className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm h-32 focus:ring-2 focus:ring-emerald-500"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all transform hover:scale-[1.02] active:scale-95"
                  >
                    {isSending ? "Sending..." : t("common.send")}
                  </button>
                  <p className="text-xs text-gray-500">This form sends email directly to admin.</p>
                  {mailStatus === "sent" && (
                    <p className="text-xs text-emerald-600">
                      Email sent successfully to admin inbox.
                    </p>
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
                </form>
              )}
            </div>

            {/* Map Section (No API key required) */}
            <a
              href={COMPANY.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white p-4 rounded-3xl shadow-xl border border-gray-100 h-[400px] overflow-hidden"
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
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <div className="rounded-xl bg-white/95 px-4 py-2 shadow-lg">
                    <p className="text-[10px] uppercase tracking-[0.15em] text-gray-500 font-bold">
                      Location Preview
                    </p>
                    <p className="text-sm font-semibold text-gray-900">
                      Open in Google Maps
                    </p>
                  </div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition-transform group-hover:scale-110">
                    <MapPin className="w-5 h-5" />
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default Contact;
