import fs from "fs-extra";
import path from "path";

const DATABASE_FILE = path.join(__dirname, "database.json");

export const registerUser = async (props: {
  email: string;
  age: number;
  name: string;
}) => {
  // 1. Validation logic
  if (props.age < 18) {
    throw new Error("User must be at least 18 years old");
  }

  if (!props.email.includes("@")) {
    throw new Error("Invalid email format");
  }

  // 2. Data fetching and existence check
  let users = [];
  if (fs.existsSync(DATABASE_FILE)) {
    const data = await fs.readFile(DATABASE_FILE, "utf-8");
    users = JSON.parse(data);
  }

  const userExists = users.some((u: any) => u.email === props.email);
  if (userExists) {
    throw new Error("User already exists");
  }

  // 3. Side effects (Save to file and Log)
  users.push(props);
  await fs.writeFile(DATABASE_FILE, JSON.stringify(users, null, 2));

  console.log(`Sending Welcome Email to ${props.email}...`);
};
