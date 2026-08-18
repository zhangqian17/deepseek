"use client";
import { useUser } from "@clerk/nextjs";
import { usePathname, useRouter } from "next/navigation";
import AddIcon from '@mui/icons-material/Add';
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { ChatModel } from "@/db/schema";

const Navibar = () => {
  const { user } = useUser();
  const router = useRouter();

  const { data: chats } = useQuery({
    queryKey: ['chats'],
    queryFn: () => {
      return axios.post('/api/get-chats');
    },
    enabled: !!user?.id,
  });

  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#f9fafb]">
      <div className="shrink-0 px-4 py-4">
        <p className="text-2xl font-bold">DeepSeek</p>
      </div>
      <div className="shrink-0 px-3 pb-2">
        <button
          type="button"
          onClick={() => router.push("/")}
          className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-[#679efe00] bg-white text-sm font-medium text-[#0f1115] shadow-[0_-2px_2px_rgba(72,104,178,0.04),0_2px_2px_rgba(106,111,117,0.09),0_1px_2px_rgba(72,104,178,0.08)] hover:shadow-[0_4px_4px_rgba(72,104,178,.04),0_-3px_4px_rgba(72,104,178,.04),0_6px_6px_rgba(106,111,117,.1)]"
        >
          <AddIcon sx={{ fontSize: 18 }} />
          开启新会话
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-4">
        {chats?.data?.map((chat: ChatModel) => {
          const active = pathname === `/chat/${chat.id}`;
          return (
            <button
              key={chat.id}
              type="button"
              onClick={() => router.push(`/chat/${chat.id}`)}
              className={`mb-1 w-full rounded-md px-3 py-2 text-left text-sm leading-5 ${active
                  ? "bg-[#e4edfd] text-[#3964fe]"
                  : "text-[#0f1115] hover:bg-[#f1f3f5]"
                }`}
            >
              <span className="line-clamp-1">{chat.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Navibar;
