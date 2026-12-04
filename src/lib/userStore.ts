import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import type { PublicUser, StoredUser } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

let writeQueue: Promise<void> = Promise.resolve();

function serializeWrite<T>(task: () => Promise<T>): Promise<T> {
  const result = writeQueue.then(task, task);
  writeQueue = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}

async function ensureUsersFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(USERS_FILE);
  } catch {
    await fs.writeFile(USERS_FILE, "[]\n", "utf8");
  }
}

async function readUsersRaw(): Promise<StoredUser[]> {
  await ensureUsersFile();
  const raw = await fs.readFile(USERS_FILE, "utf8");
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? (parsed as StoredUser[]) : [];
}

async function writeUsersAtomic(users: StoredUser[]): Promise<void> {
  await ensureUsersFile();
  const tmpFile = `${USERS_FILE}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmpFile, `${JSON.stringify(users, null, 2)}\n`, "utf8");
  await fs.rename(tmpFile, USERS_FILE);
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function toPublicUser(user: StoredUser): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  };
}

export async function listUsers(): Promise<PublicUser[]> {
  const users = await readUsersRaw();
  return users.map(toPublicUser);
}

export async function findUserByEmail(email: string): Promise<StoredUser | null> {
  const normalized = normalizeEmail(email);
  const users = await readUsersRaw();
  return users.find((u) => normalizeEmail(u.email) === normalized) ?? null;
}

export async function findUserById(id: string): Promise<StoredUser | null> {
  const users = await readUsersRaw();
  return users.find((u) => u.id === id) ?? null;
}

export async function createUser(input: {
  name: string;
  email: string;
  passwordHash: string;
}): Promise<PublicUser | null> {
  return serializeWrite(async () => {
    const users = await readUsersRaw();
    const normalized = normalizeEmail(input.email);
    if (users.some((u) => normalizeEmail(u.email) === normalized)) {
      return null;
    }

    const created: StoredUser = {
      id: crypto.randomUUID(),
      name: input.name.trim(),
      email: normalized,
      passwordHash: input.passwordHash,
      createdAt: new Date().toISOString(),
    };

    users.push(created);
    await writeUsersAtomic(users);
    return toPublicUser(created);
  });
}

export async function updateUserPassword(
  email: string,
  newPasswordHash: string,
): Promise<boolean> {
  return serializeWrite(async () => {
    const users = await readUsersRaw();
    const normalized = normalizeEmail(email);
    const idx = users.findIndex((u) => normalizeEmail(u.email) === normalized);
    if (idx === -1) return false;

    users[idx] = { ...users[idx], passwordHash: newPasswordHash };
    await writeUsersAtomic(users);
    return true;
  });
}

export async function deleteUserById(id: string): Promise<boolean> {
  return serializeWrite(async () => {
    const users = await readUsersRaw();
    const next = users.filter((u) => u.id !== id);
    if (next.length === users.length) return false;

    await writeUsersAtomic(next);
    return true;
  });
}
