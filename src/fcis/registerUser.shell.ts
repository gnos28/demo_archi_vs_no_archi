import fs from "fs-extra";
import path from "path";
import { validateUser, checkIfUserExists, addUserToDatabase, UserData } from "./registerUser.core";

const DATABASE_FILE = path.join(__dirname, "database.json");

export const registerUserShell = async (props: UserData) => {
  // 1. Gather (Read existing data)
  let users: UserData[] = [];
  if (fs.existsSync(DATABASE_FILE)) {
    const data = await fs.readFile(DATABASE_FILE, "utf-8");
    users = JSON.parse(data);
  }

  // 2. Decide (Call pure core functions)
  const validation = validateUser(props);
  if (validation.type === "ERROR") {
    throw new Error(validation.message);
  }

  const exists = checkIfUserExists(users, props.email);
  if (exists) {
    throw new Error("User already exists");
  }

  const updatedUsers = addUserToDatabase(users, validation.data);

  // 3. Apply (Write changes and perform side effects)
  await fs.writeFile(DATABASE_FILE, JSON.stringify(updatedUsers, null, 2));
  console.log(`Sending Welcome Email to ${props.email}...`);
};
