// Local, browser-only authentication. No backend, no network calls.
// Accounts + password hashes are stored in this browser's localStorage only.
// Good for demos/portfolios on a single device. NOT secure enough for a
// real multi-user product — see README note in auth.tsx.

export interface LocalUser {
  id: string;
  email: string;
  user_metadata: { display_name?: string };
}

interface StoredUser {
  id: string;
  email: string;
  passwordHash: string;
  salt: string;
  display_name?: string;
  bio?: string;
  avatar_url?: string;
}

const USERS_KEY = "algoplay_local_users";
const SESSION_KEY = "algoplay_local_session";
const CHANGE_EVENT = "algoplay-local-auth-change";

function readUsers(): Record<string, StoredUser> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function writeUsers(users: Record<string, StoredUser>) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function toBase64(bytes: ArrayBuffer): string {
  return btoa(String.fromCharCode(...new Uint8Array(bytes)));
}

async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return toBase64(digest);
}

function randomSalt(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return toBase64(bytes.buffer);
}

function toPublicUser(u: StoredUser): LocalUser {
  return { id: u.id, email: u.email, user_metadata: { display_name: u.display_name } };
}

function emitChange() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function onLocalAuthChange(cb: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CHANGE_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function getSessionUser(): LocalUser | null {
  if (typeof window === "undefined") return null;
  const email = localStorage.getItem(SESSION_KEY);
  if (!email) return null;
  const users = readUsers();
  const u = users[email.toLowerCase()];
  return u ? toPublicUser(u) : null;
}

export async function localSignUp(opts: {
  email: string;
  password: string;
  display_name?: string;
}): Promise<{ user?: LocalUser; error?: string }> {
  const email = opts.email.trim().toLowerCase();
  const users = readUsers();
  if (users[email]) {
    return { error: "An account with this email already exists. Try logging in instead." };
  }
  const salt = randomSalt();
  const passwordHash = await hashPassword(opts.password, salt);
  const user: StoredUser = {
    id: crypto.randomUUID(),
    email,
    passwordHash,
    salt,
    display_name: opts.display_name,
  };
  users[email] = user;
  writeUsers(users);
  localStorage.setItem(SESSION_KEY, email);
  emitChange();
  return { user: toPublicUser(user) };
}

export async function localSignIn(opts: {
  email: string;
  password: string;
}): Promise<{ user?: LocalUser; error?: string }> {
  const email = opts.email.trim().toLowerCase();
  const users = readUsers();
  const stored = users[email];
  if (!stored) {
    return { error: "No account found with this email. Sign up first." };
  }
  const hash = await hashPassword(opts.password, stored.salt);
  if (hash !== stored.passwordHash) {
    return { error: "Incorrect password." };
  }
  localStorage.setItem(SESSION_KEY, email);
  emitChange();
  return { user: toPublicUser(stored) };
}

export function localSignOut() {
  localStorage.removeItem(SESSION_KEY);
  emitChange();
}

export function getStoredProfile(userId: string): { display_name?: string; bio?: string; avatar_url?: string } | null {
  const users = readUsers();
  const u = Object.values(users).find((x) => x.id === userId);
  if (!u) return null;
  return { display_name: u.display_name, bio: u.bio, avatar_url: u.avatar_url };
}

export function updateStoredProfile(
  userId: string,
  fields: { display_name?: string; bio?: string; avatar_url?: string },
) {
  const users = readUsers();
  const entry = Object.entries(users).find(([, x]) => x.id === userId);
  if (!entry) return;
  const [email, u] = entry;
  users[email] = { ...u, ...fields };
  writeUsers(users);
  emitChange();
}

/** Directly set a new password for an email, without any token/verification.
 *  Only meaningful in local/offline mode where there's no email service. */
export async function localResetPassword(email: string, newPassword: string): Promise<{ error?: string }> {
  const key = email.trim().toLowerCase();
  const users = readUsers();
  const stored = users[key];
  if (!stored) return { error: "No account found with this email." };
  const salt = randomSalt();
  stored.passwordHash = await hashPassword(newPassword, salt);
  stored.salt = salt;
  users[key] = stored;
  writeUsers(users);
  return {};
}
