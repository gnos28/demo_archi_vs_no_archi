import fs from "fs-extra";
import { registerUser } from "./registerUser";

jest.mock("fs-extra");
const mockedFs = fs as jest.Mocked<typeof fs>;

describe("registerUser (No Archi)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should fail if age is under 18", async () => {
    await expect(
      registerUser({ email: "test@example.com", age: 17, name: "John" })
    ).rejects.toThrow("User must be at least 18 years old");
  });

  test("should fail if email is invalid", async () => {
    await expect(
      registerUser({ email: "invalid-email", age: 20, name: "John" })
    ).rejects.toThrow("Invalid email format");
  });

  test("should fail if user already exists", async () => {
    mockedFs.existsSync.mockReturnValue(true);
    mockedFs.readFile.mockResolvedValue(
      JSON.stringify([{ email: "test@example.com" }])
    );

    await expect(
      registerUser({ email: "test@example.com", age: 20, name: "John" })
    ).rejects.toThrow("User already exists");
  });

  test("should save user and log welcome message if valid", async () => {
    mockedFs.existsSync.mockReturnValue(false);
    mockedFs.writeFile.mockResolvedValue(undefined);
    const consoleSpy = jest.spyOn(console, "log").mockImplementation();

    await registerUser({ email: "new@example.com", age: 25, name: "Alice" });

    expect(mockedFs.writeFile).toHaveBeenCalled();
    expect(consoleSpy).toHaveBeenCalledWith(
      "Sending Welcome Email to new@example.com..."
    );

    consoleSpy.mockRestore();
  });
});
