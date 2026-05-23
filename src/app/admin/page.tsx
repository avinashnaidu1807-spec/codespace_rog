export default function AdminPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16">
      <section className="space-y-4">
        <p className="text-sm font-semibold text-muted">Admin studio</p>
        <h1 className="section-title text-4xl font-semibold">
          Manage courses, quizzes, and tutor scripts.
        </h1>
        <p className="max-w-2xl text-sm text-muted">
          This is a placeholder UI for admins to upload lessons, create topic
          maps, and schedule visual tutor videos.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          "Create new course",
          "Upload video module",
          "Edit MCQ sets",
          "Review practice submissions",
          "Publish weekly challenge",
          "Audit user scores",
        ].map((item) => (
          <div key={item} className="surface-card rounded-3xl p-6">
            <p className="text-sm font-semibold">{item}</p>
            <p className="mt-2 text-xs text-muted">Action required</p>
          </div>
        ))}
      </section>
    </main>
  );
}
