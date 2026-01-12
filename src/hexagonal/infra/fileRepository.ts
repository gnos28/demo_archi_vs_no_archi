import fs from "fs-extra";
import path from "path";
import { RegisterUserPort } from "../usecases/registerUser.spi";
import { User } from "../domain/user";

const DATABASE_FILE = path.join(__dirname, "database.json");

export const fileRepositoryAdapter: RegisterUserPort = {
  findUserByEmail: async (email: string) => {
    if (!fs.existsSync(DATABASE_FILE)) return undefined;
    const data = await fs.readFile(DATABASE_FILE, "utf-8");
    const users: User[] = JSON.parse(data);
    return users.find((u) => u.email === email);
  },
  saveUser: async (user: User) => {
    let users: User[] = [];
    if (fs.existsSync(DATABASE_FILE)) {
      const data = await fs.readFile(DATABASE_FILE, "utf-8");
      users = JSON.parse(data);
    }
    users.push(user);
    await fs.writeFile(DATABASE_FILE, JSON.stringify(users, null, 2));
  },
  log: (message: string) => {
    console.log(message);
  },
};
