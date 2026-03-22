import { useMemo, useState } from "react";
import { Calculator, Loader2, MessageCircle, Send } from "lucide-react";
import { calculateConstructionCost } from "../services/apiClient";
import { getOwnerWhatsAppUrl } from "../constants/app";
import type { ConstructionCostResult, HouseType } from "../types/app";
import CostBreakdownCard from "./CostBreakdownCard";

type FormState = {
  houseType: HouseType;
  area: string;
  pincode: string;
  floors: string;
  interior: boolean;
};

const defaultForm: FormState = {
  houseType: "standard",
  area: "",
  pincode: "",
  floors: "1",
  interior: false,
};

const CostEstimatorSection = () => {
  const [form, setForm] = useState<FormState>(defaultForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ConstructionCostResult | null>(null);

  const canSubmit = useMemo(() => {
    return (
      Number(form.area) > 0 &&
      /^\d{6}$/.test(form.pincode) &&
      Number(form.floors) >= 1
    );
  }, [form.area, form.pincode, form.floors]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;

    setLoading(true);
    setError("");

    try {
      const estimate = await calculateConstructionCost({
        houseType: form.houseType,
        area: Number(form.area),
        pincode: form.pincode,
        floors: Number(form.floors || 1),
        interior: form.interior,
      });
      setResult(estimate);
    } catch (submitError) {
      setError(
        (submitError as Error)?.message ||
          "Unable to calculate right now. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const openWhatsApp = () => {
    window.open(
      getOwnerWhatsAppUrl(
        "Hello URD Infratech, I want a detailed quote based on my cost estimate.",
      ),
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section
      id="cost-calculator"
      className="py-20 bg-[radial-gradient(circle_at_12%_20%,#dbeafe,transparent_36%),radial-gradient(circle_at_88%_86%,#d1fae5,transparent_35%),#f8fafc]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="rounded-3xl border border-slate-200 bg-white/90 backdrop-blur p-6 sm:p-8 shadow-xl shadow-slate-200/70">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-emerald-700">
                  Northern India Ready
                </p>
                <h2 className="text-2xl font-bold text-slate-900">
                  Construction Cost Calculator
                </h2>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">
                  House Type
                </label>
                <select
                  value={form.houseType}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      houseType: e.target.value as HouseType,
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="basic">Basic</option>
                  <option value="standard">Standard</option>
                  <option value="premium">Premium</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Built-up Area (sq ft)
                  </label>
                  <input
                    type="number"
                    min={100}
                    value={form.area}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, area: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="1200"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Pincode
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={form.pincode}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        pincode: e.target.value.replace(/\D/g, "").slice(0, 6),
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="824231"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700">Floors</label>
                  <input
                    type="number"
                    min={1}
                    value={form.floors}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, floors: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="1"
                  />
                </div>
                <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 mt-6 sm:mt-0">
                  <input
                    type="checkbox"
                    checked={form.interior}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, interior: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span className="text-sm text-slate-700">Include interior work</span>
                </label>
              </div>

              {error && <p className="text-sm text-rose-600">{error}</p>}

              <button
                type="submit"
                disabled={!canSubmit || loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-white font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Calculating...
                  </>
                ) : (
                  "Calculate Detailed Estimate"
                )}
              </button>
            </form>

            <div className="grid sm:grid-cols-2 gap-3 mt-4">
              <button
                onClick={openWhatsApp}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-700 text-sm font-semibold hover:bg-emerald-100 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Contact on WhatsApp
              </button>
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700 text-sm font-semibold hover:bg-slate-100 transition-colors"
              >
                <Send className="w-4 h-4" />
                Get Detailed Quote
              </a>
            </div>
          </div>

          <div>
            {result ? (
              <CostBreakdownCard result={result} />
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-white/80 backdrop-blur p-8 shadow-xl shadow-slate-200/60 h-full flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  Detailed Cost Preview
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Fill your details to see a structured estimate with total cost,
                  per-sq-ft rate, component-wise split, and location adjustments.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    "Material vs Labor split",
                    "Pincode based adjustment",
                    "Floor & interior impact",
                    "Easy to read INR format",
                  ].map((feature) => (
                    <div
                      key={feature}
                      className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs text-slate-600"
                    >
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CostEstimatorSection;
