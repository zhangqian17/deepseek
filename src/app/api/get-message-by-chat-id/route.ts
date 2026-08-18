import { getMessagesByChatId } from "@/db";
import { parseChatId } from "@/lib/chat";
import { auth } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  const { chatId: rawChatId } = await req.json();
  const { userId } = await auth();
  const chatId = parseChatId(rawChatId);

  if (!userId) {
    return Response.json(
      { error: "Unauthorized", messages: null },
      { status: 401 },
    );
  }

  if (!chatId) {
    return Response.json(
      { error: "Invalid chat id", messages: null },
      { status: 400 },
    );
  }

  const messages = await getMessagesByChatId(chatId, userId);
  if (!messages) {
    return Response.json(
      { error: "Chat not found", messages: null },
      { status: 404 },
    );
  }

  return Response.json(messages);
}
