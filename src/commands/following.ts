import { getFeedFollowsForUser } from "../lib/db/queries/feed_follows";
import type { User } from "../lib/db/schema";

export async function handlerFollowing(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  const follows = await getFeedFollowsForUser(user.id);

  for (const follow of follows) {
    console.log(follow.feedName);
  }
}
