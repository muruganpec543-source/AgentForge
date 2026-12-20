"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent
} from "react";

import { api } from "@/lib/api";
import type { ChatMessage } from "@/types";

import {
  Send,
  Bot,
  User,
  Sparkles,
  Loader2,
  Trash2
} from "lucide-react";

export default function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api.history()
      .then(setMessages)
      .catch(() => {
        setError("Unable to load chat history.");
      });
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, loading]);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const message = input.trim();

    if (!message || loading) return;

    setInput("");
    setError("");

    setMessages((previous) => [
      ...previous,
      { role: "user", content: message }
    ]);

    setLoading(true);

    try {
      const result = await api.chat({ message });

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: result.reply
        }
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gemini request failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="chat-container">
      <header className="chat-header">
        <div className="chat-title">
          <div className="brand-mark">
            <Sparkles size={20} />
          </div>

          <div>
            <h2>AgentForge AI</h2>
            <p>Powered by Gemini 2.5 Flash</p>
          </div>
        </div>

        <button
          className="icon-button"
          title="Clear local chat view"
          onClick={() => setMessages([])}
          type="button"
        >
          <Trash2 size={18} />
        </button>
      </header>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">
              <Bot size={32} />
            </div>

            <h2>What are we building today?</h2>

            <p>
              Describe an application, ask a coding question,
              or get help planning your next project.
            </p>

            <div className="suggestions">
              <button
                type="button"
                onClick={() =>
                  setInput("Build a modern todo application using Next.js.")
                }
              >
                Build a todo app
              </button>

              <button
                type="button"
                onClick={() =>
                  setInput("Explain how LangGraph agents work.")
                }
              >
                Explain LangGraph
              </button>

              <button
                type="button"
                onClick={() =>
                  setInput("Help me design a SaaS application.")
                }
              >
                Design a SaaS app
              </button>
            </div>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={message.id ?? index}
            className={`message ${
              message.role === "user" ? "user-message" : "ai-message"
            }`}
          >
            <div className="message-avatar">
              {message.role === "user"
                ? <User size={18} />
                : <Bot size={18} />}
            </div>

            <div className="message-content">
              <span className="message-role">
                {message.role === "user" ? "You" : "AgentForge"}
              </span>

              <p>{message.content}</p>
            </div>
          </div>
        ))}

        {loading && (
          <div className="message ai-message">
            <div className="message-avatar">
              <Bot size={18} />
            </div>

            <div className="message-content">
              <span className="message-role">AgentForge</span>
              <p className="loading-text">
                <Loader2 size={16} className="spin" />
                Gemini is thinking...
              </p>
            </div>
          </div>
        )}

        {error && <div className="error">{error}</div>}

        <div ref={bottomRef} />
      </div>

      <form className="chat-input-form" onSubmit={handleSubmit}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe what you want to build..."
          rows={2}
          disabled={loading}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey &&
              !e.nativeEvent.isComposing
            ) {
              e.preventDefault();
              e.currentTarget.form?.requestSubmit();
            }
          }}
        />

        <button
          className="send-button"
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send message"
        >
          {loading
            ? <Loader2 size={19} className="spin" />
            : <Send size={19} />}
        </button>
      </form>

      <p className="chat-disclaimer">
        AI can make mistakes. Review generated code before using it.
      </p>
    </section>
  );
}

