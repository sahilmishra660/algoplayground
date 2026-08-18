// Local, browser-only replacement for the old Supabase-backed
// user-data.functions.ts. Same call shapes ({ data: {...} } / plain args)
// so the components barely had to change. Everything is stored per-user
// in localStorage under `algoplay_userdata:<userId>`.
import { getStoredProfile, updateStoredProfile } from "./local-auth";

interface ProgressEntry {
  algorithm_slug: string;
  completed: boolean;
  progress: number;
  last_viewed_at: string;
}
interface ActivityEntry {
  algorithm_slug: string;
  created_at: string;
}
interface UserData {
  progress: Record<string, ProgressEntry>;
  favorites: Record<string, string>; // slug -> created_at
  activity: ActivityEntry[];
}

function key(userId: string) {
  return `algoplay_userdata:${userId}`;
}

function read(userId: string): UserData {
  if (typeof window === "undefined") return { progress: {}, favorites: {}, activity: [] };
  try {
    const raw = localStorage.getItem(key(userId));
    if (!raw) return { progress: {}, favorites: {}, activity: [] };
    return JSON.parse(raw);
  } catch {
    return { progress: {}, favorites: {}, activity: [] };
  }
}

function write(userId: string, data: UserData) {
  localStorage.setItem(key(userId), JSON.stringify(data));
}

function currentUserId(): string {
  const email = localStorage.getItem("algoplay_local_session");
  if (!email) throw new Error("Not signed in.");
  // We only need a stable per-browser id for storage; email is fine here
  // since local-auth already guarantees uniqueness by email.
  return email;
}

export async function recordView({ data }: { data: { slug: string } }) {
  const userId = currentUserId();
  const store = read(userId);
  const now = new Date().toISOString();
  store.activity.unshift({ algorithm_slug: data.slug, created_at: now });
  store.activity = store.activity.slice(0, 200);
  store.progress[data.slug] = {
    algorithm_slug: data.slug,
    completed: store.progress[data.slug]?.completed ?? false,
    progress: store.progress[data.slug]?.progress ?? 0,
    last_viewed_at: now,
  };
  write(userId, store);
  return { ok: true };
}

export async function markCompleted({ data }: { data: { slug: string } }) {
  const userId = currentUserId();
  const store = read(userId);
  const now = new Date().toISOString();
  store.progress[data.slug] = {
    algorithm_slug: data.slug,
    completed: true,
    progress: 100,
    last_viewed_at: now,
  };
  write(userId, store);
  return { ok: true };
}

export async function toggleFavorite({ data }: { data: { slug: string } }) {
  const userId = currentUserId();
  const store = read(userId);
  if (store.favorites[data.slug]) {
    delete store.favorites[data.slug];
    write(userId, store);
    return { favorited: false };
  }
  store.favorites[data.slug] = new Date().toISOString();
  write(userId, store);
  return { favorited: true };
}

export async function getDashboardData() {
  const userId = currentUserId();
  const store = read(userId);
  const activity = store.activity;

  const days = new Set(activity.map((a) => a.created_at.slice(0, 10)));
  let streak = 0;
  const cursor = new Date();
  if (!days.has(cursor.toISOString().slice(0, 10))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (days.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  const seen = new Set<string>();
  const recent: string[] = [];
  for (const a of activity) {
    if (!seen.has(a.algorithm_slug)) {
      seen.add(a.algorithm_slug);
      recent.push(a.algorithm_slug);
    }
    if (recent.length >= 8) break;
  }

  const progress = Object.values(store.progress);
  return {
    progress,
    favorites: Object.keys(store.favorites),
    recent,
    streak,
    completedCount: progress.filter((p) => p.completed).length,
    startedCount: progress.length,
  };
}

export async function getMyProfile() {
  const userId = currentUserId();
  return getStoredProfile(userId);
}

export async function updateProfile({
  data,
}: {
  data: { display_name?: string; bio?: string; avatar_url?: string };
}) {
  const userId = currentUserId();
  updateStoredProfile(userId, data);
  return { ok: true };
}
