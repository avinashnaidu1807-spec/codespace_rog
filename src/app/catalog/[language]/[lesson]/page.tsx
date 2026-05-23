import Link from "next/link";
import { notFound } from "next/navigation";
import { getLesson } from "@/lib/language-data";
import { LessonPractice } from "@/components/lesson-practice";

type PageProps = {
  params: Promise<{ language: string; lesson: string }>;
};

export default async function LessonPage({ params }: PageProps) {
  const { language, lesson } = await params;
  const data = getLesson(language, lesson);

  if (!data) {
    notFound();
  }

  const { language, module, lesson } = data;
  const autoPrompt = `Practice: Write a small program in ${language.name} that applies "${lesson.title}".`;
  const starterSnippet = language.starterSnippet;
  const autoPractice = {
    prompt: autoPrompt,
    starter: starterSnippet,
    expected: "Provide a working solution.",
  };

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16">
      <section className="space-y-4">
        <Link href={`/catalog/${language.key}`} className="text-sm text-muted underline">
          Back to {language.name}
        </Link>
        <h1 className="section-title text-4xl font-semibold">{lesson.title}</h1>
        <p className="max-w-2xl text-sm text-muted">{lesson.summary}</p>
        <div className="flex flex-wrap gap-3 text-sm">
          <span className="rounded-full bg-surface-2 px-4 py-2">{module.title}</span>
          <span className="rounded-full bg-surface-2 px-4 py-2">{lesson.level}</span>
          <span className="rounded-full bg-surface-2 px-4 py-2">{lesson.duration}</span>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/tutor?language=${encodeURIComponent(
              language.key
            )}&topic=${encodeURIComponent(lesson.title)}`}
            className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-strong"
          >
            Ask tutor about this lesson
          </Link>
          <Link
            href="/tutor"
            className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-foreground transition hover:border-transparent hover:bg-surface-2"
          >
            Open tutor
          </Link>
        </div>
      </section>

      {lesson.content ? (
        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="surface-card rounded-3xl p-6">
              <h2 className="section-title text-2xl font-semibold">Overview</h2>
              <p className="mt-2 text-sm text-muted">{lesson.content.overview}</p>
              <ul className="mt-4 grid gap-3 text-sm text-muted sm:grid-cols-2">
                {lesson.content.keyPoints.map((point) => (
                  <li key={point} className="rounded-2xl bg-surface-2 px-4 py-3">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <LessonPractice
              languageKey={language.key}
              languageName={language.name}
              lessonTitle={lesson.title}
              practice={lesson.content.practice}
              starterSnippet={starterSnippet}
            />
          </div>

          <div className="space-y-6">
            <div className="surface-card rounded-3xl p-6">
              <h2 className="section-title text-2xl font-semibold">Quick quiz</h2>
              <div className="mt-4 space-y-4 text-sm">
                {lesson.content.mcqs.map((mcq) => (
                  <div key={mcq.question} className="rounded-2xl bg-surface-2 p-4">
                    <p className="font-semibold">{mcq.question}</p>
                    <ul className="mt-3 space-y-2 text-sm text-muted">
                      {mcq.options.map((option) => (
                        <li key={option}>{option}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card rounded-3xl p-6">
              <h2 className="section-title text-2xl font-semibold">Flashcards</h2>
              <div className="mt-4 grid gap-3 text-sm">
                {lesson.content.flashcards.map((card) => (
                  <div key={card.front} className="rounded-2xl bg-surface-2 p-4">
                    <p className="text-xs text-muted">{card.front}</p>
                    <p className="mt-1 font-semibold text-foreground">
                      {card.back}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="surface-card rounded-3xl p-6">
              <h2 className="section-title text-2xl font-semibold">
                Lesson summary
              </h2>
              <p className="mt-2 text-sm text-muted">
                This lesson is part of the full outline. Detailed narration and
                exercises will be added soon.
              </p>
            </div>
            <LessonPractice
              languageKey={language.key}
              languageName={language.name}
              lessonTitle={lesson.title}
              practice={autoPractice}
              starterSnippet={starterSnippet}
              isDraft
            />
          </div>
          <div className="surface-card rounded-3xl p-6">
            <h2 className="section-title text-2xl font-semibold">Auto quiz</h2>
            <p className="mt-2 text-sm text-muted">
              Draft MCQs will appear after the lesson is written.
            </p>
            <div className="mt-4 rounded-2xl bg-surface-2 p-4 text-sm text-muted">
              Question: Which concept is most related to "{lesson.title}"?
            </div>
          </div>
        </section>
      )}

      <section className="surface-card rounded-3xl p-6">
        <h2 className="section-title text-2xl font-semibold">Sources</h2>
        <p className="mt-2 text-sm text-muted">
          Lesson outline references official documentation.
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
