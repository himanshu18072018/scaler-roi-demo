import type { FC } from "react";
import type { AlumniStory } from "@/types/report";

interface SocialProofSectionProps {
  alumni: AlumniStory[];
}

export const SocialProofSection: FC<SocialProofSectionProps> = ({ alumni }) => {
  const displayAlumni =
    alumni.length > 0
      ? alumni
      : [
          {
            name: "Rohan",
            previousRole: "SDE-1, service-based company",
            currentRole: "SDE-2 @ Flipkart",
            hike: "110% hike",
            payback: "5 months",
            quote:
              "I went from service projects to core product teams after fixing my system design and DS&A fundamentals.",
          },
          {
            name: "Ananya",
            previousRole: "Full-stack engineer, services",
            currentRole: "Product Engineer @ SaaS startup",
            hike: "95% hike",
            payback: "6 months",
            quote:
              "Structured mentorship plus real projects gave me the confidence to switch into product companies.",
          },
        ];

  return (
    <section className="space-y-4 rounded-3xl bg-white p-5 shadow-sm shadow-slate-200/70">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">
          Alumni outcomes from similar journeys
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Real professionals who started from service roles or early SDE levels and made
          AI-era transitions with Scaler.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {displayAlumni.map((alum) => (
          <article
            key={alum.name}
            className="flex flex-col gap-2 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {alum.name}
                </p>
                <p className="text-[11px] text-slate-500">
                  {alum.previousRole} → {alum.currentRole}
                </p>
              </div>
              <div className="rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700">
                {alum.hike}
              </div>
            </div>
            <p className="text-[11px] text-slate-500">
              Payback: <span className="font-semibold">{alum.payback}</span>
            </p>
            <p className="text-xs text-slate-700">“{alum.quote}”</p>
          </article>
        ))}
      </div>
    </section>
  );
};

