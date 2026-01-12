import { validateUser, checkIfUserExists, addUserToDatabase } from "./registerUser.core";

describe("registerUser (FCIS Core - Pure Functions)", () => {
  describe("validateUser", () => {
    test("should fail if age is under 18", () => {
      const result = validateUser({ email: "test@example.com", age: 17, name: "John" });
      expect(result).toEqual({ type: "ERROR", message: "User must be at least 18 years old" });
    });

    test("should pass if valid", () => {
      const result = validateUser({ email: "test@example.com", age: 20, name: "John" });
      expect(result.type).toBe("SUCCESS");
    });
  });

  describe("checkIfUserExists", () => {
    test("should return true if user exists", () => {
      const users = [{ email: "test@example.com", age: 20, name: "John" }];
      expect(checkIfUserExists(users, "test@example.com")).toBe(true);
    });

    test("should return false if user does not exist", () => {
      const users = [{ email: "test@example.com", age: 20, name: "John" }];
      expect(checkIfUserExists(users, "other@example.com")).toBe(false);
    });
  });

  describe("addUserToDatabase", () => {
    test("should return a new array with the user added (immutability)", () => {
      const users = [{ email: "old@example.com", age: 30, name: "Old" }];
      const newUser = { email: "new@example.com", age: 20, name: "New" };
      const result = addUserToDatabase(users, newUser);

      expect(result).toHaveLength(2);
      expect(result[1]).toEqual(newUser);
      expect(result).not.toBe(users); // Check immutability
    });
  });
});
