"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode
} from "react";

import { api } from "@/lib/api";
import type {
  User,
  LoginData,
  RegisterData
} from "@/types";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function AuthProvider({
  children
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem("agentforge_token");

    if (!token) {
      setUser(null);
      return;
    }

    try {
      const currentUser = await api.me();
      setUser(currentUser);
    } catch {
      localStorage.removeItem("agentforge_token");
      setUser(null);
    }
  }, []);

  useEffect(() => {
    refreshUser().finally(() => setLoading(false));
  }, [refreshUser]);

  async function login(data: LoginData) {
    const result = await api.login(data);

    localStorage.setItem(
      "agentforge_token",
      result.access_token
    );

    setUser(result.user);
  }

  async function register(data: RegisterData) {
    await api.register(data);
    await login({
      email: data.email,
      password: data.password
    });
  }

  function logout() {
    localStorage.removeItem("agentforge_token");
    setUser(null);
    window.location.href = "/login";
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}

