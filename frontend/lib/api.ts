
import type {
  AuthResponse,
  RegisterData,
  LoginData,
  User,
  ChatRequest,
  ChatResponse,
  ChatMessage
} from "@/types";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000/api";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("agentforge_token");
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {},
  authenticated = false
): Promise<T> {
  const token = authenticated ? getToken() : null;

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token
        ? { Authorization: `Bearer ${token}` }
        : {}),
      ...options.headers
    },
    cache: "no-store"
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.detail || `Request failed: ${response.status}`
    );
  }

  return data as T;
}

export const api = {
  register(data: RegisterData) {
    return request<User>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data)
    });
  },

  login(data: LoginData) {
    return request<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data)
    });
  },

  me() {
    return request<User>("/auth/me", {}, true);
  },

  chat(data: ChatRequest) {
    return request<ChatResponse>(
      "/chat/",
      {
        method: "POST",
        body: JSON.stringify(data)
      },
      true
    );
  },

  history() {
    return request<ChatMessage[]>(
      "/chat/history",
      {},
      true
    );
  }
};

