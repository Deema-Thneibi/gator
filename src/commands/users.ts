import { readConfig } from "../config";
import { getUsers } from "../lib/db/queries/users";

export async function handlerUsers(cmdName: string, ...args: string[]) {
  const config = readConfig();
  const users = await getUsers();

  for (const user of users) {
    if (user.name === config.currentUserName) {
      console.log(`* ${user.name} (current)`);
    } else {
      console.log(`* ${user.name}`);
    }
  }
}
