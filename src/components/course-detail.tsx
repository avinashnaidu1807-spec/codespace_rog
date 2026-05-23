"use client";

import { useMemo, useState } from "react";
import type { Course, Lesson } from "@/lib/course-data";

type CourseDetailProps = {
  course: Course;
};

export function CourseDetail({ course }: CourseDetailProps) {
  const allLessons = useMemo(() => {
    return course.modules.flatMap((module) => module.lessons);
  }, [course.modules]);

  const [activeLessonId, setActiveLessonId] = useState(allLessons[0]?.id ?? "");
  const activeLesson =
    allLessons.find((lesson) => lesson.id === activeLessonId) ??
    allLessons[0];

  if (!activeLesson) {
    return null;
  }

  return (
    <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="surface-card rounded-3xl p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-muted">Syllabus</p>
            <h2 className="section-title text-2xl font-semibold">
              Modules and lessons
            </h2>
          </div>
          <span className="rounded-full bg-surface-2 px-3 py-2 text-xs text-muted">
            {allLessons.length} lessons
          </span>
        </div>
        <div className="mt-6 space-y-4">
          {course.modules.map((module) => (
            <div key={module.title}>
              <p className="text-sm font-semibold text-foreground">
                {module.title}
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {module.lessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    className={`rounded-2xl border px-3 py-2 text-left text-xs transition ${
                      activeLessonId === lesson.id
                        ? "border-brand bg-white"
                        : "border-black/10 bg-surface-2 hover:bg-white"
                    }`}
                    onClick={() => setActiveLessonId(lesson.id)}
                    type="button"
                  >
                    <span className="block font-semibold text-foreground">
                      {lesson.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="surface-card rounded-3xl p-6">
        <p className="text-sm font-semibold text-muted">Lesson details</p>
        <h3 className="section-title text-2xl font-semibold">
          {activeLesson.title}
        </h3>
        <p className="mt-2 text-sm text-muted">{activeLesson.summary}</p>

        <div className="mt-5 space-y-4">
          <LessonSection title="Key points">
            <ul className="grid gap-2 text-sm text-muted">
              {activeLesson.keyPoints.map((point) => (
                <li key={point} className="rounded-2xl bg-surface-2 px-3 py-2">
                  {point}
                </li>
              ))}
            </ul>
          </LessonSection>

          <LessonSection title="Practice">
            <p className="text-sm text-muted">{activeLesson.practice.prompt}</p>
            {activeLesson.practice.starterCode && (
              <pre className="mt-3 rounded-2xl bg-surface-2 p-3 text-xs">
                {activeLesson.practice.starterCode}
              </pre>
            )}
            <p className="mt-2 text-xs text-muted">
              Expected: {activeLesson.practice.expected}
            </p>
          </LessonSection>

          <LessonSection title="MCQs">
            <div className="space-y-3">
              {activeLesson.mcqs.map((mcq) => (
                <div key={mcq.question} className="rounded-2xl bg-surface-2 p-3">
                  <p className="text-xs font-semibold text-foreground">
                    {mcq.question}
                  </p>
                  <ul className="mt-2 grid gap-2 text-xs text-muted">
                    {mcq.options.map((option) => (
                      <li key={option}>{option}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </LessonSection>

          <LessonSection title="Flashcards">
            <div className="grid gap-2 text-xs text-muted sm:grid-cols-2">
              {activeLesson.flashcards.map((card) => (
                <div key={card.front} className="rounded-2xl bg-surface-2 p-3">
                  <p className="font-semibold text-foreground">{card.front}</p>
                  <p className="mt-1">{card.back}</p>
                </div>
              ))}
            </div>
          </LessonSection>
        </div>
      </div>
    </section>
  );
}

function LessonSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">
        {title}
      </p>
      <div className="mt-2">{children}</div>
    </div>
  );
}
