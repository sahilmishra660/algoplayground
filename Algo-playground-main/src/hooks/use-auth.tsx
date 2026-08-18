import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getSessionUser, localSignOut, onLocalAuthChange, type LocalUser } from "@/lib/local-auth";

interface AuthContextValue {
  user: LocalUser | null;
  session: LocalUser | null; // kept for API-compatibility with old Supabase shape
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(getSessionUser());
    setLoading(false);
    const unsubscribe = onLocalAuthChange(() => {
      setUser(getSessionUser());
    });
    return unsubscribe;
  }, []);

  const signOut = async () => {
    localSignOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, session: user, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
