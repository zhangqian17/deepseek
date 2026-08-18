import { auth } from "@clerk/nextjs/server";
import { getChats } from "@/db";

export async function POST() {
  const { userId } = await auth();
  if (!userId) {
    return Response.json({ error: "Unauthorized", chats: null }, { status: 401 });
  }

  const chats = await getChats(userId);
  return Response.json(chats);
}
