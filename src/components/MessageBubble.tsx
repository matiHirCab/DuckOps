import type { DebugMessage } from "@/types/debugSession";

type MessageBubbleProps = {
  message: DebugMessage;
};

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <article
      className={[
        "max-w-[88%] rounded-md border px-4 py-3 text-sm leading-6 shadow-sm",
        isUser
          ? "ml-auto border-[#d99b16] bg-[#fff4c7] text-[#1d1d1a]"
          : "mr-auto border-[#d8d2c2] bg-[#fffdf4] text-[#2f2c25]",
      ].join(" ")}
    >
      <div className="mb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7a715f]">
        {isUser ? "You" : "DuckOps"}
      </div>
      <p className="whitespace-pre-wrap break-words">{message.content}</p>
    </article>
  );
}
