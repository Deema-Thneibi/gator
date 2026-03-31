import { createFeed, getFeedByUrl } from "../lib/db/queries/feeds";
import { createFeedFollow } from "../lib/db/queries/feed_follows";
import type { Feed, User } from "../lib/db/schema";

export function printFeed(feed: Feed, user: User) {
  console.log(`Feed name: ${feed.name}`);
  console.log(`Feed URL: ${feed.url}`);
  console.log(`Feed user: ${user.name}`);
}

export async function handlerAddFeed(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length < 2) {
    throw new Error("addfeed requires 2 arguments: <name> <url>");
  }

  const [name, url] = args;

  const existingFeed = await getFeedByUrl(url);
  if (existingFeed) {
    throw new Error("feed already exists");
  }

  const feed = await createFeed(name, url, user.id);

  printFeed(feed, user);

  const feedFollow = await createFeedFollow(user.id, feed.id);
  console.log(`${feedFollow.userName} is now following ${feedFollow.feedName}`);
}
