
import { getDynamicQuestion } from "@/lib/dynamicQuestions";
import { notFound } from "next/navigation";
import Link from "next/link";
import CopyQuestionButton from "./CopyQuestionButton";

export default async function QuestionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const question = getDynamicQuestion(Number(id));

  if (!question) {
    notFound();
  }

  const chatGptUrl =
    "https://chatgpt.com/?q=" +
    encodeURIComponent(question.prompt);

  const cardNumber = String(question.id).padStart(3, "0");

  const difficultyStars = {
    leicht: "★☆☆",
    mittel: "★★☆",
    schwer: "★★★",
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f4ed] px-4 py-8 text-[#163d30]">

      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[#dedfd7] bg-[#f5f4ed] shadow-sm">

        {/* Kopfbereich mit Spielfeld */}

        <header className="relative overflow-hidden bg-[#163d30] px-6 py-8 text-center text-[#f5f4ed]">

          <svg
            viewBox="0 0 360 125"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
            stroke="white"
            strokeWidth="1.2"
            opacity="0.14"
            aria-hidden="true"
          >
            <rect
              x="12"
              y="12"
              width="336"
              height="101"
            />

            <path d="M180 12V113" />

            <circle
              cx="180"
              cy="62.5"
              r="36"
            />

            <path d="M12 35H58V90H12" />
            <path d="M348 35H302V90H348" />

            <path d="M12 48H30V77H12" />
            <path d="M348 48H330V77H348" />
          </svg>

          <div
            className="relative"
            style={{
              fontFamily: "Georgia, serif",
            }}
          >
            <p className="text-2xl italic">
              Wer wird
            </p>

            <p className="mt-1 text-6xl font-bold leading-none">
              MVP?
            </p>
          </div>

        </header>

        {/* Hauptbereich */}

        <div className="space-y-5 p-5 sm:p-6">

          {/* Kategorie und Kartennummer */}

          <div className="flex items-center justify-between gap-3">

            <p className="text-xs font-bold uppercase tracking-wider">
              {question.category}
            </p>

            <p className="shrink-0 text-xs text-[#68736b]">
              Karte {cardNumber} / 300
            </p>

          </div>

          {/* Fragenkarte */}

          <section className="space-y-5 rounded-xl border border-[#dedfd7] bg-white p-5">

            <div className="flex items-center justify-between">

              <p className="text-sm font-medium capitalize text-[#52765e]">
                {question.difficulty}
              </p>

              <span
                className="text-xl tracking-wider text-[#b39743]"
                aria-label={`Schwierigkeit: ${question.difficulty}`}
              >
                {difficultyStars[question.difficulty]}
              </span>

            </div>

            <h1 className="text-2xl font-bold leading-snug text-[#163d30]">
              {question.question}
            </h1>

          </section>

          {/* KI-Button */}

          <a
            href={chatGptUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 rounded-lg bg-[#163d30] p-4 text-center font-medium text-white transition-colors hover:bg-[#245441]"
          >

            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5Z" />
              <path d="M5 2V6M3 4H7M19 18V22M17 20H21" />
            </svg>

            Antwort mit KI ermitteln

          </a>

          {/* Offizielle Quelle */}

          <a
            href={question.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-lg border border-[#a6b6aa] p-3 text-center text-sm font-medium text-[#163d30] transition-colors hover:bg-[#e8ebe3]"
          >

            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M13 5H19V11" />
              <path d="M19 5L10 14" />
              <path d="M19 13V19H5V5H11" />
            </svg>

            Offizielle Quelle öffnen

          </a>

          {/* Kopierfunktion */}

          <CopyQuestionButton
            question={question.question}
          />

          {/* KI-Hinweis */}

          <p className="text-center text-xs text-[#68736b]">
            KI-Antworten können Fehler enthalten.
          </p>

          {/* Weitere Karte aufrufen */}

          <div className="border-t border-[#b39743]/50 pt-5">

            <Link
              href="/"
              className="flex items-center justify-center gap-3 rounded-lg bg-[#163d30] p-4 text-center font-medium text-white transition-colors hover:bg-[#245441]"
            >

              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5" />
                <path d="M12 19L5 12L12 5" />
              </svg>

              Weitere Karte aufrufen

            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}
