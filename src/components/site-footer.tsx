import Link from "next/link";

const quickLinks = [
  { label: "Catalog", href: "/catalog" },
  { label: "Practice", href: "/practice" },
  { label: "MCQ", href: "/mcq" },
  { label: "AI Tutor", href: "/tutor" },
];

const productLinks = [
  { label: "Code Playground", href: "/practice" },
  { label: "Challenge Bank", href: "/practice" },
  { label: "Admin Studio", href: "/admin" },
  { label: "Profiles", href: "/auth" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-black/5 bg-surface">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-3">
          <p className="text-lg font-semibold tracking-tight">CodeSpace</p>
          <p className="text-sm text-muted">
            Learn faster with visual AI tutoring, interactive practice, and
            real-time feedback across every major language.
          </p>
          <p className="text-xs text-muted">Built for learners in 2026.</p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Explore
          </p>
          {quickLinks.map((item) => (
            <Link
              key={`${item.href}-${item.label}`}
              href={item.href}
              className="block text-sm text-foreground/80 transition hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="space-y-2 text-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Product
          </p>
          {productLinks.map((item) => (
            <Link
              key={`${item.href}-${item.label}`}
              href={item.href}
              className="block text-sm text-foreground/80 transition hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
