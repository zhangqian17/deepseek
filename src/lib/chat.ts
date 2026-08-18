import type { MessageModel } from "@/db/schema";
import type { UIMessage } from "ai";

export function parseChatId(value: unknown): number | null {
  const id = typeof value === "number" ? value : Number(value);
  if (!Number.isInteger(id) || id <= 0) return null;
  return id;
}

export function generateChatTitle(content: string, maxLength = 20) {
  const text = content.trim().replace(/\s+/g, " ");
  if (!text) return "新会话";
  return text.length <= maxLength ? text : `${text.slice(0, maxLength)}...`;
}

export function getMessageText(message: UIMessage) {
  if (!Array.isArray(message.parts)) return "";
  return message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("");
}

export function toUIMessages(rows: MessageModel[]): UIMessage[] {
  return rows.map((message) => ({
    id: String(message.id),
    role: message.role as UIMessage["role"],
    parts: [{ type: "text" as const, text: message.content }],
  }));
}
