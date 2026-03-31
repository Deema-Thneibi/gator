import { setUser } from "../config";
import { createUser, getUserByName } from "../lib/db/queries/users";

export async function handlerRegister(cmdName: string, ...args: string[]) {
  if (args.length === 0) {
    throw new Error("username is required");
  }

  const userName = args[0];

  const existingUser = await getUserByName(userName);
  if (existingUser) {
    throw new Error("user already exists");
  }

  const user = await createUser(userName);
  setUser(userName);

  console.log("User created successfully:");
  console.log(user);
}
