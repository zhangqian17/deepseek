import type { UIMessage } from "ai";

type MessageBubbleProps = {
  role: string;
  parts: UIMessage["parts"];
};

export default function MessageBubble({ role, parts }: MessageBubbleProps) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[75%] space-y-2 ${isUser ? "text-right" : "text-left"}`}
      >
        {parts.map((part, index) => {
          if (part.type === "reasoning") {
            return (
              <pre
                key={index}
                className="whitespace-pre-wrap rounded-2xl bg-[#f8f9fc] p-3 text-xs leading-relaxed text-gray-600"
              >
                {part.text}
              </pre>
            );
          }

          if (part.type === "text") {
            return (
              <p
                key={index}
                className={`rounded-2xl p-3 text-sm ${
                  isUser ? "bg-button-bg" : "bg-[#f5f5f5]"
                }`}
              >
                {part.text}
              </p>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
}
