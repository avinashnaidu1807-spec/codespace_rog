"use client";

import { useMemo, useState } from "react";

type LessonPracticeProps = {
  languageKey: string;
  languageName: string;
  lessonTitle: string;
  practice: {
    prompt: string;
    starter: string;
    expected: string;
    mustInclude?: string[];
  };
  starterSnippet: string;
  isDraft?: boolean;
};

const keywordTokenMap: { keyword: RegExp; tokens: string[] }[] = [
  { keyword: /loop|iteration|for|while/, tokens: ["for", "while"] },
  { keyword: /function|method/, tokens: ["def", "function"] },
  { keyword: /class|object|oop/, tokens: ["class"] },
  { keyword: /list|array|vector/, tokens: ["[", "]"] },
  { keyword: /dictionary|map|hash/, tokens: ["{}"] },
  { keyword: /string|text/, tokens: ["\""] },
  { keyword: /sql|select|query/, tokens: ["SELECT"] },
];

const defaultTokensByLanguage: Record<string, string[]> = {
  python: ["def", "print"],
  javascript: ["function", "console.log"],
  java: ["class", "public static void"],
  "c-sharp": ["Console.WriteLine"],
  go: ["func", "fmt"],
  sql: ["SELECT"],
  "c-plus-plus": ["#include", "int main"],
  "operating-systems": ["echo", "ps"],
  networking: ["ping", "curl"],
};

const inferTokens = (title: string, languageKey: string) => {
  const tokens = new Set<string>();
  const lowerTitle = title.toLowerCase();

  for (const entry of keywordTokenMap) {
    if (entry.keyword.test(lowerTitle)) {
      entry.tokens.forEach((token) => tokens.add(token));
    }
  }

  const defaults = defaultTokensByLanguage[languageKey] ?? [];
  if (tokens.size === 0) {
    defaults.forEach((token) => tokens.add(token));
  }

  return Array.from(tokens);
};

export function LessonPractice({
  languageKey,
  languageName,
  lessonTitle,
  practice,
  starterSnippet,
  isDraft,
}: LessonPracticeProps) {
  const [code, setCode] = useState(practice.starter || starterSnippet);
  const [checked, setChecked] = useState(false);
  const [missingTokens, setMissingTokens] = useState<string[]>([]);

  const requiredTokens = useMemo(() => {
    return practice.mustInclude?.length
      ? practice.mustInclude
      : inferTokens(lessonTitle, languageKey);
  }, [lessonTitle, languageKey, practice.mustInclude]);

  const handleCheck = () => {
    const normalized = code.toLowerCase();
    const missing = requiredTokens.filter(
      (token) => !normalized.includes(token.toLowerCase())
    );
    setMissingTokens(missing);
    setChecked(true);
  };

  const isPassing = checked && missingTokens.length === 0 && code.trim().length > 10;

  return (
    <div className="surface-card rounded-3xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="section-title text-2xl font-semibold">Practice</h2>
        {isDraft && (
          <span className="pill rounded-full px-3 py-1 text-xs text-muted">
            Draft
          </span>
        )}
      </div>
      <p className="mt-2 text-sm text-muted">{practice.prompt}</p>
      <textarea
        className="mt-4 h-44 w-full rounded-2xl border border-black/10 bg-surface-2 p-4 font-mono text-xs text-foreground outline-none focus:border-brand"
        value={code}
        onChange={(event) => setCode(event.target.value)}
      />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-strong"
          onClick={handleCheck}
        >
          Check answer
        </button>
        <span className="text-xs text-muted">
          Auto-checker looks for {languageName} syntax tokens.
        </span>
      </div>
      <div className="mt-4 rounded-2xl bg-surface-2 p-4 text-xs text-muted">
        Expected: {practice.expected}
      </div>
      <div className="mt-4 text-sm">
        {checked && isPassing && (
          <p className="text-foreground">Looks good. You can move on.</p>
        )}
        {checked && !isPassing && (
          <div className="text-muted">
            <p>Needs work. Include the required tokens below.</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {missingTokens.length === 0
                ? requiredTokens.map((token) => (
                    <span
                      key={token}
                      className="rounded-full bg-white px-3 py-1 text-xs"
                    >
                      {token}
                    </span>
                  ))
                : missingTokens.map((token) => (
                    <span
                      key={token}
                      className="rounded-full bg-white px-3 py-1 text-xs"
                    >
                      {token}
                    </span>
                  ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
