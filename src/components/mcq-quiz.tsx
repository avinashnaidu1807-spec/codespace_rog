"use client";

import { useMemo, useState } from "react";

type Question = {
  id: number;
  text: string;
  options: string[];
  answer: number;
};

const questions: Question[] = [
  {
    id: 1,
    text: "Which keyword declares a constant in JavaScript?",
    options: ["let", "var", "const", "static"],
    answer: 2,
  },
  {
    id: 2,
    text: "What does SQL stand for?",
    options: [
      "Structured Query Language",
      "Sequential Query Logic",
      "Standard Query Layout",
      "Shared Query Language",
    ],
    answer: 0,
  },
  {
    id: 3,
    text: "Which data structure uses FIFO order?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    answer: 1,
  },
];

export function McqQuiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = useMemo(() => {
    return questions.reduce((total, question) => {
      return total + (answers[question.id] === question.answer ? 1 : 0);
    }, 0);
  }, [answers]);

  return (
    <div className="surface-card rounded-3xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-muted">MCQ practice</p>
          <h3 className="section-title text-2xl font-semibold">
            Quick knowledge check
          </h3>
        </div>
        {submitted && (
          <div className="rounded-2xl bg-surface-2 px-4 py-3 text-sm">
            Score: {score}/{questions.length}
          </div>
        )}
      </div>
      <div className="mt-6 space-y-5">
        {questions.map((question) => (
          <div key={question.id} className="rounded-2xl bg-surface-2 p-4">
            <p className="text-sm font-semibold">{question.text}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {question.options.map((option, index) => (
                <label
                  key={option}
                  className="flex cursor-pointer items-center gap-2 rounded-2xl border border-black/10 bg-white px-3 py-2 text-sm"
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    checked={answers[question.id] === index}
                    onChange={() =>
                      setAnswers((current) => ({
                        ...current,
                        [question.id]: index,
                      }))
                    }
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-3">
        <button
          className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition hover:bg-brand"
          onClick={() => setSubmitted(true)}
        >
          Submit answers
        </button>
        {!submitted && (
          <span className="text-xs text-muted">
            Your score will appear after submission.
          </span>
        )}
      </div>
    </div>
  );
}
