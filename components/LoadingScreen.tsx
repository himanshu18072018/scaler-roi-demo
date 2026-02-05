import type { FC } from "react";

interface LoadingScreenProps {
  name?: string;
}

export const LoadingScreen: FC<LoadingScreenProps> = ({ name }) => {
  return (
    <div className="mx-auto flex min-h-[320px] w-full max-w-3xl flex-col items-center justify-center gap-4 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-8 text-center shadow-[0_0_0_1px_rgba(15,23,42,0.7)]">
      <div className="flex items-center gap-3 text-slate-100">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-teal-500/20">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-teal-400 border-t-transparent" />
        </span>
        <div className="text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
            Analyzing with Gemini
          </p>
          <p className="mt-1 text-sm text-slate-200">
            {name ? `${name}, I’m mapping your profile to Scaler outcomes…` : "Mapping your profile to Scaler outcomes…"}
          </p>
        </div>
      </div>

      <p className="max-w-lg text-xs text-slate-400">
        I&apos;m crunching typical role transitions, salary uplift ranges and the
        kind of skill moves Scaler learners make from a similar starting point.
        This usually takes just a few seconds.
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-400">
        <Pill>Career snapshot</Pill>
        <Pill>Market demand &amp; trends</Pill>
        <Pill>Skills to upskill</Pill>
        <Pill>Salary uplift &amp; payback</Pill>
        <Pill>Scaler pathways</Pill>
      </div>
    </div>
  );
};

interface PillProps {
  children: React.ReactNode;
}

function Pill({ children }: PillProps) {
  return (
    <span className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1">
      {children}
    </span>
  );
}

