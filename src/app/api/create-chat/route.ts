import { createChatWithFirstMessage } from "@/db";
import { generateChatTitle } from "@/lib/chat";
import { isModelId, DEFAULT_MODEL } from "@/lib/models";
import { auth } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  const { content, title: rawTitle, model: rawModel } = await req.json();
  const { userId } = await auth();
  const messageContent = String(content ?? rawTitle ?? "").trim();
  const model = rawModel == null || rawModel === "" ? DEFAULT_MODEL : rawModel;

  if (!userId) {
    return Response.json({ error: "Unauthorized", id: null }, { status: 401 });
  }

  if (!messageContent) {
    return Response.json(
      { error: "Content is required", id: null },
      { status: 400 },
    );
  }

  if (!isModelId(model)) {
    return Response.json({ error: "Invalid model", id: null }, { status: 400 });
  }

  try {
    const newChat = await createChatWithFirstMessage(
      generateChatTitle(messageContent),
      userId,
      model,
      messageContent,
    );

    return Response.json({ id: newChat.id }, { status: 200 });
  } catch (error) {
    console.error("Failed to create chat", error);
    return Response.json(
      { error: "Failed to create chat", id: null },
      { status: 500 },
    );
  }
}
