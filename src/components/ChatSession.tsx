"use client";

import ChatInput from "@/components/ChatInput";
import MessageBubble from "@/components/MessageBubble";
import { MODELS, parseModelId, type ModelId } from "@/lib/models";
import BoltIcon from "@mui/icons-material/Bolt";
import { useChat } from "@ai-sdk/react";
import type { UIMessage } from "ai";
import { useEffect, useState } from "react";

export default function ChatSession({
  chatId,
  title,
  initialModel,
  initialMessages,
}: {
  chatId: string;
  title: string;
  initialModel?: string;
  initialMessages: UIMessage[];
}) {
  const [input, setInput] = useState("");
  const [model, setModel] = useState<ModelId>(() => parseModelId(initialModel));

  const { messages, sendMessage, error } = useChat({
    id: chatId,
    messages: initialMessages,
    onError: (err) => {
      console.error("Chat error:", err);
    },
  });

  useEffect(() => {
    const last = initialMessages.at(-1);
    if (last?.role !== "user") return;

    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (cancelled) return;
      void sendMessage(undefined, {
        body: { model, chat_id: chatId },
      });
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
    // 进入会话时若最后一条是用户消息则补一次回复；切换模型不应重发
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    sendMessage(
      { text: input },
      {
        body: { model, chat_id: chatId },
      },
    );
    setInput("");
  };

  return (
    <div className="flex h-full flex-col">
      <div className="px-6 py-4">
        <p className="text-lg font-bold">{title}</p>
        <p className="text-[12px] text-gray-500 text-[#0f1115]">
          <BoltIcon
            className="inline-block mr-1 text-brand"
            sx={{ fontSize: 18 }}
          />
          {MODELS[model].label}
        </p>
      </div>
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <div className="mx-auto flex max-w-3xl flex-col gap-4">
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              role={message.role}
              parts={message.parts}
            />
          ))}
          {error && (
            <p className="text-sm text-red-500">发送失败：{error.message}</p>
          )}
        </div>
      </div>

      <div className="px-6 py-4">
        <div className="mx-auto max-w-3xl">
          <ChatInput
            value={input}
            onChange={setInput}
            onSubmit={handleSubmit}
            model={model}
            onModelChange={setModel}
          />
        </div>
      </div>
    </div>
  );
}
