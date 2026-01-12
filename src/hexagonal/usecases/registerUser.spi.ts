import { User } from "../domain/user";

export type RegisterUserPort = {
  findUserByEmail: (email: string) => Promise<User | undefined>;
  saveUser: (user: User) => Promise<void>;
  log: (message: string) => void;
};
