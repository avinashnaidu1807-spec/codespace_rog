import Link from "next/link";
import { CodePlayground } from "@/components/code-playground";
import { CodingPractice } from "@/components/coding-practice";
import { McqQuiz } from "@/components/mcq-quiz";
import { TutorVideo } from "@/components/tutor-video";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-16">
      <section className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6 fade-up">
          <span className="pill inline-flex rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted">
            Learn every language, faster
          </span>
          <h1 className="section-title text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            CodeSpace teaches everything from Python to Rust with a visual AI
            tutor, real practice, and a built-in playground.
          </h1>
          <p className="max-w-xl text-lg text-muted">
            Follow structured paths, practice with instant scoring, and learn
            through video-style explanations while your code runs side by side.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/catalog"
              className="rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition hover:bg-brand"
            >
              Explore catalog
            </Link>
            <Link
              href="/practice"
              className="rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-foreground transition hover:border-transparent hover:bg-surface-2"
            >
              Try practice
            </Link>
          </div>
          <div className="grid gap-3 text-sm text-muted sm:grid-cols-3">
            <div className="surface-card rounded-2xl p-4">120+ courses</div>
            <div className="surface-card rounded-2xl p-4">AI tutor videos</div>
            <div className="surface-card rounded-2xl p-4">Live scoring</div>
          </div>
        </div>
        <div className="surface-card rounded-3xl p-6 float-slow">
          <div className="rounded-2xl bg-surface-2 p-4">
            <p className="text-xs font-semibold uppercase text-muted">
              Today in CodeSpace
            </p>
            <h2 className="section-title mt-3 text-2xl">
              Intro to Systems Programming
            </h2>
            <p className="mt-2 text-sm text-muted">
              Visual walk-through on memory, pointers, and performance.
            </p>
          </div>
          <div className="mt-5 grid gap-3 text-sm text-muted">
            <div className="rounded-2xl bg-surface-2 p-3">Rust path: 68%</div>
            <div className="rounded-2xl bg-surface-2 p-3">
              Next quiz: 12 questions
            </div>
            <div className="rounded-2xl bg-surface-2 p-3">Streak: 5 days</div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Topic-based paths",
            detail: "Every language is broken into guided topic maps.",
          },
          {
            title: "Visual AI tutor",
            detail: "Animated explanations with step-by-step narration.",
          },
          {
            title: "Scored practice",
            detail: "Instant marks for MCQ and coding challenges.",
          },
        ].map((item) => (
          <div key={item.title} className="surface-card rounded-3xl p-6">
            <h3 className="section-title text-xl font-semibold">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-muted">{item.detail}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <p className="text-sm font-semibold text-muted">Visual AI tutor</p>
          <h2 className="section-title text-3xl font-semibold">
            Learn with visual walkthroughs, not just text.
          </h2>
          <p className="text-sm text-muted">
            The AI tutor explains algorithms with animated steps and video
            style guides. Each topic includes a visual summary, key ideas, and
            next challenges.
          </p>
          <div className="grid gap-3 text-sm text-muted sm:grid-cols-2">
            <div className="rounded-2xl bg-surface-2 p-3">
              Topic: Arrays and loops
            </div>
            <div className="rounded-2xl bg-surface-2 p-3">AI notes</div>
            <div className="rounded-2xl bg-surface-2 p-3">Pause + replay</div>
            <div className="rounded-2xl bg-surface-2 p-3">Auto summary</div>
          </div>
        </div>
        <TutorVideo />
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-muted">
              Built-in playground
            </p>
            <h2 className="section-title text-3xl font-semibold">
              Code, run, and learn in one place.
            </h2>
          </div>
          <Link
            href="/practice"
            className="text-sm font-semibold text-foreground underline decoration-accent"
          >
            Open full playground
          </Link>
        </div>
        <CodePlayground />
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <CodingPractice />
        <McqQuiz />
      </section>

      <section className="space-y-6">
        <div>
          <p className="text-sm font-semibold text-muted">Language catalog</p>
          <h2 className="section-title text-3xl font-semibold">
            Topic maps for every major language.
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Python",
            "JavaScript",
            "Java",
            "C#",
            "Go",
            "Rust",
            "C++",
            "TypeScript",
            "SQL",
            "Swift",
            "Kotlin",
            "PHP",
          ].map((language) => (
            <div key={language} className="surface-card rounded-2xl p-4">
              <p className="text-sm font-semibold">{language}</p>
              <p className="text-xs text-muted">12 topic modules</p>
            </div>
          ))}
        </div>
      </section>

      <section className="surface-card rounded-3xl p-8 text-center">
        <h2 className="section-title text-3xl font-semibold">
          Ready to learn with CodeSpace?
        </h2>
        <p className="mt-3 text-sm text-muted">
          Create a profile and start with a guided path today.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link
            href="/auth"
            className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-strong"
          >
            Create your account
          </Link>
          <Link
            href="/tutor"
            className="rounded-full border border-black/10 px-6 py-3 text-sm font-semibold text-foreground transition hover:border-transparent hover:bg-surface-2"
          >
            Meet the tutor
          </Link>
        </div>
      </section>
    </main>
  );
}
