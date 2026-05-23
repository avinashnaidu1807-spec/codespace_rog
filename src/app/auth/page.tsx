"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function AuthPage() {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);

  const handleProviderSignIn = (provider: "google" | "github") => {
    setLoadingProvider(provider);
    setStatusMessage("Redirecting to your provider...");
    void signIn(provider, { callbackUrl: "/catalog" });
  };

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16">
      <section className="space-y-4">
        <p className="text-sm font-semibold text-muted">Accounts</p>
        <h1 className="section-title text-4xl font-semibold">
          Sign in to continue learning.
        </h1>
        <p className="max-w-2xl text-sm text-muted">
          Use a trusted provider to sync progress across devices and unlock the
          AI tutor experience.
        </p>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="surface-card rounded-3xl p-6">
          <h2 className="section-title text-2xl font-semibold">Sign in</h2>
          <p className="mt-2 text-sm text-muted">
            Choose a provider to sign in. We will bring you back to CodeSpace
            after authentication.
          </p>
          <div className="mt-5 space-y-3 text-sm">
            <button
              className="w-full rounded-full bg-foreground px-4 py-3 text-sm font-semibold text-background transition hover:bg-brand disabled:cursor-not-allowed disabled:opacity-60"
              onClick={() => handleProviderSignIn("google")}
              disabled={!!loadingProvider}
              type="button"
            >
              {loadingProvider === "google"
                ? "Connecting to Google..."
                : "Continue with Google"}
            </button>
            <button
              className="w-full rounded-full border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-foreground transition hover:border-transparent hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-60"
              onClick={() => handleProviderSignIn("github")}
              disabled={!!loadingProvider}
              type="button"
            >
              {loadingProvider === "github"
                ? "Connecting to GitHub..."
                : "Continue with GitHub"}
            </button>
            {statusMessage && (
              <p className="text-xs text-muted">{statusMessage}</p>
            )}
          </div>
        </div>
        <div className="surface-card rounded-3xl p-6">
          <h2 className="section-title text-2xl font-semibold">Why sign in?</h2>
          <p className="mt-2 text-sm text-muted">
            Your profile keeps progress across lessons, practice, and tutor
            sessions.
          </p>
          <div className="mt-5 space-y-3 text-sm text-muted">
            <div className="rounded-2xl bg-surface-2 px-4 py-3">
              Save your lesson streak and module progress.
            </div>
            <div className="rounded-2xl bg-surface-2 px-4 py-3">
              Resume AI tutor sessions with context.
            </div>
            <div className="rounded-2xl bg-surface-2 px-4 py-3">
              Sync practice history and MCQ scores.
            </div>
          </div>
          <p className="mt-5 text-xs text-muted">
            By continuing, you agree to the CodeSpace terms.
          </p>
        </div>
      </section>
    </main>
  );
}
