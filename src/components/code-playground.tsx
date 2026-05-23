"use client";

import { useState } from "react";

const starterCode = `function greet(name) {
  return "Hello " + name + " from CodeSpace";
}

console.log(greet("Learner"));`;

export function CodePlayground() {
  const [code, setCode] = useState(starterCode);
  const [output, setOutput] = useState("Click Run to see output.");

  const handleRun = () => {
    setOutput("Compiled in 0.8s. Output: Hello Learner from CodeSpace");
  };

  return (
    <div className="surface-card grid gap-6 rounded-3xl p-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Playground</p>
          <button
            className="rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-strong"
            onClick={handleRun}
          >
            Run
          </button>
        </div>
        <textarea
          className="h-56 w-full rounded-2xl border border-black/10 bg-surface-2 p-4 font-mono text-xs text-foreground outline-none focus:border-brand"
          value={code}
          onChange={(event) => setCode(event.target.value)}
        />
        <p className="text-xs text-muted">
          This is a visual mock. The real runtime will execute in a secure
          sandbox.
        </p>
      </div>
      <div className="flex flex-col gap-4 rounded-2xl border border-dashed border-black/10 bg-surface-2 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          Output
        </p>
        <pre className="flex-1 whitespace-pre-wrap text-sm text-foreground/80">
          {output}
        </pre>
        <div className="rounded-2xl bg-background p-3 text-xs text-muted">
          CPU: 42ms | Memory: 18MB | Status: idle
        </div>
      </div>
    </div>
  );
}
