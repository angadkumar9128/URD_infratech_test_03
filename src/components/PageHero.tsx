import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { PageHeroProps } from "../types/app";

const PageHero = ({
  eyebrow,
  title,
  subtitle,
  imageUrl,
  actions,
  metrics,
}: PageHeroProps) => (
  <section className="relative min-h-[68vh] flex items-end overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img
        src={imageUrl}
        className="w-full h-full object-cover scale-105"
        alt={title}
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-slate-900/65 to-emerald-900/70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(16,185,129,0.38),transparent_42%),radial-gradient(circle_at_82%_78%,rgba(15,23,42,0.5),transparent_45%)]" />
    </div>

    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl"
      >
        <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-100">
          {eyebrow}
        </span>
        <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
          {title}
        </h1>
        <p className="mt-5 text-base sm:text-lg lg:text-xl text-slate-200/90 max-w-2xl leading-relaxed">
          {subtitle}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          {actions.map((action) => {
            const baseClasses =
              "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-bold transition-all";
            const variantClasses =
              action.variant === "secondary"
                ? "bg-white/10 border border-white/25 text-white hover:bg-white/20"
                : "bg-emerald-500 text-white hover:bg-emerald-400 shadow-lg shadow-emerald-800/30";

            if (action.external) {
              return (
                <a
                  key={action.label}
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${baseClasses} ${variantClasses}`}
                >
                  {action.label}
                </a>
              );
            }

            return (
              <Link
                key={action.label}
                to={action.href}
                className={`${baseClasses} ${variantClasses}`}
              >
                {action.label}
              </Link>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.7 }}
        className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md px-4 py-4"
          >
            <div className="flex items-center gap-3 text-emerald-200">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                {metric.icon}
              </span>
              <p className="text-xl font-semibold text-white">{metric.value}</p>
            </div>
            <p className="mt-2 text-xs uppercase tracking-[0.1em] text-slate-200/80">
              {metric.label}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

// --- Components ---

export default PageHero;
