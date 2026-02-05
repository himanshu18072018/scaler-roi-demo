import type { FC } from "react";

export const CTASection: FC = () => {
  return (
    <section className="space-y-4 rounded-3xl bg-white p-5 shadow-sm shadow-slate-200/70">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">
          Take the next step with Scaler
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          No commitment. Just clarity on your career and whether Scaler is the right fit
          for you.
        </p>
      </div>

      <div className="space-y-2">
        <a
          href="https://www.scaler.com/contact-us/"
          target="_blank"
          rel="noreferrer"
          className="flex h-11 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white shadow-md shadow-indigo-500/40 transition hover:bg-indigo-500"
        >
          Book a free career consultation
        </a>
        <a
          href="https://www.scaler.com/events/"
          target="_blank"
          rel="noreferrer"
          className="flex h-11 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-900 transition hover:border-indigo-200 hover:bg-indigo-50"
        >
          Join a free Scaler masterclass
        </a>
      </div>

      <p className="text-center text-[11px] text-slate-500">
        No commitment. Just clarity on your career.
      </p>
    </section>
  );
};

