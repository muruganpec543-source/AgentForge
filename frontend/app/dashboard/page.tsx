
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";
import ChatPanel from "@/components/chat/ChatPanel";
import {
  Cpu,
  LogOut,
  Sparkles
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <main className="auth-page">
        <p className="muted">Checking your account...</p>
      </main>
    );
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <div className="brand-mark">
            <Sparkles size={19} />
          </div>
          <span>AgentForge</span>
        </div>

        <div className="dashboard-user">
          <span className="status-pill">Workspace online</span>
          <span>{user.name}</span>
          <span className="user-avatar">
            {user.name.charAt(0).toUpperCase()}
          </span>

          <button
            className="logout-button"
            onClick={logout}
          >
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-intro">
          <div>
            <span className="dashboard-overline">AI workspace</span>
            <h1>Welcome back, {user.name}.</h1>
            <p>
              Your focused space for architecture, debugging,
              code review, and software planning.
            </p>
          </div>

          <span className="model-chip">
            <Cpu size={15} />
            Gemini 2.5 Flash
          </span>
        </div>

        <ChatPanel />
      </div>
    </main>
  );
}

