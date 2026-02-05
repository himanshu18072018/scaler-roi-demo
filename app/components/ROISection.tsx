import type { FC } from "react";
import type { RoiSummary } from "@/types/report";

interface ROISectionProps {
  roi: RoiSummary;
}

export const ROISection: FC<ROISectionProps> = ({ roi }) => {
  const {
    projectedSalary = "₹18–22 LPA",
    expectedHike = "100–120% hike expected",
    paybackTimeline = "4–6 months to recoup investment",
    note = "Based on outcomes of professionals with similar profiles who completed Scaler.",
  } = roi;

  return (
    <section className="space-y-4 rounded-3xl bg-white p-5 shadow-sm shadow-slate-200/70">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">
          Financial payoff (indicative ROI)
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Not a promise, but a realistic band based on learners who started from a
          similar place and made the transition.
        </p>
      </div>

      <div className="grid gap-3 rounded-2xl bg-slate-900 px-4 py-4 text-sm text-slate-50 sm:grid-cols-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300">
            Projected Salary
          </p>
          <p className="mt-1 text-lg font-semibold">{projectedSalary}</p>
        </div>
        <div className="border-t border-slate-700 pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300">
            Expected hike
          </p>
          <p className="mt-1 text-sm">{expectedHike}</p>
        </div>
        <div className="border-t border-slate-700 pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300">
            Payback timeline
          </p>
          <p className="mt-1 text-sm">{paybackTimeline}</p>
        </div>
      </div>

      {/* Simple chart placeholder */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          Indicative salary progression
        </p>
        <div className="mt-3 flex items-end gap-3">
          <div className="flex flex-1 flex-col items-center">
            <div className="flex h-16 w-full items-end justify-center rounded-xl bg-slate-200">
              <div className="h-8 w-6 rounded-t-lg bg-slate-400" />
            </div>
            <p className="mt-1 text-[11px] text-slate-500">Today</p>
          </div>
          <div className="flex flex-1 flex-col items-center">
            <div className="flex h-16 w-full items-end justify-center rounded-xl bg-slate-200">
              <div className="h-12 w-6 rounded-t-lg bg-indigo-500" />
            </div>
            <p className="mt-1 text-[11px] text-slate-500">12–18m</p>
          </div>
          <div className="flex flex-1 flex-col items-center">
            <div className="flex h-16 w-full items-end justify-center rounded-xl bg-slate-200">
              <div className="h-16 w-6 rounded-t-lg bg-indigo-600" />
            </div>
            <p className="mt-1 text-[11px] text-slate-500">24–36m</p>
          </div>
        </div>
        <p className="mt-2 text-xs text-slate-600">{note}</p>
      </div>
    </section>
  );
};

