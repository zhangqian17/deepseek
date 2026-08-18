"use client";

import ChatInput from "@/components/ChatInput";
import { DEFAULT_MODEL, type ModelId } from "@/lib/models";
import { useUser } from "@clerk/nextjs";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [model, setModel] = useState<ModelId>(DEFAULT_MODEL);

  const queryClient = useQueryClient();
  const router = useRouter();
  const { user } = useUser();

  const { mutate: createChat, isPending } = useMutation({
    mutationFn: async () => {
      return axios.post("/api/create-chat", {
        content: inputText.trim(),
        model,
      });
    },
    onSuccess: (res) => {
      const chatId = res.data?.id;
      if (!chatId) return;
      queryClient.invalidateQueries({ queryKey: ["chats"] });
      router.push(`/chat/${chatId}`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isPending) return;
    if (!user) {
      router.push("/sign-in");
      return;
    }
    createChat();
  };

  return (
    <div className="flex h-screen flex-col items-center">
      <div className="h-1/5"></div>
      <div className="flex w-full max-w-3xl flex-col gap-4 px-4">
        <h2 className="text-2xl font-bold">有什么可以帮你的吗？</h2>
        <ChatInput
          value={inputText}
          onChange={setInputText}
          onSubmit={handleSubmit}
          model={model}
          onModelChange={setModel}
          disabled={isPending}
        />
      </div>
    </div>
  );
}
