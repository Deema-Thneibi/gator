import { getNextFeedToFetch, markFeedFetched } from "./lib/db/queries/feeds";
import { createPost } from "./lib/db/queries/posts";
import { fetchFeed } from "./rss";

function parsePublishedDate(dateStr: string): Date | undefined {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) {
    return undefined;
  }
  return date;
}

export async function scrapeFeeds() {
  const nextFeed = await getNextFeedToFetch();

  if (!nextFeed) {
    console.log("No feeds found to fetch.");
    return;
  }

  console.log(`Fetching feed: ${nextFeed.name}`);
  console.log(`URL: ${nextFeed.url}`);

  await markFeedFetched(nextFeed.id);

  const feed = await fetchFeed(nextFeed.url);

  for (const item of feed.channel.item) {
    const publishedAt = parsePublishedDate(item.pubDate);

    const savedPost = await createPost({
      title: item.title,
      url: item.link,
      description: item.description,
      publishedAt,
      feedId: nextFeed.id,
    });

    if (savedPost) {
      console.log(`Saved post: ${item.title}`);
    }
  }
}
