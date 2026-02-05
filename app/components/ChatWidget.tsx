"use client";

import { useState } from "react";
import type { LeadFormValues } from "@/types/report";
import { LeadCaptureForm } from "@/app/components/LeadCaptureForm";

interface ChatWidgetProps {
  onGenerate: (values: LeadFormValues) => Promise<void> | void;
  isGenerating: boolean;
  errorMessage?: string | null;
}

const initialLead: LeadFormValues = {
  name: "",
  email: "",
  phone: "",
  currentRole: "",
  yearsOfExperience: "",
  currentSalary: "",
  targetRoles: "",
};

type ChatStep = 1 | 2 | 3 | 4;

export function ChatWidget({
  onGenerate,
  isGenerating,
  errorMessage,
}: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<ChatStep>(1);
  const [values, setValues] = useState<LeadFormValues>({ ...initialLead });
  const [localError, setLocalError] = useState<string | null>(null);

  const combinedError = errorMessage ?? localError;

  const handleFieldChange = (patch: Partial<LeadFormValues>) => {
    setValues((prev) => ({ ...prev, ...patch }));
    if (localError) setLocalError(null);
  };

  const validateBeforeGenerate = (): boolean => {
    if (!values.name.trim()) {
      setLocalError("Please share your name so we can personalise the report.");
      setStep(1);
      return false;
    }
    if (!values.email.trim()) {
      setLocalError("Add a valid email so we can share your report.");
      setStep(2);
      return false;
    }
    if (!values.phone.trim()) {
      setLocalError("A phone / WhatsApp number helps our team follow up quickly.");
      setStep(3);
      return false;
    }
    if (!values.currentRole.trim() || !values.yearsOfExperience.trim()) {
      setLocalError("Tell us your current role and years of experience to tailor the report.");
      setStep(4);
      return false;
    }
    return true;
  };

  const handleGenerateClick = async () => {
    if (!validateBeforeGenerate()) return;
    await onGenerate(values);
  };

  const resetChat = () => {
    setValues({ ...initialLead });
    setStep(1);
    setLocalError(null);
  };

  return (
    <>
      {/* Floating launcher */}
      <button
        type="button"
        onClick={() => {
          setIsOpen(true);
          resetChat();
        }}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-3 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xl shadow-indigo-500/40 transition hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 sm:bottom-6 sm:right-6"
      >
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white text-indigo-600">
          <span className="absolute inline-flex h-9 w-9 animate-ping rounded-full bg-indigo-400/40" />
          <span className="relative text-lg font-bold">≡</span>
        </span>
        <span className="hidden sm:inline">Get your AI Career Report (60 sec)</span>
        <span className="inline sm:hidden">AI Career Report</span>
      </button>

      {/* Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-sm sm:items-center sm:justify-end">
          <div className="h-[92vh] w-full max-w-md rounded-t-3xl bg-white shadow-2xl shadow-slate-900/30 sm:h-[640px] sm:rounded-3xl sm:mr-6">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                  <span className="text-lg font-semibold">AI</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-slate-900">
                    Career Navigator
                  </span>
                  <span className="text-xs text-emerald-500">Online</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
              >
                ×
              </button>
            </div>

            {/* Chat body */}
            <div className="flex h-[calc(100%-56px-76px)] flex-col gap-3 overflow-y-auto bg-slate-50 px-4 py-4">
              {/* Step 1: name */}
              <BotBubble>
                Hi! I’ll map your career in the AI era. Let’s start with a few details.
              </BotBubble>
              <BotBubble>What’s your full name?</BotBubble>
              {(step > 1 || values.name) && (
                <UserBubble>{values.name || "Alex Johnson"}</UserBubble>
              )}
              {step === 1 && (
                <InputBubble
                  label="Full name"
                  value={values.name}
                  placeholder="e.g. Alex Johnson"
                  onChange={(value) => handleFieldChange({ name: value })}
                  onNext={() => setStep(2)}
                />
              )}

              {/* Step 2: email */}
              {step >= 2 && (
                <>
                  <BotBubble>Great. What’s the best email to send your report?</BotBubble>
                  {(step > 2 || values.email) && (
                    <UserBubble>
                      {values.email || "alex.j@techcorp.com"}
                    </UserBubble>
                  )}
                  {step === 2 && (
                    <InputBubble
                      label="Email address"
                      type="email"
                      value={values.email}
                      placeholder="you@company.com"
                      onChange={(value) => handleFieldChange({ email: value })}
                      onNext={() => setStep(3)}
                    />
                  )}
                </>
              )}

              {/* Step 3: phone */}
              {step >= 3 && (
                <>
                  <BotBubble>
                    And a phone / WhatsApp number? A career counselor may reach out with
                    a personalised walkthrough.
                  </BotBubble>
                  {(step > 3 || values.phone) && (
                    <UserBubble>{values.phone || "+91-98XX-XXXXX"}</UserBubble>
                  )}
                  {step === 3 && (
                    <InputBubble
                      label="Phone number"
                      type="tel"
                      value={values.phone}
                      placeholder="+91…"
                      onChange={(value) => handleFieldChange({ phone: value })}
                      onNext={() => setStep(4)}
                    />
                  )}
                </>
              )}

              {/* Step 4: structured details */}
              {step >= 4 && (
                <>
                  <BotBubble>
                    Last step – help me understand your current role, experience and
                    target direction so I can tailor the report.
                  </BotBubble>
                  <LeadCaptureForm values={values} onChange={handleFieldChange} />
                  <div className="mt-3 text-[11px] text-slate-500">
                    You’ll see your AI-powered career report on the main page, and we’ll
                    also email a copy.
                  </div>
                </>
              )}
            </div>

            {/* Footer actions */}
            <div className="flex flex-col gap-2 border-t border-slate-100 bg-white px-4 py-3">
              {combinedError && (
                <div className="rounded-2xl bg-red-50 px-3 py-2 text-xs text-red-600">
                  {combinedError}
                </div>
              )}
              <button
                type="button"
                disabled={isGenerating}
                onClick={handleGenerateClick}
                className="inline-flex h-11 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white shadow-md shadow-indigo-500/40 transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-indigo-400"
              >
                {isGenerating ? "Generating your Career Report…" : "Generate my Career Report"}
              </button>
              <p className="text-center text-[11px] text-slate-400">
                No spam. A Scaler expert may contact you within 24 hours to walk through
                your personalised roadmap.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

interface BubbleProps {
  children: React.ReactNode;
}

function BotBubble({ children }: BubbleProps) {
  return (
    <div className="flex items-start gap-2">
      <div className="mt-1 h-7 w-7 rounded-full bg-indigo-600 text-center text-xs font-semibold leading-7 text-white">
        AI
      </div>
      <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-white px-4 py-3 text-sm text-slate-900 shadow">
        {children}
      </div>
    </div>
  );
}

function UserBubble({ children }: BubbleProps) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-indigo-600 px-4 py-3 text-sm text-white shadow">
        {children}
      </div>
    </div>
  );
}

interface InputBubbleProps {
  label: string;
  value: string;
  placeholder?: string;
  type?: string;
  onChange: (value: string) => void;
  onNext: () => void;
}

function InputBubble({
  label,
  value,
  placeholder,
  type = "text",
  onChange,
  onNext,
}: InputBubbleProps) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-indigo-600 px-4 py-3 text-sm text-white shadow">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-100">
          {label}
        </p>
        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full rounded-xl border border-indigo-300/40 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-indigo-100/70 focus:border-white focus:outline-none focus:ring-1 focus:ring-white"
        />
        <div className="mt-2 flex justify-end">
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white hover:bg-white/20"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

