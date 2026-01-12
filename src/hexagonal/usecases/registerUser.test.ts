import { registerUser } from "./registerUser.core";
import { RegisterUserPort } from "./registerUser.spi";
import { User } from "../domain/user";

describe("registerUser (Hexagonal)", () => {
  const createMockAdapter = (overrides: Partial<RegisterUserPort> = {}): RegisterUserPort => ({
    findUserByEmail: jest.fn().mockResolvedValue(undefined),
    saveUser: jest.fn().mockResolvedValue(undefined),
    log: jest.fn(),
    ...overrides,
  });

  test("should fail if age is under 18", async () => {
    const adapter = createMockAdapter();
    const usecase = registerUser(adapter);

    await expect(
      usecase({ email: "test@example.com", age: 17, name: "John" })
    ).rejects.toThrow("User must be at least 18 years old");
  });

  test("should fail if user already exists", async () => {
    const adapter = createMockAdapter({
      findUserByEmail: jest.fn().mockResolvedValue({ email: "test@example.com" } as User),
    });
    const usecase = registerUser(adapter);

    await expect(
      usecase({ email: "test@example.com", age: 20, name: "John" })
    ).rejects.toThrow("User already exists");
  });

  test("should save user and log welcome message if valid", async () => {
    const adapter = createMockAdapter();
    const usecase = registerUser(adapter);

    await usecase({ email: "new@example.com", age: 25, name: "Alice" });

    expect(adapter.saveUser).toHaveBeenCalledWith(
      expect.objectContaining({ email: "new@example.com" })
    );
    expect(adapter.log).toHaveBeenCalledWith(
      "Sending Welcome Email to new@example.com..."
    );
  });
});
