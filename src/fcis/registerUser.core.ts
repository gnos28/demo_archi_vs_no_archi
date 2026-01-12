export type UserData = {
  email: string;
  age: number;
  name: string;
};

export type ValidationResult = 
  | { type: "SUCCESS"; data: UserData }
  | { type: "ERROR"; message: string };

export const validateUser = (props: UserData): ValidationResult => {
  if (props.age < 18) {
    return { type: "ERROR", message: "User must be at least 18 years old" };
  }

  if (!props.email.includes("@")) {
    return { type: "ERROR", message: "Invalid email format" };
  }

  return { type: "SUCCESS", data: props };
};

export const checkIfUserExists = (users: UserData[], email: string): boolean => {
  return users.some((u) => u.email === email);
};

export const addUserToDatabase = (users: UserData[], newUser: UserData): UserData[] => {
  return [...users, newUser];
};
