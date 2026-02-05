import type { FC } from "react";

interface MarketSectionProps {
  roles: string[];
}

export const MarketSection: FC<MarketSectionProps> = ({ roles }) => {
  const displayRoles =
    roles.length > 0
      ? roles
      : [
          "AI Backend Engineer",
          "ML Product Engineer",
          "AI Platform Engineer",
          "Cloud + AI Architect",
        ];

  return (
    <section className="space-y-4 rounded-3xl bg-white p-5 shadow-sm shadow-slate-200/70">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">
          Market Reality for Your Role (Why Now)
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          AI-native roles are compounding faster than traditional tracks. Here are some
          of the paths profiles like yours are pivoting into.
        </p>
      </div>
      <ul className="space-y-2 text-sm text-slate-800">
        {displayRoles.map((role, index) => (
          <li
            key={index}
            className="flex items-start gap-2 rounded-2xl bg-slate-50 px-3 py-2"
          >
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-500" />
            <span>{role}</span>
          </li>
        ))}
      </ul>
      <div className="rounded-2xl bg-gradient-to-r from-indigo-50 to-blue-50 px-4 py-3 text-xs text-slate-800">
        <p className="font-medium">
          Professionals moving into AI-native roles are seeing faster growth and higher
          pay.
        </p>
        <p className="mt-1 text-slate-600">
          Teams that own AI infrastructure, data pipelines and intelligent backends are
          increasingly the engines of product growth.
        </p>
      </div>
    </section>
  );
};

