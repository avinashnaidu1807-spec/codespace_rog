import Link from "next/link";
import { notFound } from "next/navigation";
import { getLanguage } from "@/lib/language-data";

type PageProps = {
  params: Promise<{ language: string }>;
};

export default async function LanguagePage({ params }: PageProps) {
  const { language: languageParam } = await params;
  const language = getLanguage(languageParam);

  if (!language) {
    notFound();
  }

  const lessonCount = language.modules.reduce(
    (total, module) => total + module.lessons.length,
    0
  );

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16">
      <section className="space-y-4">
        <Link href="/catalog" className="text-sm text-muted underline">
          Back to catalog
        </Link>
        <h1 className="section-title text-4xl font-semibold">
          {language.name}
        </h1>
        <p className="max-w-2xl text-sm text-muted">{language.summary}</p>
        <div className="flex flex-wrap gap-3 text-sm">
          <span className="rounded-full bg-surface-2 px-4 py-2">
            {language.difficulty}
          </span>
          <span className="rounded-full bg-surface-2 px-4 py-2">
            {language.duration}
          </span>
          <span className="rounded-full bg-surface-2 px-4 py-2">
            {lessonCount} lessons
          </span>
          <span className="rounded-full bg-surface-2 px-4 py-2">
            Visual tutor included
          </span>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="surface-card rounded-3xl p-6">
          <h2 className="section-title text-2xl font-semibold">
            What you will learn
          </h2>
          <ul className="mt-4 grid gap-3 text-sm text-muted sm:grid-cols-2">
            {language.topics.map((topic) => (
              <li key={topic} className="rounded-2xl bg-surface-2 px-4 py-3">
                {topic}
              </li>
            ))}
          </ul>
        </div>
        <div className="surface-card rounded-3xl p-6">
          <h2 className="section-title text-2xl font-semibold">
            Next actions
          </h2>
          <div className="mt-4 space-y-3 text-sm text-muted">
            <div className="rounded-2xl bg-surface-2 px-4 py-3">
              Start the visual tutor session.
            </div>
            <div className="rounded-2xl bg-surface-2 px-4 py-3">
              Complete the first practice challenge.
            </div>
            <div className="rounded-2xl bg-surface-2 px-4 py-3">
              Attempt the knowledge quiz.
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/tutor"
              className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-strong"
            >
              Start tutor
            </Link>
            <Link
              href="/practice"
              className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-foreground transition hover:border-transparent hover:bg-surface-2"
            >
              Go to practice
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <p className="text-sm font-semibold text-muted">Course outline</p>
          <h2 className="section-title text-3xl font-semibold">
            Modules and lessons
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {language.modules.map((module) => (
            <div key={module.title} className="surface-card rounded-3xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="section-title text-xl font-semibold">
                  {module.title}
                </h3>
                <span className="pill rounded-full px-3 py-1 text-xs text-muted">
                  {module.level}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted">{module.description}</p>
              <ul className="mt-4 space-y-3">
                {module.lessons.map((lesson) => (
                  <li key={lesson.key}>
                    <Link
                      href={`/catalog/${language.key}/${lesson.key}`}
                      className="block rounded-2xl border border-black/10 bg-surface-2 px-4 py-3 transition hover:bg-white"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-sm font-semibold text-foreground">
                          {lesson.title}
                        </span>
                        <span className="text-xs text-muted">
                          {lesson.duration}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-3 text-xs text-muted">
                        <span>{lesson.summary}</span>
                        <span>
                          {lesson.content ? "Practice ready" : "Auto practice"}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="surface-card rounded-3xl p-6">
        <h2 className="section-title text-2xl font-semibold">Sources</h2>
        <p className="mt-2 text-sm text-muted">
          Lesson outlines are summarized from official documentation.
        </p>
        <ul className="mt-4 space-y-2 text-sm">
          {language.sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                className="text-foreground underline"
                target="_blank"
                rel="noreferrer"
              >
                {source.title}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
