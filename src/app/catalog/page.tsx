import Link from "next/link";
import { languages, tracks } from "@/lib/language-data";

export default function CatalogPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16">
      <section className="space-y-4">
        <p className="text-sm font-semibold text-muted">Catalog</p>
        <h1 className="section-title text-4xl font-semibold">
          Every language, organized by topic.
        </h1>
        <p className="max-w-2xl text-sm text-muted">
          Each path includes visual AI sessions, coding practice, MCQs, and a
          trackable syllabus.
        </p>
        <Link
          href="/auth"
          className="inline-flex rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition hover:bg-brand"
        >
          Start a learning path
        </Link>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        {tracks.map((track) => (
          <div key={track.title} className="surface-card rounded-3xl p-6">
            <h2 className="section-title text-2xl font-semibold">
              {track.title}
            </h2>
            <p className="mt-2 text-sm text-muted">{track.detail}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {track.items.map((itemKey) => {
                const language = languages[itemKey];

                if (!language) {
                  return null;
                }

                const lessonCount = language.modules.reduce(
                  (total, module) => total + module.lessons.length,
                  0
                );

                return (
                  <Link
                    key={language.key}
                    href={`/catalog/${language.key}`}
                    className="rounded-2xl border border-black/10 bg-surface-2 px-4 py-3 text-sm font-semibold transition hover:bg-white"
                  >
                    <span className="block text-foreground">
                      {language.name}
                    </span>
                    <span className="mt-1 block text-xs text-muted">
                      {lessonCount} lessons - {language.duration}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
