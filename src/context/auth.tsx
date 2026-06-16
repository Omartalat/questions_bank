import * as React from "react";

interface User {
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  login: (email: string, password: string) => void;
  signup: (name: string, email: string, password: string) => void;
  logout: () => void;
}

const AuthContext = React.createContext<AuthState | undefined>(undefined);

const STORAGE_KEY = "qb.user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  });

  const persist = React.useCallback((next: User | null) => {
    setUser(next);
    if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    else localStorage.removeItem(STORAGE_KEY);
  }, []);

  const login = React.useCallback(
    (email: string, _password: string) => {
      const name = email.split("@")[0].replace(/[._]/g, " ");
      persist({ name: name || "Student", email });
    },
    [persist]
  );

  const signup = React.useCallback(
    (name: string, email: string, _password: string) => {
      persist({ name, email });
    },
    [persist]
  );

  const logout = React.useCallback(() => persist(null), [persist]);

  const value = React.useMemo(
    () => ({ user, login, signup, logout }),
    [user, login, signup, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
