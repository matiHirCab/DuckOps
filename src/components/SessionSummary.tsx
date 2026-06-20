import type { SessionSummary as SessionSummaryType } from "@/types/debugSession";

type SessionSummaryProps = {
  summary: SessionSummaryType;
};

const summaryFields: Array<{
  key: keyof SessionSummaryType;
  label: string;
}> = [
  { key: "problem", label: "Problem" },
  { key: "expectedBehavior", label: "Expected behavior" },
  { key: "actualBehavior", label: "Actual behavior" },
  { key: "relevantErrors", label: "Errors/logs" },
  { key: "recentChanges", label: "Recent changes" },
  { key: "alreadyTried", label: "Already tried" },
  { key: "currentHypothesis", label: "Current hypothesis" },
  { key: "nextStep", label: "Next step" },
];

export function SessionSummary({ summary }: SessionSummaryProps) {
  return (
    <section className="border border-[#d8d2c2] bg-[#fffdf4] p-4">
      <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#6b624d]">
        Session summary
      </h2>
      <dl className="mt-4 space-y-3">
        {summaryFields.map((field) => {
          const value = summary[field.key];

          return (
            <div key={field.key} className="border-b border-[#eee6d3] pb-3">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8a6b16]">
                {field.label}
              </dt>
              <dd className="mt-1 text-sm leading-6 text-[#3d392f]">
                {value ? (
                  value
                ) : (
                  <span className="text-[#8b8371]">Not captured yet</span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
