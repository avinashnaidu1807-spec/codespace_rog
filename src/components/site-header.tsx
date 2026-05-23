"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

const navItems = [
  { label: "Catalog", href: "/catalog" },
  { label: "Practice", href: "/practice" },
  { label: "MCQ", href: "/mcq" },
  { label: "AI Tutor", href: "/tutor" },
  { label: "Admin", href: "/admin" },
];

export function SiteHeader() {
  const { data: session, status } = useSession();
  const user = session?.user;
  const initial =
    user?.name?.trim()?.charAt(0) || user?.email?.trim()?.charAt(0) || "U";

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-background/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand text-white shadow-sm">
            <span className="text-lg font-semibold">C</span>
          </div>
          <div>
            <p className="text-lg font-semibold tracking-tight">CodeSpace</p>
            <p className="text-xs text-muted">AI coding studio</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <span className="pill hidden rounded-full px-3 py-1 text-xs font-medium text-foreground/80 sm:inline">
            Visual AI tutor
          </span>
          {status === "loading" ? (
            <span className="text-xs text-muted">Checking session...</span>
          ) : user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-full border border-black/10 bg-surface-2 px-3 py-1">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name ?? "Profile"}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground/10 text-xs font-semibold text-foreground">
                    {initial}
                  </div>
                )}
                <div className="hidden sm:block">
                  <p className="text-xs font-semibold text-foreground">
                    {user.name ?? "Learner"}
                  </p>
                  <p className="text-[11px] text-muted">
                    {user.email ?? "Signed in"}
                  </p>
                </div>
              </div>
              <button
                className="rounded-full border border-black/10 bg-white px-3 py-2 text-xs font-semibold text-foreground transition hover:border-transparent hover:bg-surface-2"
                onClick={() => signOut({ callbackUrl: "/" })}
              >
                Sign out
              </button>
            </div>
          ) : (
            <Link
              href="/auth"
              className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition hover:bg-brand"
            >
              Start learning
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
