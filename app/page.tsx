"use client";

import { useState } from "react";
import type { CareerReportPayload, LeadFormValues } from "@/types/report";
import { ChatWidget } from "@/app/components/ChatWidget";
import { CareerReport } from "@/app/components/CareerReport";

export default function Home() {
  const [report, setReport] = useState<CareerReportPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleGenerate = async (values: LeadFormValues) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        let message = "Something went wrong while generating your report.";
        try {
          const data = (await response.json()) as { error?: string };
          if (data?.error) {
            message = data.error;
          }
        } catch {
          // ignore JSON parse errors and fall back to generic message
        }
        throw new Error(message);
      }

      const data = (await response.json()) as CareerReportPayload;

      if (!data || !data.snapshot) {
        throw new Error(
          "We couldn't generate a report this time. Please try again.",
        );
      }

      setReport(data);
    } catch (err) {
      console.error(err);
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] px-4 py-6 text-slate-900">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-medium text-indigo-700">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-semibold text-white">
                SA
              </span>
              <span>Scaler AI • Career Outcomes Navigator</span>
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              See your AI-era career trajectory in 60 seconds.
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-600">
              Unlock a structured, AI-powered view of your next role, skills to build and
              the financial upside of moving into AI-native engineering paths.
            </p>
          </div>
          <div className="rounded-2xl bg-white px-4 py-3 text-xs text-slate-600 shadow-sm shadow-slate-200">
            <p className="font-semibold text-slate-900">How this prototype works</p>
            <ol className="mt-1 list-decimal space-y-0.5 pl-4">
              <li>Chat widget captures your context in under a minute.</li>
              <li>Backend returns a structured, mock AI career report.</li>
              <li>Report renders here in cards, ready for Gemini later.</li>
            </ol>
          </div>
        </header>

        <main className="grid gap-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <section className="order-2 md:order-1">
            <CareerReport report={report} />
          </section>
          <section className="order-1 md:order-2">
            <div className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-200/70">
              <p className="text-sm font-semibold text-slate-900">
                Start your free AI analysis
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Launch the chat in the bottom-right corner. Share who you are, what you
                do today and where you want to go. We&apos;ll map your next jump.
              </p>
              {error && (
                <div className="mt-3 rounded-2xl bg-amber-50 px-3 py-2 text-xs text-amber-700">
                  We&apos;re generating your report — something went wrong. Please try
                  again in a moment.
                </div>
              )}
            </div>
          </section>
        </main>
      </div>

      <ChatWidget
        onGenerate={handleGenerate}
        isGenerating={isSubmitting}
        errorMessage={error}
      />
    </div>
  );
}

