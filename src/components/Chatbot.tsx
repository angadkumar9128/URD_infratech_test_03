import { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Loader2, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { COMPANY } from "../config/company";
import { getGeminiResponse } from "../services/geminiService";
import { getOwnerWhatsAppUrl } from "../constants/app";

const Chatbot = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; isBot: boolean }[]>([
    {
      text: t("common.chatbotGreeting"),
      isBot: true,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    t("common.chatPromptServices"),
    t("common.chatPromptEstimate"),
    t("common.chatPromptProjects"),
    t("common.chatPromptLocation"),
  ];

  useEffect(() => {
    setMessages([{ text: t("common.chatbotGreeting"), isBot: true }]);
  }, [t]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (rawMessage: string) => {
    const userMsg = rawMessage.trim();
    if (!userMsg) return;

    setInput("");
    setMessages((prev) => [...prev, { text: userMsg, isBot: false }]);
    setLoading(true);

    const botResponse = await getGeminiResponse(userMsg);
    setMessages((prev) => [
      ...prev,
      {
        text: botResponse || "I'm sorry, I couldn't process that.",
        isBot: true,
      },
    ]);
    setLoading(false);
  };

  const handleSend = async () => {
    await sendMessage(input);
  };

  const openWhatsApp = () => {
    window.open(
      getOwnerWhatsAppUrl(t("common.whatsappMessage")),
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white w-[min(92vw,420px)] h-[min(78vh,620px)] rounded-3xl shadow-2xl border border-slate-200/80 flex flex-col overflow-hidden mb-4"
          >
            <div className="bg-gradient-to-r from-slate-900 via-emerald-900 to-emerald-700 px-4 py-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/15 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/20">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">{t("common.chatbotTitle")}</p>
                  <p className="text-[11px] text-emerald-100 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 inline-block" />
                    {t("common.chatbotOnline")}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-white/15 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 p-4 overflow-y-auto space-y-4 bg-[linear-gradient(180deg,#f8fafc_0%,#f1f5f9_100%)]"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex items-end gap-2 ${msg.isBot ? "justify-start" : "justify-end"}`}
                >
                  {msg.isBot && (
                    <span className="h-7 w-7 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-3.5 h-3.5" />
                    </span>
                  )}
                  <div
                    className={`max-w-[84%] px-3.5 py-3 rounded-2xl text-sm leading-relaxed ${msg.isBot ? "bg-white text-slate-700 shadow-sm border border-slate-200" : "bg-emerald-600 text-white shadow-md shadow-emerald-700/20"}`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {!loading && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => sendMessage(prompt)}
                      className="text-[11px] px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600 hover:border-emerald-300 hover:text-emerald-700 transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200">
                    <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-white border-t border-slate-100">
              <div className="flex flex-wrap gap-2 mb-3">
                <button
                  onClick={openWhatsApp}
                  className="text-[11px] bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-100 flex items-center space-x-1 hover:bg-emerald-100 transition-colors"
                >
                  <span>{t("common.whatsappChat")}</span>
                </button>
                <button
                  onClick={() => window.open(`mailto:${COMPANY.email}`, "_self")}
                  className="text-[11px] bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full border border-blue-100 flex items-center space-x-1 hover:bg-blue-100 transition-colors"
                >
                  <span>{t("common.emailUs")}</span>
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder={t("common.askSomething")}
                  className="flex-1 bg-slate-100 border-none rounded-full px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  onClick={handleSend}
                  className="bg-emerald-600 text-white p-2.5 rounded-full hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-700/25"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative bg-gradient-to-r from-emerald-600 to-emerald-500 text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform active:scale-95"
        aria-label="Toggle chatbot"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full bg-white/90 border-2 border-emerald-600" />
      </button>
    </div>
  );
};

export default Chatbot;
