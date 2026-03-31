import { setUser } from "../config";
import { getUserByName } from "../lib/db/queries/users";

export async function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length === 0) {
    throw new Error("username is required");
  }

  const userName = args[0];
  const user = await getUserByName(userName);

  if (!user) {
    throw new Error("user does not exist");
  }

  setUser(userName);
  console.log(`User set to ${userName}`);
}
