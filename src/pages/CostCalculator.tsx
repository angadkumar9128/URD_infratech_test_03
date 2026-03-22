import { Calculator, IndianRupee, MapPinned, ShieldCheck } from "lucide-react";
import PageHero from "../components/PageHero";
import CostEstimatorSection from "../components/CostEstimatorSection";

const CostCalculator = () => {
  return (
    <div className="pt-20">
      <PageHero
        eyebrow="Estimate Before You Build"
        title="Construction Cost Calculator"
        subtitle="Get a structured estimate using house type, area, pincode, and scope options designed for Bihar and Northern India planning needs."
        imageUrl="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop"
        actions={[
          { label: "Back to Home", href: "/", variant: "secondary" },
          { label: "Discuss Your Project", href: "/contact" },
        ]}
        metrics={[
          {
            label: "Detailed Breakdown",
            value: "6 Components",
            icon: <Calculator className="w-4 h-4" />,
          },
          {
            label: "Currency",
            value: "INR Format",
            icon: <IndianRupee className="w-4 h-4" />,
          },
          {
            label: "Location Aware",
            value: "Pincode Input",
            icon: <MapPinned className="w-4 h-4" />,
          },
        ]}
      />

      <CostEstimatorSection />

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-amber-200 bg-amber-50/60 p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700 shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
                  Important Note
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  This calculator provides an indicative estimate for planning support.
                  Actual cost may vary based on final drawings, site conditions,
                  material brand choices, and timeline.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CostCalculator;
