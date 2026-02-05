import type { FC } from "react";

interface SkillsSectionProps {
  skills: string[];
}

const defaultSkills = [
  "System Design",
  "LLM APIs",
  "Distributed Systems",
  "Cloud Native",
  "Production Projects",
];

export const SkillsSection: FC<SkillsSectionProps> = ({ skills }) => {
  const displaySkills = skills.length > 0 ? skills : defaultSkills;

  return (
    <section className="space-y-4 rounded-3xl bg-white p-5 shadow-sm shadow-slate-200/70">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">
          Skills you should build next
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          These are the skills that tend to unlock stronger offers and AI-era roles for
          engineers starting where you are today.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {displaySkills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="rounded-2xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-xs text-slate-800">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-600">
          How Scaler helps you acquire these skills
        </p>
        <ul className="mt-2 space-y-1.5 text-sm text-slate-800">
          <li>• System Design Mastery with live, mentor-led breakdowns.</li>
          <li>• AI Capstone Projects that mirror real product problems.</li>
          <li>• Interview-ready Problem Solving with structured practice.</li>
        </ul>
      </div>
    </section>
  );
};

