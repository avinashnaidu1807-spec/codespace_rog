"use client";

import { useState } from "react";

export function CodingPractice() {
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState<number | null>(null);

  const handleCheck = () => {
    const normalized = answer.toLowerCase();
    const passed =
      normalized.includes("split") &&
      normalized.includes("reverse") &&
      normalized.includes("join");
    setScore(passed ? 1 : 0);
  };

  return (
    <div className="surface-card rounded-3xl p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-muted">Daily challenge</p>
          <h3 className="section-title text-2xl font-semibold">
            Reverse a string
          </h3>
          <p className="mt-2 text-sm text-muted">
            Write a JavaScript function that reverses an input string.
          </p>
        </div>
        <div className="rounded-2xl bg-surface-2 px-4 py-3 text-sm text-muted">
          Difficulty: Easy
        </div>
      </div>
      <textarea
        className="mt-6 h-40 w-full rounded-2xl border border-black/10 bg-surface-2 p-4 font-mono text-xs text-foreground outline-none focus:border-brand"
        placeholder="function reverse(text) { ... }"
        value={answer}
        onChange={(event) => setAnswer(event.target.value)}
      />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition hover:bg-brand"
          onClick={handleCheck}
        >
          Check answer
        </button>
        {score !== null && (
          <span className="text-sm text-muted">
            Score: {score}/1 {score === 1 ? "Great job." : "Try again."}
          </span>
        )}
      </div>
      <div className="mt-6 grid gap-3 text-xs text-muted md:grid-cols-3">
        <div className="rounded-2xl bg-surface-2 p-3">Hint: Use split()</div>
        <div className="rounded-2xl bg-surface-2 p-3">Hint: Reverse array</div>
        <div className="rounded-2xl bg-surface-2 p-3">Hint: Join back</div>
      </div>
    </div>
  );
}
