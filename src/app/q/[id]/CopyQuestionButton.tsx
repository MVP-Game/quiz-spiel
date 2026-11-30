
"use client";

import { useState } from "react";

export default function CopyQuestionButton({
  question,
}: {
  question: string;
}) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);

  async function copyQuestion() {
    try {
      await navigator.clipboard.writeText(question);

      setCopied(true);
      setError(false);

      setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch {
      setError(true);
    }
  }

  return (
    <button
      type="button"
      onClick={copyQuestion}
      aria-live="polite"
      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg p-3 text-sm font-medium text-[#163d30] transition-colors hover:bg-[#e8ebe3]"
    >
      {copied ? (
        <>
          <span>✓</span>
          Frage kopiert!
        </>
      ) : (
        <>
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect
              x="8"
              y="8"
              width="12"
              height="12"
              rx="2"
            />
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
          </svg>

          {error
            ? "Kopieren fehlgeschlagen – erneut versuchen"
            : "Frage kopieren"}
        </>
      )}
    </button>
  );
}
