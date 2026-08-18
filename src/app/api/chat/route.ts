import { createMessage, getChat, getMessagesByChatId } from "@/db";
import { getMessageText, parseChatId } from "@/lib/chat";
import { isModelId, DEFAULT_MODEL } from "@/lib/models";
import { createDeepSeek } from "@ai-sdk/deepseek";
import { auth } from "@clerk/nextjs/server";
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";

const deepseek = createDeepSeek({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: process.env.BASE_URL,
});

export async function POST(req: Request) {
  const { messages, model: rawModel, chat_id } = await req.json();
  const { userId } = await auth();
  const chatId = parseChatId(chat_id);
  const model = rawModel == null || rawModel === "" ? DEFAULT_MODEL : rawModel;

  if (!userId) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!chatId) {
    return Response.json({ error: "Invalid chat id" }, { status: 400 });
  }

  if (!isModelId(model)) {
    return Response.json({ error: "Invalid model" }, { status: 400 });
  }

  const chat = await getChat(chatId, userId);
  if (!chat) {
    return Response.json({ error: "Chat not found" }, { status: 404 });
  }

  const lastMessage = messages[messages.length - 1] as UIMessage | undefined;
  if (lastMessage?.role === "user") {
    const text = getMessageText(lastMessage);
    const savedMessages = await getMessagesByChatId(chatId, userId);
    const lastSaved = savedMessages?.at(-1);
    if (text && lastSaved?.content !== text) {
      await createMessage(chatId, text, "user");
    }
  }

  const result = streamText({
    model: deepseek(model),
    system: "You are a helpful assistant.",
    messages: await convertToModelMessages(messages),
    onFinish: async ({ text }) => {
      const content = text.trim();
      if (!content) return;
      try {
        await createMessage(chatId, content, "assistant");
      } catch (error) {
        console.error("Failed to save assistant message", error);
      }
    },
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
