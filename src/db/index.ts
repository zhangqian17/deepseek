import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { chatsTable, messagesTable } from "./schema";
import { eq, and, desc } from "drizzle-orm";
import type { MessageRole } from "./schema";

const client = postgres(process.env.DATABASE_URL as string, { prepare: false });
const db = drizzle({ client });

export const createChatWithFirstMessage = async (
  title: string,
  userId: string,
  model: string,
  content: string,
) => {
  return db.transaction(async (tx) => {
    const [newChat] = await tx
      .insert(chatsTable)
      .values({ title, userId, model })
      .returning();

    await tx.insert(messagesTable).values({
      chatId: newChat.id,
      role: "user",
      content,
    });

    return newChat;
  });
};

export const getChat = async (chatId: number, userId: string) => {
  const chats = await db
    .select()
    .from(chatsTable)
    .where(and(eq(chatsTable.id, chatId), eq(chatsTable.userId, userId)));
  return chats[0] ?? null;
};

export const getChats = async (userId: string) => {
  return db
    .select()
    .from(chatsTable)
    .where(eq(chatsTable.userId, userId))
    .orderBy(desc(chatsTable.id));
};

export const createMessage = async (
  chatId: number,
  content: string,
  role: MessageRole,
) => {
  const [newMessage] = await db
    .insert(messagesTable)
    .values({ chatId, role, content })
    .returning();
  return newMessage;
};

export const getMessagesByChatId = async (chatId: number, userId: string) => {
  const chat = await getChat(chatId, userId);
  if (!chat) return null;

  return db
    .select()
    .from(messagesTable)
    .where(eq(messagesTable.chatId, chatId))
    .orderBy(messagesTable.id);
};
