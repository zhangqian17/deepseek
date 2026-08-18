"use client";

import { MODELS, nextModel, type ModelId } from "@/lib/models";
import AllInclusive from "@mui/icons-material/AllInclusive";
import ArrowUpward from "@mui/icons-material/ArrowUpward";

type ChatInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  disabled?: boolean;
  placeholder?: string;
  model: ModelId;
  onModelChange: (model: ModelId) => void;
};

export default function ChatInput({
  value,
  onChange,
  onSubmit,
  disabled = false,
  placeholder = "给 DeepSeek 发送消息",
  model,
  onModelChange,
}: ChatInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (disabled || !value.trim()) return;
      onSubmit(e);
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <div className="relative w-full rounded-[24px] border border-gray-200 bg-white shadow-[0_2px_16px_rgba(0,0,0,0.06)] transition-colors focus-within:border-brand">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          placeholder={placeholder}
          className="min-h-[140px] w-full resize-none rounded-[24px] px-4 pb-16 pt-4 text-base outline-none placeholder:text-gray-400 disabled:opacity-50"
          onKeyDown={handleKeyDown}
        />

        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-800 transition-colors hover:bg-gray-50"
            onClick={() => onModelChange(nextModel(model))}
          >
            <AllInclusive sx={{ fontSize: 16 }} />
            深度思考 ({MODELS[model].shortLabel})
          </button>
        </div>

        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <button
            type="submit"
            disabled={disabled || !value.trim()}
            aria-label="发送消息"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowUpward sx={{ fontSize: 18 }} />
          </button>
        </div>
      </div>
    </form>
  );
}
