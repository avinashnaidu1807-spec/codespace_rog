export function TutorVideo() {
  return (
    <div className="surface-card relative overflow-hidden rounded-3xl p-6">
      <div className="absolute left-6 top-6 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
        Live visual tutor
      </div>
      <div className="flex aspect-video items-center justify-center rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15">
            <span className="text-2xl">▶</span>
          </div>
          <p className="text-sm text-white/70">
            Placeholder for AI visual explanations
          </p>
        </div>
      </div>
      <div className="mt-6 grid gap-3 text-sm text-muted md:grid-cols-3">
        <div className="rounded-2xl bg-surface-2 p-3">
          Topic map: Algorithms
        </div>
        <div className="rounded-2xl bg-surface-2 p-3">Playback controls</div>
        <div className="rounded-2xl bg-surface-2 p-3">Live notes</div>
      </div>
    </div>
  );
}
