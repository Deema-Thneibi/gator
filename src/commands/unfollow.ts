import { deleteFeedFollow } from "../lib/db/queries/feed_follows";
import type { User } from "../lib/db/schema";

export async function handlerUnfollow(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length === 0) {
    throw new Error("feed URL is required");
  }

  const url = args[0];

  const result = await deleteFeedFollow(user.id, url);
  console.log(`${result.userName} unfollowed ${result.feedName}`);
}
