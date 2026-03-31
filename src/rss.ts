import { XMLParser } from "fast-xml-parser";

export type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

export type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

export async function fetchFeed(feedURL: string): Promise<RSSFeed> {
  const response = await fetch(feedURL, {
    headers: {
      "User-Agent": "gator",
    },
  });

  if (!response.ok) {
    throw new Error(`failed to fetch feed: ${response.status} ${response.statusText}`);
  }

  const xmlText = await response.text();

  const parser = new XMLParser({
    ignoreAttributes: false,
  });

  const parsed = parser.parse(xmlText);

  if (!parsed?.rss?.channel) {
    throw new Error("invalid RSS feed: missing channel");
  }

  const channel = parsed.rss.channel;

  if (
    typeof channel.title !== "string" ||
    typeof channel.link !== "string" ||
    typeof channel.description !== "string"
  ) {
    throw new Error("invalid RSS feed metadata");
  }

  let items: any[] = [];

  if (Array.isArray(channel.item)) {
    items = channel.item;
  } else if (channel.item) {
    items = [channel.item];
  }

  const normalizedItems: RSSItem[] = [];

  for (const item of items) {
    if (
      typeof item.title === "string" &&
      typeof item.link === "string" &&
      typeof item.description === "string" &&
      typeof item.pubDate === "string"
    ) {
      normalizedItems.push({
        title: item.title,
        link: item.link,
        description: item.description,
        pubDate: item.pubDate,
      });
    }
  }

  return {
    channel: {
      title: channel.title,
      link: channel.link,
      description: channel.description,
      item: normalizedItems,
    },
  };
}
