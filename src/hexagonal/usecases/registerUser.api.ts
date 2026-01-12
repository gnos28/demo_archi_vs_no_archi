import { User } from "../domain/user";
import { RegisterUserPort } from "./registerUser.spi";

export type RegisterUserProps = User;

export type RegisterUserUseCase = (
  adapter: RegisterUserPort
) => (props: RegisterUserProps) => Promise<void>;
