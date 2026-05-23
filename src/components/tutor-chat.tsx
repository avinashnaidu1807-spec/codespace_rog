"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getLanguage, languages } from "@/lib/language-data";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export function TutorChat() {
  const languageOptions = useMemo(() => Object.values(languages), []);
  const searchParams = useSearchParams();
  const queryLanguage = searchParams.get("language") ?? "";
  const queryTopic = searchParams.get("topic") ?? "";
  const [languageKey, setLanguageKey] = useState(
    languageOptions[0]?.key ?? "python"
  );
  const [topic, setTopic] = useState("");
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Tell me the language and topic you want to learn, and I will walk you through it step by step.",
    },
  ]);

  useEffect(() => {
    if (queryLanguage) {
      const resolved = getLanguage(queryLanguage)?.key;
      if (resolved) {
        setLanguageKey(resolved);
      }
    }
    if (queryTopic) {
      setTopic(queryTopic);
    }
  }, [queryLanguage, queryTopic]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) {
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setMessages((current) => [...current, { role: "user", content: trimmed }]);
    setInput("");

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          languageKey,
          topic: topic.trim() || undefined,
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        error?: string;
        details?: string;
      };

      if (!response.ok) {
        throw new Error(data.details ?? data.error ?? "Tutor response failed");
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.reply || "" },
      ]);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Tutor response failed.";
      setErrorMessage(message);
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            "Sorry, I could not reach the tutor service. Check your API key and try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="surface-card rounded-3xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-muted">AI tutor</p>
          <h2 className="section-title text-2xl font-semibold">Tutor chat</h2>
        </div>
        <span className="pill rounded-full px-3 py-1 text-xs text-muted">
          Step-by-step mode
        </span>
      </div>

      <div className="mt-4 grid gap-3 text-sm text-muted sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase">Language</span>
          <select
            className="rounded-2xl border border-black/10 bg-surface-2 px-3 py-2 text-sm"
            value={languageKey}
            onChange={(event) => setLanguageKey(event.target.value)}
          >
            {languageOptions.map((language) => (
              <option key={language.key} value={language.key}>
                {language.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase">Topic</span>
          <input
            className="rounded-2xl border border-black/10 bg-surface-2 px-3 py-2 text-sm"
            placeholder="e.g., loops, arrays, classes"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
          />
        </label>
      </div>

      <div className="mt-5 space-y-4 text-sm">
        {errorMessage && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
            Tutor error: {errorMessage}
          </div>
        )}
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={
              message.role === "assistant"
                ? "rounded-2xl bg-surface-2 p-4"
                : "rounded-2xl bg-foreground/10 p-4"
            }
          >
            <p className="text-xs text-muted">
              {message.role === "assistant" ? "Tutor" : "You"}
            </p>
            <p className="mt-1 whitespace-pre-wrap text-sm text-foreground">
              {message.content}
            </p>
          </div>
        ))}
        {isLoading && (
          <div className="rounded-2xl bg-surface-2 p-4 text-xs text-muted">
            Tutor is preparing the next step...
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          className="flex-1 rounded-full border border-black/10 bg-surface-2 px-4 py-3 text-sm outline-none focus:border-brand"
          placeholder="Ask the tutor for a step-by-step lesson..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <button
          className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-strong disabled:cursor-not-allowed disabled:opacity-60"
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
        >
          {isLoading ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}
