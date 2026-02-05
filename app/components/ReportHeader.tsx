import type { FC } from "react";

interface ReportHeaderProps {
  title?: string;
  subtitle?: string;
}

export const ReportHeader: FC<ReportHeaderProps> = ({
  title = "Analysis Complete",
  subtitle = "Your career clarity is on its way.",
}) => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-indigo-700 px-6 py-6 text-white shadow-xl shadow-indigo-500/30">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-indigo-500 blur-3xl" />
        <div className="absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-blue-400 blur-3xl" />
      </div>
      <div className="relative flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-lg shadow-indigo-500/40">
          <span className="text-2xl">✓</span>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-100">
            Analysis Complete
          </p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight sm:text-xl">
            {subtitle}
          </h2>
          <p className="mt-1 text-[11px] text-indigo-100/90">
            Our AI has mapped your trajectory. A senior career counselor will review this
            report and can walk you through a personalised roadmap.
          </p>
        </div>
      </div>
    </section>
  );
};

