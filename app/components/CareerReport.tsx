import type { FC } from "react";
import type { CareerReportPayload } from "@/types/report";
import { ReportHeader } from "@/app/components/ReportHeader";
import { MarketSection } from "@/app/components/MarketSection";
import { SkillsSection } from "@/app/components/SkillsSection";
import { ROISection } from "@/app/components/ROISection";
import { SocialProofSection } from "@/app/components/SocialProofSection";
import { CTASection } from "@/app/components/CTASection";

interface CareerReportProps {
  report: CareerReportPayload | null;
}

export const CareerReport: FC<CareerReportProps> = ({ report }) => {
  if (!report) {
    return (
      <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 text-center shadow-sm shadow-slate-200/70">
        <p className="text-sm font-semibold text-slate-900">
          Your AI Career Report will appear here.
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Start the chat in the bottom-right corner, share a few details, and we&apos;ll
          generate a structured career outcomes view for you.
        </p>
      </div>
    );
  }

  const { snapshot, marketRoles, skills, roi, alumni } = report;

  return (
    <div className="space-y-4">
      <ReportHeader
        subtitle="Your AI-powered career clarity is on its way."
      />

      {/* Snapshot card */}
      <section className="space-y-3 rounded-3xl bg-white p-5 shadow-sm shadow-slate-200/70">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Your Career Snapshot
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              A quick view of where you are today before we map the jump.
            </p>
          </div>
        </div>

        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-800">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Current role
            </p>
            <p className="mt-1 font-medium">
              {snapshot.currentRole || "Your current role"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {snapshot.yearsOfExperience || "Years of experience not specified"}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-800">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Current salary
            </p>
            <p className="mt-1 font-medium">
              {snapshot.currentSalary || "We’ll estimate bands from similar profiles"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Target: {snapshot.targetRoles || "You can refine target roles later with a counselor."}
            </p>
          </div>
        </div>
      </section>

      <MarketSection roles={marketRoles} />
      <SkillsSection skills={skills} />
      <ROISection roi={roi} />
      <SocialProofSection alumni={alumni} />
      <CTASection />
    </div>
  );
};

