export interface StoredUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

export type PublicUser = Omit<StoredUser, "passwordHash">;

export type AuthMode = "login" | "signup" | "forgot";
