type DuckDuckGoTopic = {
  Text?: string;
  FirstURL?: string;
};

type DuckDuckGoResponse = {
  AbstractText?: string;
  AbstractURL?: string;
  RelatedTopics?: DuckDuckGoTopic[];
};

export async function searchWeb(query: string): Promise<string> {
  const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_redirect=1&no_html=1`;

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Web search request failed");
  }

  const data = (await response.json()) as DuckDuckGoResponse;
  const results: string[] = [];

  if (data.AbstractText) {
    results.push(data.AbstractText);
    if (data.AbstractURL) {
      results.push(`Source: ${data.AbstractURL}`);
    }
  }

  for (const topic of data.RelatedTopics ?? []) {
    if (topic.Text) {
      results.push(topic.Text);
    }
  }

  if (results.length === 0) {
    return `No web results found for "${query}". Answer based on your existing knowledge and mention that no live results were returned.`;
  }

  return results.slice(0, 8).join("\n\n");
}
