import { RegisterUserUseCase } from "./registerUser.api";

export const registerUser: RegisterUserUseCase = (adapter) => async (props) => {
  // 1. Validation
  if (props.age < 18) {
    throw new Error("User must be at least 18 years old");
  }

  if (!props.email.includes("@")) {
    throw new Error("Invalid email format");
  }

  // 2. Data fetching (via SPI)
  const existingUser = await adapter.findUserByEmail(props.email);
  if (existingUser) {
    throw new Error("User already exists");
  }

  // 3. Side effects (via SPI)
  await adapter.saveUser(props);
  adapter.log(`Sending Welcome Email to ${props.email}...`);
};
