import type { ConstructionCostResult } from "../types/app";

const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const formatHouseType = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

const COMPONENT_META = [
  { key: "cement", label: "Cement", barClass: "bg-blue-500" },
  { key: "steel", label: "Steel", barClass: "bg-rose-500" },
  { key: "sand", label: "Sand & Aggregates", barClass: "bg-amber-500" },
  { key: "bricks", label: "Bricks / Blocks", barClass: "bg-orange-500" },
  { key: "finishing", label: "Finishing", barClass: "bg-emerald-500" },
  { key: "labor", label: "Labor", barClass: "bg-violet-500" },
] as const;

type Props = {
  result: ConstructionCostResult;
  compact?: boolean;
  title?: string;
};

const CostBreakdownCard = ({ result, compact = false, title }: Props) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70 overflow-hidden">
      <div className="bg-gradient-to-r from-slate-900 via-emerald-900 to-emerald-700 text-white p-5 sm:p-6">
        <p className="text-xs uppercase tracking-[0.18em] text-emerald-200">
          Construction Cost Estimate
        </p>
        <h3 className="text-xl sm:text-2xl font-bold mt-1">
          {title || "Estimated Budget"}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
          <div className="bg-white/10 rounded-xl p-3">
            <p className="text-xs text-emerald-100">Total Cost</p>
            <p className="text-xl font-bold">{formatINR(result.totalCost)}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3">
            <p className="text-xs text-emerald-100">Cost / Sq Ft</p>
            <p className="text-xl font-bold">{formatINR(result.costPerSqFt)}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3">
            <p className="text-xs text-emerald-100">Area</p>
            <p className="text-xl font-bold">
              {new Intl.NumberFormat("en-IN").format(result.area)} sq ft
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-3">
            <p className="text-slate-500 text-xs">Package</p>
            <p className="font-semibold text-slate-800">
              {formatHouseType(result.houseType)}
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-3">
            <p className="text-slate-500 text-xs">Pincode</p>
            <p className="font-semibold text-slate-800">{result.pincode}</p>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-3">
            <p className="text-slate-500 text-xs">Floors</p>
            <p className="font-semibold text-slate-800">{result.floors}</p>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-100 p-3">
            <p className="text-slate-500 text-xs">Interior</p>
            <p className="font-semibold text-slate-800">
              {result.interior ? "Included" : "Excluded"}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-500 mb-3">
            Cost Breakdown
          </p>
          <div className="space-y-3">
            {COMPONENT_META.map((component) => {
              const value = result.breakdown[component.key];
              const percent = result.breakdownPercentages[component.key];
              return (
                <div key={component.key}>
                  <div className="flex items-center justify-between text-xs sm:text-sm mb-1">
                    <span className="font-medium text-slate-700">{component.label}</span>
                    <span className="text-slate-600">
                      {percent.toFixed(1)}% | {formatINR(value)}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${component.barClass}`}
                      style={{ width: `${Math.max(6, Math.min(100, percent))}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {!compact && (
          <div className="rounded-2xl border border-slate-100 overflow-hidden">
            <table className="w-full text-xs sm:text-sm">
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="text-left px-4 py-2">Component</th>
                  <th className="text-left px-4 py-2">Percentage</th>
                  <th className="text-left px-4 py-2">Cost</th>
                </tr>
              </thead>
              <tbody>
                {COMPONENT_META.map((component) => (
                  <tr key={`row-${component.key}`} className="border-t border-slate-100">
                    <td className="px-4 py-2 text-slate-700">{component.label}</td>
                    <td className="px-4 py-2 text-slate-600">
                      {result.breakdownPercentages[component.key].toFixed(1)}%
                    </td>
                    <td className="px-4 py-2 font-medium text-slate-800">
                      {formatINR(result.breakdown[component.key])}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="rounded-xl border border-amber-200 bg-amber-50 text-amber-900 p-3 text-xs sm:text-sm">
          This is an estimated cost. Actual cost may vary based on site
          conditions, design complexity, and material market prices.
        </div>
      </div>
    </div>
  );
};

export default CostBreakdownCard;
