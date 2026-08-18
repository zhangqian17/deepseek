import { tool } from "ai";
import { z } from "zod";

import { searchWeb } from "@/lib/web-search";

export const webSearchTool = tool({
  description:
    "Search the web for current information such as news, weather, prices, and recent events.",
  inputSchema: z.object({
    query: z.string().describe("The search query"),
  }),
  execute: async ({ query }) => searchWeb(query),
});
