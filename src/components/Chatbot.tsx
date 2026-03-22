import { useState, useEffect, useRef } from "react";
import { Bot, Sparkles, X, Loader2, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import ReactMarkdown from "react-markdown";
import { COMPANY } from "../config/company";
import { getGeminiResponse } from "../services/geminiService";
import { getOwnerWhatsAppUrl } from "../constants/app";
import { calculateConstructionCost } from "../services/apiClient";
import type { ConstructionCostResult, HouseType } from "../types/app";
import CostBreakdownCard from "./CostBreakdownCard";

type ChatMessage = {
  id: string;
  isBot: boolean;
  text?: string;
  estimate?: ConstructionCostResult;
};

type CalculatorStep =
  | "houseType"
  | "area"
  | "pincode"
  | "floors"
  | "interior"
  | null;

type CalculatorDraft = {
  houseType?: HouseType;
  area?: number;
  pincode?: string;
  floors?: number;
  interior?: boolean;
};

const makeId = () =>
  `${Date.now()}-${Math.random().toString(16).replace("0.", "").slice(0, 8)}`;

const parseHouseType = (input: string): HouseType | undefined => {
  const normalized = input.trim().toLowerCase();
  if (normalized === "basic" || normalized === "1") return "basic";
  if (normalized === "standard" || normalized === "2") return "standard";
  if (normalized === "premium" || normalized === "3") return "premium";
  return undefined;
};

const parseYesNo = (input: string): boolean | undefined => {
  const normalized = input.trim().toLowerCase();
  if (["yes", "y", "ha", "haan", "1"].includes(normalized)) return true;
  if (["no", "n", "0", "skip"].includes(normalized)) return false;
  return undefined;
};

const isCalculatorTrigger = (input: string) => {
  const normalized = input.trim().toLowerCase();
  return (
    normalized.includes("cost") ||
    normalized.includes("estimate") ||
    normalized.includes("calculator") ||
    normalized.includes("construction budget")
  );
};

const isOnlyCancelIntent = (input: string) => {
  const normalized = input.trim().toLowerCase();
  return ["stop", "cancel", "exit", "pause", "stop calculator"].includes(
    normalized,
  );
};

const isLikelyStepInput = (step: CalculatorStep, input: string) => {
  const normalized = input.trim().toLowerCase();
  if (!step) return false;
  if (step === "houseType") {
    return ["1", "2", "3", "basic", "standard", "premium"].includes(normalized);
  }
  if (step === "area") {
    return Number.isFinite(Number(normalized.replace(/,/g, "")));
  }
  if (step === "pincode") {
    return /^\d{6}$/.test(normalized.replace(/\D/g, "").slice(0, 6));
  }
  if (step === "floors") {
    return normalized === "skip" || Number.isFinite(Number(normalized));
  }
  if (step === "interior") {
    return ["yes", "y", "ha", "haan", "1", "no", "n", "0", "skip"].includes(
      normalized,
    );
  }
  return false;
};

const Chatbot = () => {
  const { t } = useTranslation();
  const politeHelpMessage = () =>
    `### We Are Here To Help
- Thank you for your question. Our team can assist you directly.
- Office location: ${COMPANY.address}
- Phone: ${COMPANY.phoneDisplay}
- Email: ${COMPANY.email}

Next step: Use WhatsApp chat or Contact page for quick support.`;

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: makeId(),
      text: t("common.chatbotGreeting"),
      isBot: true,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [calcStep, setCalcStep] = useState<CalculatorStep>(null);
  const [calcDraft, setCalcDraft] = useState<CalculatorDraft>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { id: "cost", label: t("common.chatPromptCostCalculator") },
    { id: "services", label: t("common.chatPromptServices") },
    { id: "ongoing", label: t("common.chatPromptOngoing") },
    { id: "location", label: t("common.chatPromptLocation") },
    { id: "cost1200", label: t("common.chatPrompt1200Cost") },
    { id: "ownerwa", label: t("common.chatPromptOwnerWhatsApp") },
    { id: "projects", label: t("common.chatPromptProjects") },
  ];

  useEffect(() => {
    setMessages([
      { id: makeId(), text: t("common.chatbotGreeting"), isBot: true },
    ]);
    setCalcStep(null);
    setCalcDraft({});
  }, [t]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const pushBotText = (text: string) => {
    setMessages((prev) => [...prev, { id: makeId(), isBot: true, text }]);
  };

  const replyFromGemini = async (userMsg: string) => {
    setLoading(true);
    try {
      const botResponse = await getGeminiResponse(userMsg);
      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          text: botResponse || politeHelpMessage(),
          isBot: true,
        },
      ]);
    } catch (error) {
      console.error("Chatbot reply failed:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          text: politeHelpMessage(),
          isBot: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const startCalculator = () => {
    setCalcDraft({});
    setCalcStep("houseType");
    pushBotText(t("common.chatCalculatorStarted"));
  };

  const handleCalculatorFlow = async (userMsg: string) => {
    if (calcStep === "houseType") {
      const houseType = parseHouseType(userMsg);
      if (!houseType) {
        pushBotText(t("common.chatInvalidHouseType"));
        return;
      }
      setCalcDraft((prev) => ({ ...prev, houseType }));
      setCalcStep("area");
      pushBotText(t("common.chatAskArea"));
      return;
    }

    if (calcStep === "area") {
      const area = Number(userMsg.replace(/,/g, "").trim());
      if (!Number.isFinite(area) || area <= 0) {
        pushBotText(t("common.chatInvalidArea"));
        return;
      }
      setCalcDraft((prev) => ({ ...prev, area }));
      setCalcStep("pincode");
      pushBotText(t("common.chatAskPincode"));
      return;
    }

    if (calcStep === "pincode") {
      const pincode = userMsg.replace(/\D/g, "").slice(0, 6);
      if (!/^\d{6}$/.test(pincode)) {
        pushBotText(t("common.chatInvalidPincode"));
        return;
      }
      setCalcDraft((prev) => ({ ...prev, pincode }));
      setCalcStep("floors");
      pushBotText(t("common.chatAskFloors"));
      return;
    }

    if (calcStep === "floors") {
      if (userMsg.trim().toLowerCase() === "skip") {
        setCalcDraft((prev) => ({ ...prev, floors: 1 }));
        setCalcStep("interior");
        pushBotText(t("common.chatAskInterior"));
        return;
      }
      const floors = Number(userMsg.trim());
      if (!Number.isFinite(floors) || floors < 1) {
        pushBotText(t("common.chatInvalidFloors"));
        return;
      }
      setCalcDraft((prev) => ({ ...prev, floors }));
      setCalcStep("interior");
      pushBotText(t("common.chatAskInterior"));
      return;
    }

    if (calcStep === "interior") {
      const interior = parseYesNo(userMsg);
      if (interior === undefined) {
        pushBotText(t("common.chatInvalidInterior"));
        return;
      }

      const finalDraft = {
        ...calcDraft,
        interior,
      };

      if (!finalDraft.houseType || !finalDraft.area || !finalDraft.pincode) {
        setCalcStep(null);
        setCalcDraft({});
        pushBotText(t("common.chatCalculatorRestart"));
        return;
      }

      setCalcStep(null);
      setCalcDraft({});
      setLoading(true);

      try {
        const result = await calculateConstructionCost({
          houseType: finalDraft.houseType,
          area: finalDraft.area,
          pincode: finalDraft.pincode,
          floors: finalDraft.floors || 1,
          interior: finalDraft.interior,
        });

        setMessages((prev) => [
          ...prev,
          {
            id: makeId(),
            isBot: true,
            text: t("common.chatEstimateReady"),
          },
          {
            id: makeId(),
            isBot: true,
            estimate: result,
          },
          {
            id: makeId(),
            isBot: true,
            text: t("common.chatEstimateDisclaimer"),
          },
        ]);
      } catch (error) {
        console.error("Cost calculation failed:", error);
        pushBotText(
          `${t("common.chatCalculationFailed")}\n\n- Phone: ${COMPANY.phoneDisplay}\n- Email: ${COMPANY.email}`,
        );
      } finally {
        setLoading(false);
      }
      return;
    }
  };

  const sendMessage = async (rawMessage: string) => {
    const userMsg = rawMessage.trim();
    if (!userMsg) return;

    setInput("");
    setMessages((prev) => [
      ...prev,
      { id: makeId(), text: userMsg, isBot: false },
    ]);

    if (isCalculatorTrigger(userMsg) && !calcStep) {
      startCalculator();
      return;
    }

    if (calcStep) {
      if (!isLikelyStepInput(calcStep, userMsg)) {
        setCalcStep(null);
        setCalcDraft({});
        pushBotText(t("common.chatCalculatorPaused"));

        if (isOnlyCancelIntent(userMsg)) {
          return;
        }

        await replyFromGemini(userMsg);
        return;
      }

      await handleCalculatorFlow(userMsg);
      return;
    }

    await replyFromGemini(userMsg);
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
    // Chatbot container with fixed positioning and z-index to overlay on the page
    // code for chatbot position change to bottom right and styling of the chatbot button
    <div className="fixed bottom-8 right-5 sm:bottom-20 sm:right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white w-[min(96vw,440px)] h-[min(86vh,700px)] rounded-3xl shadow-2xl border border-slate-200/80 flex flex-col overflow-hidden mb-4"
          >
            <div className="bg-gradient-to-r from-slate-900 via-emerald-900 to-emerald-700 px-4 py-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/15 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/20">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">
                    {t("common.chatbotTitle")}
                  </p>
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
                  key={msg.id || i}
                  className={`flex items-end gap-2 ${msg.isBot ? "justify-start" : "justify-end"}`}
                >
                  {msg.isBot && (
                    <span className="h-7 w-7 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Bot className="w-3.5 h-3.5" />
                    </span>
                  )}
                  {msg.estimate ? (
                    <div className="max-w-[94%] w-full">
                      <CostBreakdownCard result={msg.estimate} compact />
                    </div>
                  ) : (
                    <div
                      className={`max-w-[88%] break-words [overflow-wrap:anywhere] px-3.5 py-3 rounded-2xl text-sm leading-relaxed ${msg.isBot ? "bg-white text-slate-700 shadow-sm border border-slate-200" : "bg-emerald-600 text-white shadow-md shadow-emerald-700/20"}`}
                    >
                      {msg.isBot ? (
                        <ReactMarkdown
                          components={{
                            h3: ({ ...props }) => (
                              <h3
                                className="text-sm font-bold mt-1 mb-1.5"
                                {...props}
                              />
                            ),
                            p: ({ ...props }) => (
                              <p
                                className="text-sm leading-relaxed mb-2 last:mb-0"
                                {...props}
                              />
                            ),
                            ol: ({ ...props }) => (
                              <ol
                                className="list-decimal pl-4 space-y-1 mb-2"
                                {...props}
                              />
                            ),
                            ul: ({ ...props }) => (
                              <ul
                                className="list-disc pl-4 space-y-1 mb-2"
                                {...props}
                              />
                            ),
                            li: ({ ...props }) => (
                              <li className="text-sm" {...props} />
                            ),
                          }}
                        >
                          {msg.text || ""}
                        </ReactMarkdown>
                      ) : (
                        msg.text
                      )}
                    </div>
                  )}
                </div>
              ))}

              {!loading && (
                <div className="pt-1">
                  <div className="overflow-x-auto no-scrollbar">
                    <div className="flex gap-2 min-w-max">
                      {quickPrompts.map((prompt) => (
                        <button
                          key={prompt.id}
                          onClick={() => sendMessage(prompt.label)}
                          className="shrink-0 whitespace-nowrap text-[11px] px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600 hover:border-emerald-300 hover:text-emerald-700 transition-colors"
                        >
                          {prompt.label}
                        </button>
                      ))}
                    </div>
                  </div>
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
              <div className="mb-3 overflow-x-auto no-scrollbar">
                <div className="flex gap-2 min-w-max">
                  <button
                    onClick={openWhatsApp}
                    className="shrink-0 whitespace-nowrap text-[11px] bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-100 hover:bg-emerald-100 transition-colors"
                  >
                    {t("common.whatsappChat")}
                  </button>
                  <button
                    onClick={startCalculator}
                    className="shrink-0 whitespace-nowrap text-[11px] bg-amber-50 text-amber-700 px-3 py-1.5 rounded-full border border-amber-100 hover:bg-amber-100 transition-colors"
                  >
                    {t("common.chatActionStartCalculator")}
                  </button>
                  <button
                    onClick={() =>
                      window.open(`mailto:${COMPANY.email}`, "_self")
                    }
                    className="shrink-0 whitespace-nowrap text-[11px] bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full border border-blue-100 hover:bg-blue-100 transition-colors"
                  >
                    {t("common.emailUs")}
                  </button>
                </div>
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
        className="group relative bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 text-white p-4 rounded-2xl shadow-xl hover:scale-110 transition-transform active:scale-95"
        aria-label="Toggle chatbot"
      >
        <span className="absolute inset-0 rounded-2xl animate-pulse bg-emerald-400/30 blur-md -z-10" />
        <Bot className="w-6 h-6" />
        <Sparkles className="w-3.5 h-3.5 absolute -top-1 -right-1 text-yellow-200" />
        <span className="absolute -right-1 -bottom-1 h-3.5 w-3.5 rounded-full bg-white/90 border-2 border-emerald-600" />
      </button>
    </div>
  );
};

export default Chatbot;
