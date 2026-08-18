import { auth } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import ChatSession from "@/components/ChatSession";
import { getChat, getMessagesByChatId } from "@/db";
import { parseChatId, toUIMessages } from "@/lib/chat";

export default async function Page({
  params,
}: PageProps<"/chat/[chat_id]">) {
  const { chat_id } = await params;
  const chatId = parseChatId(chat_id);
  if (chatId == null) notFound();

  const { userId } = await auth();
  if (!userId) notFound();

  const chat = await getChat(chatId, userId);
  if (!chat) notFound();

  const messages = await getMessagesByChatId(chatId, userId);
  if (!messages) notFound();

  return (
    <ChatSession
      chatId={String(chat.id)}
      title={chat.title}
      initialModel={chat.model}
      initialMessages={toUIMessages(messages)}
    />
  );
}
