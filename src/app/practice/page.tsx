import { CodePlayground } from "@/components/code-playground";
import { CodingPractice } from "@/components/coding-practice";

export default function PracticePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16">
      <section className="space-y-4">
        <p className="text-sm font-semibold text-muted">Practice</p>
        <h1 className="section-title text-4xl font-semibold">
          Solve real challenges with instant feedback.
        </h1>
        <p className="max-w-2xl text-sm text-muted">
          Practice coding questions and see your score instantly. The real
          version will run your code in a secure sandbox.
        </p>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <CodingPractice />
        <div className="surface-card rounded-3xl p-6">
          <h2 className="section-title text-2xl font-semibold">
            Practice stats
          </h2>
          <div className="mt-4 grid gap-3 text-sm text-muted">
            <div className="rounded-2xl bg-surface-2 p-3">
              Challenges completed: 24
            </div>
            <div className="rounded-2xl bg-surface-2 p-3">Average score: 86%</div>
            <div className="rounded-2xl bg-surface-2 p-3">
              Next focus: Arrays and loops
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="section-title text-3xl font-semibold">
          Built-in playground
        </h2>
        <CodePlayground />
      </section>
    </main>
  );
}
