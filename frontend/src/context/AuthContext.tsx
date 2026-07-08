import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";
import { AUTH_TOKEN_STORAGE_KEY } from "../services/api";
import { getCurrentAdmin, loginAdmin } from "../services/auth";
import type { AdminUser } from "../types/admin";

interface AuthContextValue {
  user: AdminUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(AUTH_TOKEN_STORAGE_KEY));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function bootstrap() {
      const storedToken = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);

      if (!storedToken) {
        setIsLoading(false);
        return;
      }

      try {
        const currentUser = await getCurrentAdmin();
        if (active) {
          setUser(currentUser);
          setToken(storedToken);
        }
      } catch {
        localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
        if (active) {
          setUser(null);
          setToken(null);
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    bootstrap();

    function handleExpiredAuth() {
      setUser(null);
      setToken(null);
    }

    window.addEventListener("admin-auth-expired", handleExpiredAuth);

    return () => {
      active = false;
      window.removeEventListener("admin-auth-expired", handleExpiredAuth);
    };
  }, []);

  async function login(email: string, password: string) {
    const loginResponse = await loginAdmin(email, password);
    localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, loginResponse.token);
    setToken(loginResponse.token);
    setUser(loginResponse.user);
  }

  function logout() {
    localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
    setUser(null);
    setToken(null);
  }

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isLoading,
      login,
      logout,
    }),
    [isLoading, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }

  return context;
}
