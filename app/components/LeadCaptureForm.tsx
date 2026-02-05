"use client";

import type { LeadFormValues } from "@/types/report";

interface LeadCaptureFormProps {
  values: LeadFormValues;
  onChange: (patch: Partial<LeadFormValues>) => void;
}

const fieldBase =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none ring-2 ring-transparent placeholder:text-slate-400 focus:border-indigo-500 focus:ring-indigo-100";

export function LeadCaptureForm({ values, onChange }: LeadCaptureFormProps) {
  return (
    <div className="mt-4 space-y-4">
      <div>
        <label className="block text-xs font-semibold tracking-[0.16em] text-slate-500">
          CURRENT ROLE
        </label>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <select
            className={fieldBase}
            value={values.currentRole}
            onChange={(e) => onChange({ currentRole: e.target.value })}
          >
            <option value="">Select your band</option>
            <option value="SDE-1">SDE-1</option>
            <option value="SDE-2">SDE-2</option>
            <option value="Senior Engineer">Senior Engineer</option>
            <option value="Lead / Staff Engineer">Lead / Staff Engineer</option>
            <option value="Other">Other</option>
          </select>
          <input
            className={fieldBase}
            placeholder="Company / domain (e.g. Fintech, SaaS)"
            value={values.targetRoles}
            onChange={(e) => onChange({ targetRoles: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold tracking-[0.16em] text-slate-500">
          YEARS OF EXPERIENCE
        </label>
        <select
          className={`mt-2 ${fieldBase}`}
          value={values.yearsOfExperience}
          onChange={(e) => onChange({ yearsOfExperience: e.target.value })}
        >
          <option value="">Select range</option>
          <option value="0-1 years">0–1 years</option>
          <option value="1-3 years">1–3 years</option>
          <option value="3-5 years">3–5 years</option>
          <option value="5-8 years">5–8 years</option>
          <option value="8+ years">8+ years</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold tracking-[0.16em] text-slate-500">
          CURRENT SALARY (OPTIONAL)
        </label>
        <input
          className={`mt-2 ${fieldBase}`}
          placeholder="e.g. ₹14 LPA"
          value={values.currentSalary}
          onChange={(e) => onChange({ currentSalary: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold tracking-[0.16em] text-slate-500">
          TARGET ROLES / COMPANIES (OPTIONAL)
        </label>
        <textarea
          className={`mt-2 h-20 resize-none ${fieldBase}`}
          placeholder="e.g. AI Backend Engineer at product companies, ML infra teams, high-growth startups…"
          value={values.targetRoles}
          onChange={(e) => onChange({ targetRoles: e.target.value })}
        />
      </div>
    </div>
  );
}

