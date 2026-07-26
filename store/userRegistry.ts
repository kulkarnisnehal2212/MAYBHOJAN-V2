// store/userRegistry.ts
// In-memory singleton for registered users.
// Same pattern as applicationRegistry — one module-level array, never replaced.
// No real hashing needed at this stage; passwords stored as-is for the mock.
// Swap with a real API/Supabase Auth call when backend is ready.

export type RegisteredRole = "CUSTOMER" | "HOMEMAKER" | "DELIVERY";

export interface RegisteredUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string; // plain-text for mock; hash in production
  role: RegisteredRole;
}

// The one and only array — shared across all modules in the JS bundle.
export const userRegistry: RegisteredUser[] = [];

export function registerUser(user: Omit<RegisteredUser, "id">): RegisteredUser {
  // Prevent duplicate emails
  const existing = userRegistry.find(
    (u) => u.email.toLowerCase() === user.email.toLowerCase(),
  );
  if (existing) {
    throw new Error("EMAIL_TAKEN");
  }
  const newUser: RegisteredUser = {
    ...user,
    id: `${user.role.slice(0, 2)}_${Date.now()}`,
  };
  userRegistry.push(newUser);
  return newUser;
}

export function findUserByEmail(email: string): RegisteredUser | undefined {
  return userRegistry.find(
    (u) => u.email.toLowerCase() === email.toLowerCase(),
  );
}

export function validateCredentials(
  email: string,
  password: string,
): RegisteredUser | null {
  const user = findUserByEmail(email);
  if (!user) return null;
  if (user.password !== password) return null;
  return user;
}

export function updatePassword(email: string, newPassword: string): boolean {
  const user = findUserByEmail(email);
  if (!user) return false;
  user.password = newPassword;
  return true;
}
