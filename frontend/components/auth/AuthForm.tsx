"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Code2,
  ShieldCheck,
  Sparkles,
  Zap
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";

interface Props {
  mode: "login" | "register";
}

export default function AuthForm({ mode }: Props) {
  const router = useRouter();
  const { login, register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isRegister = mode === "register";

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isRegister) {
        await register({ name, email, password });
      } else {
        await login({ email, password });
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-shell">
      <section className="auth-showcase">
        <div className="showcase-brand">
          <div className="brand-mark">
            <Sparkles size={19} />
          </div>
          <span>AgentForge</span>
        </div>

        <div className="showcase-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            AI development workspace
          </p>
          <h1>Turn ideas into working software.</h1>
          <p>
            Plan projects, solve technical problems, and move from
            first prompt to production-ready code with a focused AI
            engineering partner.
          </p>

          <div className="showcase-features">
            <div className="showcase-feature">
              <Zap size={18} />
              <span>Fast answers</span>
            </div>
            <div className="showcase-feature">
              <Code2 size={18} />
              <span>Code guidance</span>
            </div>
            <div className="showcase-feature">
              <ShieldCheck size={18} />
              <span>Private sessions</span>
            </div>
          </div>
        </div>

        <div className="showcase-note">
          <ShieldCheck size={15} />
          Secure authentication and isolated chat history
        </div>
      </section>

      <section className="auth-card">
        <div className="brand-mark">AF</div>

        <h1>
          {isRegister ? "Create your account" : "Welcome back"}
        </h1>

        <p className="muted">
          {isRegister
            ? "Start building with AgentForge."
            : "Sign in to continue to AgentForge."}
        </p>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <label>
              Full name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
                minLength={2}
              />
            </label>
          )}

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              minLength={8}
              required
            />
          </label>

          {error && <div className="error">{error}</div>}

          <button
            className="primary-button"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isRegister
                ? "Create account"
                : "Sign in"}
            {!loading && <ArrowRight size={17} />}
          </button>
        </form>

        <p className="auth-footer">
          {isRegister
            ? "Already have an account? "
            : "Don't have an account? "}

          <Link href={isRegister ? "/login" : "/register"}>
            {isRegister ? "Sign in" : "Register"}
          </Link>
        </p>
      </section>
    </div>
  );
}

