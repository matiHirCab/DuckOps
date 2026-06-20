import { type DebugStage, debugStages } from "@/types/debugSession";

type StageIndicatorProps = {
  currentStage: DebugStage;
};

const stageLabels: Record<DebugStage, string> = {
  problem_description: "Problem",
  expected_behavior: "Expected",
  actual_behavior: "Actual",
  recent_changes: "Recent changes",
  errors_or_logs: "Errors/logs",
  already_tried: "Already tried",
  hypotheses: "Hypothesis",
  next_experiment: "Experiment",
  final_summary: "Summary",
};

export function StageIndicator({ currentStage }: StageIndicatorProps) {
  const currentIndex = debugStages.indexOf(currentStage);

  return (
    <section className="border border-[#d8d2c2] bg-[#fffdf4] p-4">
      <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#6b624d]">
        Debugging stage
      </h2>
      <ol className="mt-4 space-y-2">
        {debugStages.map((stage, index) => {
          const isCurrent = stage === currentStage;
          const isComplete = index < currentIndex;

          return (
            <li
              key={stage}
              className={[
                "flex items-center gap-3 rounded-md px-2 py-2 text-sm",
                isCurrent
                  ? "bg-[#1d1d1a] font-semibold text-[#fffdf4]"
                  : "text-[#5d5647]",
              ].join(" ")}
            >
              <span
                className={[
                  "h-2.5 w-2.5 shrink-0 rounded-full border",
                  isCurrent
                    ? "border-[#d99b16] bg-[#d99b16]"
                    : isComplete
                      ? "border-[#8a6b16] bg-[#8a6b16]"
                      : "border-[#c9c0ad] bg-transparent",
                ].join(" ")}
                aria-hidden="true"
              />
              <span>{stageLabels[stage]}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
