import type { FC } from "react";
import type { CareerReportPayload } from "@/types/report";

interface CareerReportViewProps {
  name: string;
  report: CareerReportPayload | null;
  onRestart: () => void;
}

export const CareerReportView: FC<CareerReportViewProps> = ({
  name,
  report,
  onRestart,
}) => {
  if (!report) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center gap-4 rounded-2xl border border-slate-700 bg-slate-950/70 p-8 text-center text-sm text-slate-300">
        <p>Your career report will appear here once generated.</p>
      </div>
    );
  }

  const { snapshot, marketRoles, skills, roi, alumni } = report;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 rounded-2xl border border-emerald-400/40 bg-slate-950/70 p-6 text-sm text-slate-100 shadow-[0_0_0_1px_rgba(16,185,129,0.15)]">
      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Career Outcomes Report
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight">
            {name ? `${name} — where you can realistically be in 12–36 months` : "Personalised career outcomes report"}
          </h2>
          <p className="mt-1 text-xs text-slate-300">
            Built with Gemini on top of Scaler&apos;s outcomes data, market signals and
            typical learner journeys.
          </p>
        </div>
        <div className="mt-2 flex flex-col items-start gap-2 md:items-end">
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 hover:bg-slate-800"
          >
            Start over
          </button>
        </div>
      </div>

      <Section title="Career snapshot">
        <div className="grid gap-2 sm:grid-cols-2 text-sm text-slate-100">
          <p><span className="font-semibold">Current role:</span> {snapshot.currentRole || "—"}</p>
          <p><span className="font-semibold">Experience:</span> {snapshot.yearsOfExperience || "—"}</p>
          <p><span className="font-semibold">Current salary:</span> {snapshot.currentSalary || "—"}</p>
          <p><span className="font-semibold">Target roles:</span> {snapshot.targetRoles || "—"}</p>
        </div>
      </Section>

      <Section title="Market trends in your domain">
        {marketRoles && marketRoles.length > 0 ? (
          <ul className="list-disc space-y-1 pl-5 text-sm text-slate-100">
            {marketRoles.map((role, index) => (
              <li key={index}>{role}</li>
            ))}
          </ul>
        ) : (
          <p className="text-sm leading-relaxed text-slate-100">
            We'll typically highlight demand pockets, role transitions and compensation
            bands for profiles similar to yours.
          </p>
        )}
      </Section>

      <Section title="Skills to prioritise over the next 6–12 months">
        {skills && skills.length > 0 ? (
          <ul className="list-disc space-y-1 pl-5 text-sm text-slate-100">
            {skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-200">
            This is where we would normally call out 3–7 concrete upskilling areas tailored
            to your target roles.
          </p>
        )}
      </Section>

      <Section title="Salary uplift & payback projection">
        <p className="text-sm leading-relaxed text-slate-100">
          <span className="font-semibold">Projected salary:</span> {roi.projectedSalary || "—"}
        </p>
        <p className="text-sm leading-relaxed text-slate-100">
          <span className="font-semibold">Expected hike:</span> {roi.expectedHike || "—"}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-100">
          <span className="font-semibold">Payback timeline:</span> {roi.paybackTimeline || "—"}
        </p>
        {roi.note && (
          <p className="mt-2 text-xs text-slate-400">{roi.note}</p>
        )}
      </Section>

      <Section title="Social proof from similar learners">
        {alumni && alumni.length > 0 ? (
          <ul className="space-y-3">
            {alumni.map((alum, index) => (
              <li key={index} className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                <p className="text-sm font-semibold text-slate-50">{alum.name}</p>
                <p className="text-xs text-slate-400">
                  {alum.previousRole} → {alum.currentRole}
                </p>
                <p className="text-xs text-emerald-400">
                  {alum.hike} · Payback: {alum.payback}
                </p>
                <p className="mt-1 text-xs text-slate-300">"{alum.quote}"</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm leading-relaxed text-slate-100">
            Typically this would summarise real learner outcomes — role switches,
            compensation jumps and marquee company moves for people similar to you.
          </p>
        )}
      </Section>

      <div className="mt-2 flex flex-col gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-50 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Next best step
          </p>
          <p className="mt-1 text-sm">
            Share this report with a Scaler mentor to pressure-test the roadmap and
            numbers for your specific situation.
          </p>
        </div>
        <a
          href="https://www.scaler.com/contact-us/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-sm transition hover:bg-emerald-400"
        >
          Book a call with Scaler
        </a>
      </div>
    </div>
  );
};

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

function Section({ title, children }: SectionProps) {
  return (
    <section className="flex flex-col gap-2 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4">
      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
        {title}
      </h3>
      <div>{children}</div>
    </section>
  );
}

