import { getPostsForUser } from "../lib/db/queries/posts";
import type { User } from "../lib/db/schema";

export async function handlerBrowse(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  const limit = args.length > 0 ? parseInt(args[0], 10) : 2;

  if (isNaN(limit) || limit <= 0) {
    throw new Error("limit must be a positive number");
  }

  const posts = await getPostsForUser(user.id, limit);

  for (const post of posts) {
    console.log(`Title: ${post.title}`);
    console.log(`URL: ${post.url}`);
    console.log(`Feed: ${post.feedName}`);
    if (post.publishedAt) {
      console.log(`Published: ${post.publishedAt.toISOString()}`);
    }
    if (post.description) {
      console.log(`Description: ${post.description}`);
    }
    console.log("-----");
  }
}
