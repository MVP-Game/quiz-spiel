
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

        {/* Kopfbereich mit vollständigem Spielfeld */}

        <header className="relative overflow-hidden bg-[#163d30] px-6 py-8 text-center text-[#f5f4ed]">

          <svg
            viewBox="0 0 340 166"
            preserveAspectRatio="xMidYMid meet"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            aria-hidden="true"
          >
            {/* Außenlinien */}
            <rect x="22" y="12" width="296" height="142" />

            {/* Mittellinie */}
            <line x1="170" y1="12" x2="170" y2="154" />

            {/* Mittelkreis */}
            <circle cx="170" cy="83" r="23" />

            {/* Anstoßpunkt */}
            <circle
              cx="170"
              cy="83"
              r="1.8"
              fill="currentColor"
              stroke="none"
            />

            {/* Strafräume */}
            <rect x="22" y="39" width="48" height="88" />
            <rect x="270" y="39" width="48" height="88" />

            {/* Fünfmeteräume */}
            <rect x="22" y="62" width="16" height="42" />
            <rect x="302" y="62" width="16" height="42" />

            {/* Tore */}
            <rect x="14" y="73" width="8" height="20" />
            <rect x="318" y="73" width="8" height="20" />

            {/* Elfmeterpunkte */}
            <circle
              cx="55"
              cy="83"
              r="1.8"
              fill="currentColor"
              stroke="none"
            />
            <circle
              cx="285"
              cy="83"
              r="1.8"
              fill="currentColor"
              stroke="none"
            />

            {/* Strafraum-Teilkreise */}
            <path d="M70 65.56 A23 23 0 0 1 70 100.44" />
            <path d="M270 65.56 A23 23 0 0 0 270 100.44" />

            {/* Eckviertelkreise */}
            <path d="M22 18 A6 6 0 0 0 28 12" />
            <path d="M312 12 A6 6 0 0 0 318 18" />
            <path d="M22 148 A6 6 0 0 1 28 154" />
            <path d="M312 154 A6 6 0 0 1 318 148" />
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

          {/* Quelle */}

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

            Quelle öffnen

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
