"use client";

import { useState } from "react";
import type { LeadFormValues } from "@/types/report";

interface LeadCaptureChatProps {
  onSubmit: (values: LeadFormValues) => Promise<void> | void;
  isSubmitting: boolean;
  error?: string | null;
}

export function LeadCaptureChat({
  onSubmit,
  isSubmitting,
  error,
}: LeadCaptureChatProps) {
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLocalError(null);

    const formData = new FormData(event.currentTarget);

    const values: LeadFormValues = {
      name: (formData.get("name") as string | null)?.trim() ?? "",
      email: (formData.get("email") as string | null)?.trim() ?? "",
      phone: (formData.get("phone") as string | null)?.trim() ?? "",
      currentRole:
        (formData.get("currentRole") as string | null)?.trim() ?? "",
      yearsOfExperience:
        (formData.get("yearsOfExperience") as string | null)?.trim() ?? "",
      currentSalary:
        (formData.get("currentSalary") as string | null)?.trim() ?? "",
      targetRoles:
        (formData.get("targetRoles") as string | null)?.trim() ?? "",
    };

    const requiredFields: (keyof LeadFormValues)[] = [
      "name",
      "email",
      "currentRole",
      "yearsOfExperience",
      "targetRoles",
    ];

    const missing = requiredFields.filter(
      (field) => !values[field] || values[field].length === 0,
    );

    if (missing.length > 0) {
      setLocalError("Please fill in all required fields before continuing.");
      return;
    }

    await onSubmit(values);
  };

  const combinedError = error ?? localError;

  return (
    <div className="mx-auto flex min-h-[480px] w-full max-w-3xl flex-col rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur">
      <div className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
        Chat-style intake
      </div>

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto pb-2">
        <div className="flex gap-3">
          <div className="mt-1 h-8 w-8 shrink-0 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 text-center text-sm font-semibold leading-8 text-white">
            AI
          </div>
          <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-slate-900 px-4 py-3 text-sm text-slate-50 shadow-sm">
            <p className="font-medium">Hey, I&apos;m Scaler&apos;s AI copilot.</p>
            <p className="mt-1 text-slate-200">
              In under 60 seconds I&apos;ll turn a few details about you into a
              personalised, Gemini-powered career outcomes report.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="mt-1 h-8 w-8 shrink-0 rounded-full bg-slate-200 text-center text-sm font-semibold leading-8 text-slate-800">
            You
          </div>
          <form
            className="flex w-full flex-col gap-4 rounded-2xl rounded-tr-sm bg-slate-50 px-4 py-3 text-sm shadow-sm"
            onSubmit={handleSubmit}
          >
            <FieldGroup
              label="Let’s start with your basic details."
              description="We’ll use this to personalise your report and follow up with you."
            >
              <div className="grid gap-3 md:grid-cols-2">
                <TextField
                  name="name"
                  label="Full name"
                  placeholder="e.g. Priya Sharma"
                  autoComplete="name"
                  required
                />
                <TextField
                  name="email"
                  label="Work email"
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  required
                />
              </div>
              <TextField
                name="phone"
                label="Phone / WhatsApp (optional)"
                type="tel"
                placeholder="+91..."
                autoComplete="tel"
              />
            </FieldGroup>

            <FieldGroup
              label="Tell me about your current role."
              description="I’ll connect your experience with the market and the kinds of outcomes we typically see."
            >
              <TextField
                name="currentRole"
                label="Current role & domain"
                placeholder="e.g. SDE-1, backend, fintech"
                required
              />
              <TextField
                name="yearsOfExperience"
                label="Years of experience"
                placeholder="e.g. 2.5"
                required
              />
              <TextField
                name="currentSalary"
                label="Current total annual compensation (optional)"
                placeholder="e.g. 12 LPA"
              />
            </FieldGroup>

            <FieldGroup
              label="What does &quot;next level&quot; look like for you?"
              description="Share a few target roles or companies so I can anchor projections accordingly."
            >
              <TextAreaField
                name="targetRoles"
                label="Target roles / companies"
                placeholder="e.g. SDE-2 at product companies, backend roles with ownership of services, high-growth startups, etc."
                rows={3}
                required
              />
            </FieldGroup>

            {combinedError && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {combinedError}
              </div>
            )}

            <div className="mt-1 flex flex-col gap-2 border-t border-slate-200 pt-3 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
              <p>We&apos;ll email you a copy of this report and may follow up.</p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center rounded-full bg-teal-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-600 disabled:cursor-not-allowed disabled:bg-teal-400"
              >
                {isSubmitting ? "Generating report..." : "Generate my career report"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

interface FieldGroupProps {
  label: string;
  description?: string;
  children: React.ReactNode;
}

function FieldGroup({ label, description, children }: FieldGroupProps) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white/70 p-3">
      <div className="border-l-2 border-teal-500 pl-3">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
          {label}
        </p>
        {description ? (
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        ) : null}
      </div>
      <div className="mt-1 flex flex-col gap-3">{children}</div>
    </div>
  );
}

interface TextFieldProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
}

function TextField({ label, name, ...props }: TextFieldProps) {
  return (
    <label className="flex flex-col gap-1 text-xs font-medium text-slate-700">
      <span>{label}</span>
      <input
        name={name}
        className="h-9 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-inner outline-none ring-0 ring-teal-500/20 placeholder:text-slate-400 focus:border-teal-500 focus:ring-2"
        {...props}
      />
    </label>
  );
}

interface TextAreaFieldProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  name: string;
}

function TextAreaField({ label, name, ...props }: TextAreaFieldProps) {
  return (
    <label className="flex flex-col gap-1 text-xs font-medium text-slate-700">
      <span>{label}</span>
      <textarea
        name={name}
        className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-inner outline-none ring-0 ring-teal-500/20 placeholder:text-slate-400 focus:border-teal-500 focus:ring-2"
        {...props}
      />
    </label>
  );
}

