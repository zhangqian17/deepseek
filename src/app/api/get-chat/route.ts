import { getChat } from "@/db";
import { parseChatId } from "@/lib/chat";
import { auth } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  const { chatId: rawChatId } = await req.json();
  const { userId } = await auth();
  const chatId = parseChatId(rawChatId);

  if (!userId) {
    return Response.json({ error: "Unauthorized", chat: null }, { status: 401 });
  }

  if (!chatId) {
    return Response.json(
      { error: "Invalid chat id", chat: null },
      { status: 400 },
    );
  }

  const chat = await getChat(chatId, userId);
  if (!chat) {
    return Response.json({ error: "Chat not found", chat: null }, { status: 404 });
  }

  return Response.json(chat);
}
