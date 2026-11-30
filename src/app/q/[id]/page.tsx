import { getDynamicQuestion } from "@/lib/dynamicQuestions";
import { notFound } from "next/navigation";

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

  return (
    <main className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6">

        <p className="text-sm uppercase tracking-widest text-green-400">
          Fußball-Quiz
        </p>

        <p className="text-sm text-neutral-400">
          {question.category} · {question.difficulty}
        </p>

        <h1 className="text-3xl font-bold">
          {question.question}
        </h1>

        <p className="text-neutral-400">
          Die Antwort auf diese Frage kann sich ändern.
          Ermittle deshalb die aktuelle Antwort.
        </p>

        <a
          href={chatGptUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-xl bg-green-500 p-4 text-center font-bold text-black"
        >
          Antwort mit KI ermitteln
        </a>

        <a
          href={question.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-xl border border-neutral-600 p-4 text-center"
        >
          Offizielle Quelle öffnen
        </a>

        <p className="text-center text-xs text-neutral-500">
          Quelle: {question.sourceName}
          <br />
          KI-Antworten können Fehler enthalten.
        </p>

      </div>
    </main>
  );
}