import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type UserRole = "customer" | "pro";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AppContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, _password: string, role: UserRole) => boolean;
  logout: () => void;
  signUp: (name: string, email: string, _password: string, role: UserRole) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const DEMO_USERS: Record<string, AuthUser & { password: string }> = {
  "demo.customer@prophix.ng": {
    id: "demo-customer",
    name: "Demo Customer",
    email: "demo.customer@prophix.ng",
    role: "customer",
    password: "Demo@1234",
  },
  "demo.pro@prophix.ng": {
    id: "demo-pro",
    name: "Chidi Okonkwo",
    email: "demo.pro@prophix.ng",
    role: "pro",
    password: "Demo@1234",
  },
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const stored = localStorage.getItem("prophix_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("prophix_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("prophix_user");
    }
  }, [user]);

  const login = (email: string, password: string, role: UserRole): boolean => {
    const demo = DEMO_USERS[email.toLowerCase()];
    if (demo && demo.password === password && demo.role === role) {
      const { password: _pw, ...authUser } = demo;
      setUser(authUser);
      return true;
    }
    // Accept any credentials for demo purposes
    setUser({
      id: `user-${Date.now()}`,
      name: email.split("@")[0].replace(/\./g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
      role,
    });
    return true;
  };

  const signUp = (name: string, email: string, _password: string, role: UserRole) => {
    setUser({ id: `user-${Date.now()}`, name, email, role });
  };

  const logout = () => setUser(null);

  return (
    <AppContext.Provider value={{ user, isAuthenticated: !!user, login, logout, signUp }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
