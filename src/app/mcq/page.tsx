import { McqQuiz } from "@/components/mcq-quiz";

export default function McqPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16">
      <section className="space-y-4">
        <p className="text-sm font-semibold text-muted">MCQ practice</p>
        <h1 className="section-title text-4xl font-semibold">
          Test your knowledge and track your score.
        </h1>
        <p className="max-w-2xl text-sm text-muted">
          Each quiz provides instant marks and links to the next study module.
        </p>
      </section>

      <McqQuiz />
    </main>
  );
}
