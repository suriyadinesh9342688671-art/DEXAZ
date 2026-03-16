import { createContext, ReactNode, useContext, useMemo, useState } from "react";

const AUTH_STORAGE_KEY = "cracker_connect_admin_auth";
const ADMIN_USER_ID = "admin";
const ADMIN_PASSWORD = "admin123";

type AdminAuthContextValue = {
  isAuthenticated: boolean;
  login: (userId: string, password: string) => boolean;
  logout: () => void;
};

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

function readAuthState(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  return window.localStorage.getItem(AUTH_STORAGE_KEY) === "true";
}

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => readAuthState());

  const login = (userId: string, password: string): boolean => {
    const ok = userId === ADMIN_USER_ID && password === ADMIN_PASSWORD;
    setIsAuthenticated(ok);

    if (typeof window !== "undefined") {
      window.localStorage.setItem(AUTH_STORAGE_KEY, ok ? "true" : "false");
    }

    return ok;
  };

  const logout = () => {
    setIsAuthenticated(false);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  };

  const value = useMemo(
    () => ({
      isAuthenticated,
      login,
      logout,
    }),
    [isAuthenticated]
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminAuth must be used within AdminAuthProvider");
  }

  return context;
}
