import { TutorChat } from "@/components/tutor-chat";
import { TutorVideo } from "@/components/tutor-video";

export default function TutorPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16">
      <section className="space-y-4">
        <p className="text-sm font-semibold text-muted">AI tutor</p>
        <h1 className="section-title text-4xl font-semibold">
          Visual explanations with guided chat.
        </h1>
        <p className="max-w-2xl text-sm text-muted">
          The chat tutor is live and delivers step-by-step guidance with
          practice and MCQs. The visual panel will sync diagrams and video
          playback in a future update.
        </p>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <TutorChat />
        <TutorVideo />
      </section>
    </main>
  );
}
